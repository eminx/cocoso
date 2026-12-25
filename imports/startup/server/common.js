import { Meteor } from 'meteor/meteor';
import { Accounts } from 'meteor/accounts-base';
import React from 'react';

import Hosts from '/imports/api/hosts/host';
import Memberships from '/imports/api/memberships/membership';
import Activities from '/imports/api/activities/activity';
import Occurrences from '/imports/api/occurrences/occurrence';
import Registrations from '/imports/api/registrations/registration';
import { buildOccurrenceFields } from '/imports/api/occurrences/occurrence.helpers';
import { call } from '/imports/api/_utils/shared';

import mailtranslations from './mailtranslations';

const { cdn_server } = Meteor.settings;

// This app serves multiple tenant hostnames, while ROOT_URL points at the
// platform portal. Meteor's dynamic-import package would otherwise POST lazy
// chunk requests to ROOT_URL (portal.fanus.app), making every tenant site's
// chunk load cross-origin. Force it to use the current location origin so
// loadable()/import() chunks load same-origin from whichever tenant domain
// the visitor is on.
if (!Meteor.settings.public) {
  Meteor.settings.public = {};
}
Meteor.settings.public.packages = {
  ...(Meteor.settings.public.packages || {}),
  'dynamic-import': {
    ...((Meteor.settings.public.packages || {})['dynamic-import'] || {}),
    useLocationOrigin: true,
  },
};

function setupSMTP() {
  const smtp = Meteor.settings?.mailCredentials?.smtp;
  const authDomain = Meteor.settings?.public?.authDomain;

  if (!smtp) {
    console.warn(
      'SMTP settings not found in Meteor.settings.mailCredentials.smtp'
    );
    return;
  }
  if (!authDomain) {
    console.warn('Auth Domain not found in Meteor.settings.public.authDomain');
    return;
  }

  process.env.MAIL_URL = `smtps://${encodeURIComponent(smtp.userName)}:${
    smtp.password
  }@${smtp.host}:${smtp.port}`;

  const platformName = Meteor.settings?.public?.name;
  const fromEmail = `${platformName} ${smtp.fromEmail}`;

  const browserLang = navigator.language.split('-')[0];
  const translations = mailtranslations[browserLang] ?? mailtranslations['en'];

  Accounts.urls.verifyEmail = (token) =>
    `https://${authDomain}/verify-email/${token}`;
  Accounts.urls.resetPassword = (token) =>
    `https://${authDomain}/reset-password/${token}`;

  Accounts.emailTemplates.siteName = platformName;
  Accounts.emailTemplates.from = fromEmail;

  Accounts.emailTemplates.resetPassword.from = () => fromEmail;
  Accounts.emailTemplates.resetPassword.subject = (user) => {
    return translations.resetPassword.subject(platformName);
  };
  Accounts.emailTemplates.resetPassword.html = (user, url) => {
    const newUrl = url.replace('#/', '');
    return translations.resetPassword.html(newUrl, user.username);
  };

  Accounts.emailTemplates.verifyEmail.from = () => fromEmail;
  Accounts.emailTemplates.verifyEmail.subject = (user) => {
    return translations.verifyEmail.subject(platformName);
  };
  Accounts.emailTemplates.verifyEmail.html = (user, url) => {
    return translations.verifyEmail.html(url, user.username);
  };
}

export function setupServer() {
  setupSMTP();

  if (cdn_server) {
    WebAppInternals.setBundledJsCssPrefix(cdn_server);
  }
}
