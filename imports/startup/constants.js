const defaultCalendar = [
  { value: 'month', isVisible: true },
  { value: 'week', isVisible: true },
  { value: 'day', isVisible: true },
  { value: 'agenda', isVisible: true },
  // { value: 'custom', isVisible: false },
];

const defaultMenu = [
  {
    label: 'Activities',
    name: 'activities',
    isVisible: true,
    visibility: 'everyone',
  },
  {
    label: 'Groups',
    name: 'groups',
    isVisible: true,
    visibility: 'everyone',
  },
  {
    label: 'Calendar',
    name: 'calendar',
    isVisible: true,
    visibility: 'everyone',
  },
  {
    label: 'Works',
    name: 'works',
    isVisible: true,
    visibility: 'everyone',
  },
  {
    label: 'People',
    name: 'people',
    isVisible: true,
    visibility: 'everyone',
  },
  {
    label: 'Resources',
    name: 'resources',
    isVisible: true,
    visibility: 'everyone',
  },
  {
    label: 'Info',
    name: 'info',
    isVisible: true,
    visibility: 'everyone',
  },
];

const defaultEmails = [
  {
    key: 'participant',
    subject: 'Welcome!',
    appeal: 'Dear',
    body: 'Welcome! As new part of our community, you may attend our groups and public events. Look forward to hanging out with you!',
  },
  {
    key: 'cocreator',
    subject: 'You are now verified',
    appeal: 'Dear',
    body: 'You are now verified in our community. This means that you are privileged to create public activities & groups, publish your works, and book resources in our community. \nLook forward!',
  },
  {
    key: 'admin',
    subject: 'You are now an admin',
    appeal: 'Dear',
    body: 'You are now registered as an admin in our space. This means that in addition to the privileges of being a contributor; you may create new pages and configure a bunch of options in our shared system. Please use your powers responsible, and enjoy. \nLook forward!',
  },
];

const defaultTheme = {
  hue: (Math.floor(Math.random() * 360) + 1).toString(),
  body: {
    backgroundColor: 'var(--cocoso-colors-theme-100)',
    backgroundImage: 'none',
    backgroundRepeat: 'no-repeat',
    borderRadius: '0.25rem',
    fontFamily: 'sans-serif',
  },
  heading: {
    fontFamily: 'Raleway',
  },
  menu: {
    backgroundColor: 'var(--cocoso-colors-theme-50)',
    borderColor: 'var(--cocoso-colors-theme-200)',
    borderRadius: '0.25rem',
    borderStyle: 'solid',
    borderWidth: '0',
    color: 'var(--cocoso-colors-theme-800)',
    fontStyle: 'normal',
    textTransform: 'none',
  },
  variant: 'custom',
};

export { defaultCalendar, defaultEmails, defaultMenu, defaultTheme };
