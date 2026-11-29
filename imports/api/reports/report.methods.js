import { Meteor } from 'meteor/meteor';
import { check, Match } from 'meteor/check';

import Memberships from '/imports/api/memberships/membership';

import Reports from './report';
import mailtranslations from './mailtranslations';
import { isAdmin } from '../users/user.roles';
import { getHost } from '../_utils/shared';

async function createNotificationForAdmins(
  { context, contextId, host, title, reportId },
  { subject, text }
) {
  check(context, String);
  check(contextId, String);
  check(host, String);
  check(title, Match.Maybe(String));
  check(subject, Function);
  check(text, Function);
  check(reportId, Match.Maybe(String));

  const memberships = await Memberships.find({
    host,
    role: 'admin',
  }).fetchAsync();

  const results = await Promise.allSettled(
    memberships.map(async (m) => {
      const member = await Meteor.users.findOneAsync(m.userId);
      if (!member) return;
      const updated = await Meteor.users.updateAsync(
        { _id: member._id, 'notifications.contextId': contextId },
        { $inc: { 'notifications.$.count': 1 } }
      );
      if (updated === 0) {
        await Meteor.users.updateAsync(member._id, {
          $push: {
            notifications: {
              title,
              count: 1,
              context,
              contextId,
              host,
              reportId,
            },
          },
        });
      }
      const memberEmail = member.emails?.[0]?.address;
      if (!memberEmail) {
        return;
      }
      const userLang = member.lang ?? 'en';
      await Meteor.callAsync(
        'sendEmail',
        memberEmail,
        subject(userLang),
        text(userLang, host, reportId)
      );
    })
  );
  results.forEach((r, i) => {
    if (r.status === 'rejected') {
      console.error(
        'admin notification failed',
        memberships[i].userId,
        r.reason
      );
    }
  });
}

Meteor.methods({
  async reports_create({
    contentType,
    contentId,
    description,
    reportedPathname,
    reportedUserId,
    reportedTitle,
  }) {
    check(contentType, String);
    check(contentId, Match.Maybe(String));
    check(description, String);
    check(reportedTitle, Match.Maybe(String));
    check(reportedUserId, Match.Maybe(String));
    check(reportedPathname, Match.Maybe(String));

    const user = await Meteor.userAsync();
    if (!user) throw new Meteor.Error('not-authorized');
    if (!description.trim())
      throw new Meteor.Error(
        'description-required',
        'Please describe the issue.'
      );

    const reportedUser = reportedUserId
      ? await Meteor.users.findOneAsync(reportedUserId)
      : null;
    const host = getHost(this);
    const reportedLink = reportedPathname
      ? `https://${host}${reportedPathname}`
      : undefined;

    const newReportId = await Reports.insertAsync({
      contentId: contentId ?? undefined,
      contentType,
      description: description.trim(),
      host,
      reporterId: user._id,
      reportedLink,
      reportedTitle,
      reportedUserId: reportedUserId ?? undefined,
      reportedUsername: reportedUser?.username ?? undefined,
      status: 'pending',
      createdAt: new Date(),
    });

    const tr = mailtranslations;

    try {
      await createNotificationForAdmins(
        {
          contextId: contentId,
          context: 'admin/reports',
          host,
          title: reportedTitle,
          reportId: newReportId,
        },
        {
          subject: (userLang) =>
            (tr[userLang] ?? tr.en)?.newReport?.subject(reportedTitle),
          text: (userLang) =>
            (tr[userLang] ?? tr.en)?.newReport?.text(
              reportedTitle,
              host,
              newReportId
            ),
        }
      );
    } catch (err) {
      console.error(
        'report created but admin notification failed',
        newReportId,
        err
      );
    }
    return newReportId;
  },

  async getReports(hostPredefined) {
    const user = await Meteor.userAsync();
    if (!user) throw new Meteor.Error('not-authorized');
    const host = hostPredefined ?? getHost(this);
    const isAdminUser = await isAdmin(user._id, host);
    const isSuperAdmin = user.isSuperAdmin;
    if (!isSuperAdmin && !isAdminUser) throw new Meteor.Error('not-authorized');

    const reports = await Reports.find(isSuperAdmin ? {} : { host }, {
      sort: { createdAt: -1 },
    }).fetchAsync();

    const userIds = [
      ...new Set(
        reports.flatMap((r) => [r.reporterId, r.reportedUserId].filter(Boolean))
      ),
    ];
    const users = await Meteor.users
      .find({ _id: { $in: userIds } }, { fields: { username: 1 } })
      .fetchAsync();
    const usernameById = Object.fromEntries(
      users.map((u) => [u._id, u.username])
    );

    return reports.map((r) => ({
      ...r,
      reporterUsername: usernameById[r.reporterId] ?? r.reporterId,
      reportedUsername: r.reportedUserId
        ? usernameById[r.reportedUserId] ?? r.reportedUserId
        : undefined,
    }));
  },

  async getReportById(reportId, hostPredefined) {
    check(reportId, String);

    const host = hostPredefined || getHost(this);
    const user = await Meteor.userAsync();
    if (!user) throw new Meteor.Error('not-authorized');
    const isAdminUser = await isAdmin(user._id, host);
    const isSuperAdmin = user.isSuperAdmin;
    if (!isSuperAdmin && !isAdminUser) throw new Meteor.Error('not-authorized');

    // Super-admins can look up any host's report; everyone else is host-scoped.
    const report = await Reports.findOneAsync(
      isSuperAdmin ? { _id: reportId } : { _id: reportId, host }
    );
    if (!report) return undefined;

    const userIds = [report.reporterId, report.reportedUserId].filter(Boolean);
    const users = await Meteor.users
      .find({ _id: { $in: userIds } }, { fields: { username: 1 } })
      .fetchAsync();
    const usernameById = Object.fromEntries(
      users.map((u) => [u._id, u.username])
    );

    return {
      ...report,
      reporterUsername: usernameById[report.reporterId] ?? report.reporterId,
      reportedUsername: report.reportedUserId
        ? usernameById[report.reportedUserId] ?? report.reportedUserId
        : undefined,
    };
  },

  async reports_updateStatus({ reportId, status, reviewNote }) {
    check(reportId, String);
    check(status, Match.OneOf('pending', 'reviewed', 'resolved', 'rejected'));
    check(reviewNote, Match.Maybe(String));

    const user = await Meteor.userAsync();
    if (!user) throw new Meteor.Error('not-authorized');

    const host = getHost(this);
    const isAdminUser = await isAdmin(user._id, host);
    if (!user.isSuperAdmin && !isAdminUser)
      throw new Meteor.Error('not-authorized');

    const report = await Reports.findOneAsync({ _id: reportId, host });
    if (!report) throw new Meteor.Error('not-found');

    const updated = await Reports.updateAsync(reportId, {
      $set: {
        status,
        reviewNote: reviewNote ?? '',
        reviewedBy: user._id,
        reviewedAt: new Date(),
      },
    });

    // Once the report reaches a terminal state, no admin needs to act on it
    // anymore — clear every notification that pointed at it.
    if (status === 'resolved' || status === 'rejected') {
      try {
        await Meteor.users.updateAsync(
          { 'notifications.reportId': reportId },
          { $pull: { notifications: { reportId } } },
          { multi: true }
        );
      } catch (err) {
        // Status update already succeeded; don't fail the method over
        // notification cleanup. The next dismiss / prune will catch stragglers.
        console.error('failed to clear report notifications', reportId, err);
      }
    }

    return updated;
  },
});
