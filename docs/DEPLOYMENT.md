# Website deployment

The homepage and Playground are separate static Vite builds from this repository.

- Homepage: https://songhaifan.github.io/tasty-text/
- Documentation: https://songhaifan.github.io/tasty-text/docs/
- Playground: https://visually-enriched-text-playground.vercel.app/

The Vercel project belongs to `songhaifans-projects` and is linked to the repository’s `main` branch.

The primary Vercel project is `visually-enriched-text-playground`. The compatibility project `vet-write` serves the same Playground at `https://visually-enriched-text-writer.vercel.app/`. Both connect to `SonghaiFan/tasty-text`, use the root `vercel.json`, and deploy the `api/` handlers for link previews and stock prices. Keep both addresses working for existing links and browser drafts.

| Target | Build | Output | Hosting |
| --- | --- | --- | --- |
| Homepage + documentation | `npm run build:home` | `home-dist/` | GitHub Pages at `/tasty-text/` |
| Playground | `npm run build:playground` | `playground-dist/` | Vercel at `/` |
| Local combined demo | `npm run build:demo` | `demo-dist/` | Homepage at `/`, Playground at `/playground/` |

The Pages workflow runs on pushes to `main` or manually from GitHub Actions. Pages must use GitHub Actions as its build source. `vercel.json` selects the standalone Playground build for the linked Vercel project.

Public cross-site links use `VITE_PLAYGROUND_URL` in `.env.home` and `VITE_HOME_URL` / `VITE_DOCS_URL` in `.env.playground`. These files contain public URLs only. Local development uses relative links. If either hosting address changes, update its matching URL and redeploy the referring site.

The library build and package exports are independent of both website deployments. Generated website output and local Vercel project metadata are ignored by Git.
