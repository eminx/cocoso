import { Meteor } from 'meteor/meteor';
import { onPageLoad } from 'meteor/server-render';

import { setupServer } from './common';
import serverRenderer from './serverRenderer';
import './api';
import './migrations';
import './oauth';

Meteor.startup(async () => {
  setupServer();

  onPageLoad(async (sink) => {
    try {
      await serverRenderer(sink);
    } catch (error) {
      console.error('SSR Error:', error);
      sink.renderIntoElementById('root', '<div>Server rendering failed</div>');
    }
  });
});
