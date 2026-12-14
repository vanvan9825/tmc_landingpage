export type AdminTab =
  | 'overview'
  | 'inquiries'
  | 'company'
  | 'services'
  | 'projects'
  | 'news'
  | 'images';

export type RouteMatch =
  | { page: 'home' }
  | { page: 'about-services'; hash?: string }
  | { page: 'projects' }
  | { page: 'project-detail'; slug: string }
  | { page: 'news' }
  | { page: 'news-detail'; slug: string }
  | { page: 'contact'; preselectedService?: string }
  | { page: 'admin'; tab?: AdminTab };

const ADMIN_TABS: ReadonlySet<string> = new Set([
  'overview',
  'inquiries',
  'company',
  'services',
  'projects',
  'news',
  'images',
]);

export function parseRoute(pathname: string, hash = ''): RouteMatch {
  const cleanPath = pathname.replace(/\/+$/, '') || '/';

  if (cleanPath === '/' || cleanPath === '/home') {
    return { page: 'home' };
  }
  if (cleanPath === '/about-services') {
    return { page: 'about-services', hash: hash || undefined };
  }
  if (cleanPath === '/projects') {
    return { page: 'projects' };
  }
  if (cleanPath.startsWith('/projects/')) {
    const slug = decodeURIComponent(cleanPath.slice('/projects/'.length));
    return { page: 'project-detail', slug };
  }
  if (cleanPath === '/news') {
    return { page: 'news' };
  }
  if (cleanPath.startsWith('/news/')) {
    const slug = decodeURIComponent(cleanPath.slice('/news/'.length));
    return { page: 'news-detail', slug };
  }
  if (cleanPath === '/contact') {
    return { page: 'contact' };
  }
  if (cleanPath === '/admin') {
    const tab = ADMIN_TABS.has(hash) ? (hash as AdminTab) : undefined;
    return { page: 'admin', tab };
  }
  if (cleanPath.startsWith('/admin/')) {
    const rawTab = cleanPath.slice('/admin/'.length);
    const tab = ADMIN_TABS.has(rawTab) ? (rawTab as AdminTab) : undefined;
    return { page: 'admin', tab };
  }
  return { page: 'home' };
}

export function routeToPath(route: RouteMatch): string {
  switch (route.page) {
    case 'home':
      return '/';
    case 'about-services':
      return route.hash ? `/about-services#${route.hash}` : '/about-services';
    case 'projects':
      return '/projects';
    case 'project-detail':
      return `/projects/${encodeURIComponent(route.slug)}`;
    case 'news':
      return '/news';
    case 'news-detail':
      return `/news/${encodeURIComponent(route.slug)}`;
    case 'contact':
      return '/contact';
    case 'admin':
      return route.tab && route.tab !== 'overview' ? `/admin/${route.tab}` : '/admin';
  }
}
