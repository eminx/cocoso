import { Meteor } from 'meteor/meteor';

import mailtranslations from '/imports/api/activities/mailtranslations';

import { getHost } from '../_utils/shared';
import { isContributorOrAdmin } from '../users/user.roles';
import Groups from '../groups/group';
import Chats from './chat';

Meteor.methods({
  async getChatByContextId(contextId) {
    const chat = await Chats.findOneAsync({ contextId });
    return chat;
  },

  async createChat(contextName, contextId, contextType) {
    const user = await Meteor.userAsync();
    const host = getHost(this);

    if (!user || !(await isContributorOrAdmin(user._id, host))) {
      throw new Meteor.Error('Not allowed!');
    }

    const theChat = await Chats.insertAsync({
      host,
      contextId,
      contextName,
      contextType,
      createdBy: {
        userId: user._id,
        username: user.username,
      },
      isNotificationOn: false,
      messages: [],
    });
    return theChat;
  },

  async addChatMessage(values) {
    const user = await Meteor.userAsync();
    if (!user) {
      throw new Meteor.Error('Not allowed!');
    }
    const host = getHost(this);

    try {
      await Chats.updateAsync(
        { contextId: values.contextId },
        {
          $push: {
            messages: {
              content: values.message,
              host,
              senderUsername: user.username,
              senderAvatar: user.avatar?.src,
              senderId: user._id,
              createdDate: new Date(),
            },
          },
          $set: {
            isNotificationOn: true,
            lastMessageBy: user._id,
          },
        }
      );
      if (values.context === 'groups') {
        const theGroup = await Chats.findOneAsync({
          contextId: values.contextId,
        });
        if (!theGroup) {
          return;
        }
        const unSeenIndex = theGroup?.messages?.length - 1;
        await Meteor.callAsync(
          'createGroupNotification',
          values,
          unSeenIndex,
          host
        );
      }
    } catch (error) {
      throw new Meteor.Error(error);
    }
  },

  async createGroupNotification(values, unSeenIndex, host) {
    const user = await Meteor.userAsync();
    if (!user) {
      throw new Meteor.Error('Not allowed!');
    }

    const contextId = values?.contextId;

    // Assumes in scope: `user`, `host`, `unSeenIndex`, `contextId`.
    // unSeenIndex MUST be defined by the caller — it was undefined before,
    // which threw on every notification write.

    const theGroup = await Groups.findOneAsync(contextId);
    if (!theGroup) {
      // Group deleted between message insert and notification fan-out.
      return;
    }

    const members = await Meteor.users
      .find({ 'groups.groupId': theGroup._id })
      .fetchAsync();

    const results = await Promise.allSettled(
      members.map(async (member) => {
        if (!member || member._id === user._id) {
          return;
        }

        // Atomic upsert-or-increment. Avoids the read-modify-write race
        // (and the shallow-copy bug) the old code had.
        const updated = await Meteor.users.updateAsync(
          { _id: member._id, 'notifications.contextId': theGroup._id },
          {
            $inc: { 'notifications.$.count': 1 },
            $push: { 'notifications.$.unSeenIndexes': unSeenIndex },
          }
        );

        if (updated === 0) {
          await Meteor.users.updateAsync(member._id, {
            $push: {
              notifications: {
                title: theGroup.title,
                count: 1,
                context: 'groups',
                contextId: theGroup._id,
                host,
                unSeenIndexes: [unSeenIndex],
              },
            },
          });
        }

        const memberEmail = member.emails?.[0]?.address;
        if (!memberEmail) {
          return;
        }

        const lang = member.lang || 'en';
        const t = mailtranslations[lang] ?? mailtranslations.en;
        const subject = t?.newGroupMessage?.subject?.(theGroup.title);
        const text = t?.newGroupMessage?.text?.(
          theGroup.title,
          host,
          theGroup._id
        );
        if (!subject || !text) {
          return;
        }

        await Meteor.callAsync('sendEmail', memberEmail, subject, text);
      })
    );

    results.forEach((r, i) => {
      if (r.status === 'rejected') {
        console.error('group notification failed', members[i]._id, r.reason);
      }
    });
  },

  async removeNotification({ contextId, messageIndex }) {
    check(contextId, String);
    check(messageIndex, Match.Maybe(Number));

    const user = await Meteor.userAsync();
    if (!user) throw new Meteor.Error('not-authorized');

    // Build the update conditionally: the index-pull only applies to
    // notifications that track individual events (group chat).
    const update = { $inc: { 'notifications.$.count': -1 } };
    if (messageIndex !== undefined) {
      update.$pull = { 'notifications.$.unSeenIndexes': messageIndex };
    }

    const updated = await Meteor.users.updateAsync(
      { _id: user._id, 'notifications.contextId': contextId },
      update
    );

    if (updated === 0) return false; // nothing to remove

    // Prune the entry once count bottoms out.
    await Meteor.users.updateAsync(
      {
        _id: user._id,
        notifications: { $elemMatch: { contextId, count: { $lte: 0 } } },
      },
      { $pull: { notifications: { contextId } } }
    );

    return true;
  },
});
