/**
 * Value of aria-current for a navigation link: "page" on the linked page itself,
 * "true" on the pages below it. Both paths must end with a slash.
 */
export function ariaCurrent(pathname: string, href: string): 'page' | 'true' | undefined {
  if (pathname === href) return 'page';
  return pathname.startsWith(href) ? 'true' : undefined;
}
