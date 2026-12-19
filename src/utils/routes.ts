import { PageRoute } from '../types/travel';

export type ActiveRouteView = PageRoute | 'not-found';

export const ROUTE_PATHS: Record<PageRoute, string> = {
  home: '/',
  destinations: '/destinations',
  journal: '/journal',
  'stays-flights': '/stays-flights',
  'hosted-trips': '/hosted-trips',
  about: '/about',
  contact: '/contact',
};

const PATH_TO_ROUTE: Record<string, PageRoute> = {
  '/': 'home',
  '/home': 'home',
  '/destinations': 'destinations',
  '/journal': 'journal',
  '/stays-flights': 'stays-flights',
  '/hosted-trips': 'hosted-trips',
  '/about': 'about',
  '/contact': 'contact',
};

const LEGACY_HASH_TO_ROUTE: Record<string, PageRoute> = {
  home: 'home',
  destinations: 'destinations',
  journal: 'journal',
  'stays-flights': 'stays-flights',
  'hosted-trips': 'hosted-trips',
  about: 'about',
  contact: 'contact',
};

export function normalizePathname(pathname: string): string {
  const trimmed = pathname.trim().toLowerCase().replace(/\/+$/, '');
  return trimmed === '' ? '/' : trimmed;
}

export function resolveRouteFromLocation(
  pathname: string,
  hash = ''
): { view: ActiveRouteView; canonicalPath: string | null } {
  const normalized = normalizePathname(pathname);

  if (normalized === '/') {
    const cleanHash = hash.replace(/^#\/?/, '').trim().toLowerCase();
    if (cleanHash === '' || cleanHash === 'home') {
      return { view: 'home', canonicalPath: cleanHash === 'home' ? '/' : null };
    }
    const legacyRoute = LEGACY_HASH_TO_ROUTE[cleanHash];
    if (legacyRoute) {
      return { view: legacyRoute, canonicalPath: ROUTE_PATHS[legacyRoute] };
    }
    return { view: 'home', canonicalPath: null };
  }

  const matched = PATH_TO_ROUTE[normalized];
  if (matched) {
    const targetPath = ROUTE_PATHS[matched];
    return { view: matched, canonicalPath: pathname !== targetPath ? targetPath : null };
  }

  return { view: 'not-found', canonicalPath: null };
}
