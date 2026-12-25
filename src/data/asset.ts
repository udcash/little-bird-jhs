/**
 * Resolve a file in /public against the deploy base path, so the site works both
 * locally ("/") and on GitHub Pages ("/little-birds-play-school/").
 * Full URLs (https://…) are returned unchanged.
 */
export function asset(path: string): string {
  if (/^(https?:)?\/\//.test(path) || path.startsWith("data:")) return path;
  return import.meta.env.BASE_URL + path.replace(/^\//, "");
}
