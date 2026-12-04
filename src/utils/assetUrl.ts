/**
 * Resolves public asset paths cleanly under both root hosting (Hostinger `/`)
 * and subpath hosting (GitHub Pages `/Demo-Planner/`).
 */
export function assetUrl(path: string): string {
  if (/^https?:\/\//i.test(path)) return path;
  const clean = path.replace(/^\/+/, '');
  return `${import.meta.env.BASE_URL}${clean}`;
}
