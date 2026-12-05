export const EXCLUDED_PREFIXES = ['/Proyecto-Final'];

export function isExcludedPath(pathname) {
  return EXCLUDED_PREFIXES.some(
    (prefix) => pathname === prefix || pathname.startsWith(`${prefix}/`)
  );
}

const fileExtensionRegexp = new RegExp('/[^/?]+\\.[^/]+$');

export function isAppNavigation({ request, url }) {
  if (request.mode !== 'navigate') {
    return false;
  }

  if (isExcludedPath(url.pathname)) {
    return false;
  }

  if (url.pathname.startsWith('/_')) {
    return false;
  }

  if (fileExtensionRegexp.test(url.pathname)) {
    return false;
  }

  return true;
}
