// Turns a site path like '/tas/' into the right address for wherever the site is hosted.
// Locally and at a domain root this is unchanged; on GitHub Pages it adds the repo name, e.g. /my-repo/tas/.
export const url = (path: string) => import.meta.env.BASE_URL + path.replace(/^\//, '');
