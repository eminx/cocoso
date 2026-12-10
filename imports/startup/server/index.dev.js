import { Meteor } from 'meteor/meteor';

import { setupServer } from './common';
import './api';
import './migrations';
import './oauth';

Meteor.startup(() => {
  setupServer();
});
