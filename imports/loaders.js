import { redirect } from 'react-router';
import dayjs from 'dayjs';

import { call, parseTitle } from './api/_utils/shared';

export async function getHomeLoader({ Host, params, request }) {
  const host = Host?.host;
  const isPortalHost = Boolean(Host?.isPortalHost);
  const menu = Host?.settings?.menu;
  const homeRouteName = menu && menu[0]?.name;

  switch (homeRouteName) {
    case 'activities':
      return await getActivities({ host, isPortalHost, request });
    case 'calendar':
      return await getCalendarEntries({ request, host, isPortalHost });
    case 'groups':
      return await getGroups({ host, isPortalHost });
    case 'info':
      return await getPage({ request, params, host, isHomePage: true });
    case 'resources':
      return await getResources({ host, isPortalHost });
    case 'works':
      return await getWorks({ host, isPortalHost });
    case 'people':
      return await getPeople({ host, isPortalHost });
    default:
      return await getComposablePage({ params, Host, isHomePage: true });
  }
}

export async function getActivities({ request, host, isPortalHost }) {
  const url = new URL(request?.url);
  const showPast = url?.searchParams?.get('showPast') === 'true' || false;

  const activities = isPortalHost
    ? await call('getAllPublicActivitiesFromAllHosts', showPast)
    : await call('getAllPublicActivities', showPast, host);

  return {
    activities,
    showPast,
  };
}

export async function getActivity({ params }) {
  if (!params) {
    return null;
  }

  const { activityId } = params;

  const activity = await call('getActivityById', activityId);
  const documents = await call('getDocumentsByAttachments', activityId);

  return {
    activity,
    documents,
  };
}

export async function getCalendarEntries({ request, host, isPortalHost }) {
  const url = new URL(request?.url);
  // Default window: enough either side of "today" that the initial paint
  // (month view, plus a couple of prev/next clicks) doesn't need a refetch.
  // CalendarHandler updates rangeStart/rangeEnd via the calendar's
  // onRangeChange as the visible window moves, which re-runs this loader.
  const rangeStart =
    url?.searchParams?.get('rangeStart') ||
    dayjs().subtract(1, 'month').startOf('month').toISOString();
  const rangeEnd =
    url?.searchParams?.get('rangeEnd') ||
    dayjs().add(2, 'month').endOf('month').toISOString();

  const activities = await call(
    'getOccurrencesInRange',
    rangeStart,
    rangeEnd,
    isPortalHost,
    host
  );

  const resources = isPortalHost
    ? await call('getResourcesFromAllHosts')
    : await call('getResources', host);

  return {
    activities,
    resources,
  };
}

export async function getGroups({ host, isPortalHost }) {
  const groups = await call('getGroupsWithMeetings', isPortalHost, host);

  return {
    groups,
  };
}

export async function getGroup({ params }) {
  if (!params) {
    return null;
  }
  const { groupId } = params;
  const group = await call('getGroupWithMeetings', groupId);
  const documents = await call('getDocumentsByAttachments', groupId);

  return {
    documents,
    group,
  };
}

export async function getPages({ host }) {
  const pages = await call('getPages', host);

  return {
    pages,
  };
}

export async function getPage({ request, params, host, isHomePage }) {
  const pageTitleWithId = params?.pageTitleWithId;
  const page = await call('getPage', pageTitleWithId, host, isHomePage);

  if (page && !isHomePage) {
    const expectedSlug = `${parseTitle(page.title)}--${page._id}`;

    if (pageTitleWithId !== expectedSlug) {
      const url = new URL(request.url);
      const prefix = url.pathname.replace(/\/[^/]+$/, ''); // strip last segment
      throw redirect(`${prefix}/${expectedSlug}${url.search}${url.hash}`, {
        status: 301,
      });
    }
  }

  return {
    page,
  };
}

export async function getPeople({ host, isPortalHost }) {
  const keywords = await call('getKeywords');
  const users = await call('getHostMembers', host);

  return {
    keywords,
    users,
  };
}

export async function getResources({ host, isPortalHost }) {
  const resources = isPortalHost
    ? await call('getResourcesFromAllHosts')
    : await call('getResources', host);

  return {
    resources,
  };
}

export async function getResource({ params }) {
  if (!params) {
    return null;
  }

  const { resourceId } = params;
  const resource = await call('getResourceById', resourceId);
  const documents = await call('getDocumentsByAttachments', resourceId);

  return {
    documents,
    resource,
  };
}

export async function getUser({ host, params }) {
  if (!params) {
    return null;
  }

  const { usernameSlug } = params;
  const username = usernameSlug?.replace('@', '');
  const user = await call('getUserInfo', username, host);

  return {
    user,
  };
}

export async function getWorks({ host, isPortalHost }) {
  const works = isPortalHost
    ? await call('getAllWorksFromAllHosts')
    : await call('getAllWorks', host);

  return {
    works,
  };
}

export async function getWork({ params }) {
  if (!params) {
    return null;
  }

  const { usernameSlug, workId } = params;
  const username = usernameSlug?.replace('@', '');
  const work = await call('getWorkById', workId, username);
  const documents = await call('getDocumentsByAttachments', workId);

  return {
    documents,
    username,
    work,
  };
}

export async function getComposablePage({ request, params, Host, isHomePage }) {
  let composablePageTitleWithId = params?.composablePageId;

  if (!composablePageTitleWithId && isHomePage) {
    const firstPage = Host?.settings?.menu?.[0];
    if (!firstPage) return null;
    composablePageTitleWithId = `${parseTitle(firstPage.label)}--${
      firstPage.name
    }`;
  }

  if (!composablePageTitleWithId) {
    return null;
  }

  const composablePage = await call(
    'getComposablePage',
    composablePageTitleWithId,
    Host?.host
  );

  if (composablePage && !isHomePage && request) {
    const expectedSlug = `${parseTitle(composablePage.title)}--${
      composablePage._id
    }`;

    if (composablePageTitleWithId !== expectedSlug) {
      const url = new URL(request.url);
      const prefix = url.pathname.replace(/\/[^/]+$/, ''); // '/cp' or '/composed'
      throw redirect(`${prefix}/${expectedSlug}${url.search}${url.hash}`, {
        status: 301,
      });
    }
  }

  return {
    composablePage,
  };
}

export async function getCommunities() {
  const hosts = await call('getAllHosts');

  return {
    hosts,
  };
}

export async function getHostMembersForAdmin() {
  try {
    const members = await call('getHostMembersForAdmin');
    return { members };
  } catch {
    return { members: null };
  }
}

export async function getEmails() {
  try {
    const emails = await call('getEmails');
    return { emails };
  } catch {
    return { emails: null };
  }
}

export async function getComposablePageTitles() {
  try {
    const composablePageTitles = await call('getComposablePageTitles');
    return { composablePageTitles };
  } catch {
    return { composablePageTitles: null };
  }
}

export async function getActivitiesByUser({ params, host }) {
  if (!params) {
    return null;
  }

  const { usernameSlug } = params;
  const username = usernameSlug?.replace('@', '');
  const activities = await call('getActivitiesByUser', username, host);

  return {
    activities,
  };
}

export async function getGroupsByUser({ params, host }) {
  if (!params) {
    return null;
  }

  const { usernameSlug } = params;
  const username = usernameSlug?.replace('@', '');
  const groups = await call('getGroupsByUser', username, host);

  return {
    groups,
  };
}

export async function getWorksByUser({ params, host }) {
  if (!params) {
    return null;
  }

  const { usernameSlug } = params;
  const username = usernameSlug?.replace('@', '');
  const works = await call('getWorksByUser', username, host);

  return {
    works,
  };
}

export async function getNewsletters({ host }) {
  const newsletters = await call('getNewsletters', host);
  return {
    newsletters,
  };
}

export async function getNewsletterById({ params, host }) {
  if (!params) {
    return null;
  }
  const { newsletterId } = params;
  const newsletter = await call('getNewsletterById', newsletterId, host);

  return {
    newsletter,
  };
}

export async function getReportById({ params, host }) {
  if (!params) {
    return null;
  }
  const { reportId } = params;
  const report = await call('getReportById', reportId, host);

  return {
    report,
  };
}

// getReports — server method enforces admin-only access.
// Returns null on auth errors (DDP not yet authenticated on refresh); component revalidates once ready.
export async function getReports({ host }) {
  try {
    const reports = await call('getReports', host);
    return { reports };
  } catch {
    return { reports: null };
  }
}
