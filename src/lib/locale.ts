export type Locale = 'vi' | 'en';

export function basePath(path: string) {
  return path.replace(/^\/en(?=[/?#]|$)/, '') || '/';
}

export function localePath(href: string, locale: Locale) {
  if (!href.startsWith('/') || href.startsWith('//') || href.startsWith('/api/')) return href;
  const path = basePath(href);
  const canonical = path.startsWith('?') || path.startsWith('#') ? '/' + path : path;
  return locale === 'en' ? (path === '/' ? '/en' : '/en' + canonical) : canonical;
}
