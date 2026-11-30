# Website deployment

Tasty Text uses one repository and one Vercel project: `SonghaiFan/tasty-text` and `songhaifans-projects/tasty-text`. The canonical Playground URL is https://tasty-text.vercel.app/.

| Target | Build | Output | Hosting |
| --- | --- | --- | --- |
| Homepage + documentation | `npm run build:home` | `home-dist/` | GitHub Pages at `/tasty-text/` |
| Playground | `npm run build:playground` | `playground-dist/` | Vercel at `/` |
| Local combined demo | `npm run build:demo` | `demo-dist/` | Local development |

`vercel.json` selects the standalone Playground and deploys the `api/` link-preview and stock-price handlers. There is no separate Writer app, compatibility project, or migration page. Update first-party links directly when names change.

The Pages workflow runs on `main`. Vercel skips commits that change only documentation or repository metadata. Builds enforce a 10 MB total output budget and a 3 MB JavaScript budget; run `npm run check:bundle` after a website build to inspect the totals.

Public website links use `VITE_PLAYGROUND_URL` in `.env.home` and `VITE_HOME_URL` / `VITE_DOCS_URL` in `.env.playground`. Keep those public URLs aligned with the canonical deployment.

The library package is independent of the website builds. Generated output and local Vercel metadata are ignored by Git. Keep deployment retention short for this greenfield project; preserve only the history needed to validate changes and recover the current release.
