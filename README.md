# Hassan Warraich

[Portfolio](https://warraich-11.is-a.dev/) · [Vercel](https://hassanwarraich.vercel.app/) · [GitHub](https://github.com/WARRAICH-11/PORTFOLIO) · [GitLab](https://gitlab.com/WARRAICH-11/portfolio)

The portfolio uses React, TypeScript and Vite. Use Node 22 and run `npm ci`, then `npm run dev` for development.

## Publishing

Push website changes to **GitLab `main`**. Vercel builds from GitLab using its existing integration. Once the GitLab build passes, `sync_github` publishes the source to GitHub `main` and the same build output to `gh-pages`. GitHub Pages serves [warraich-11.is-a.dev](https://warraich-11.is-a.dev/) using `public/CNAME`. Keep this domain and the root asset paths intact.

- Edit the site in GitLab. Changes made directly on GitHub can be replaced on the next sync. Both GitHub branches retain their own history.
- Only protected `main` builds publish. The job skips stale builds and unchanged trees. Both branch updates run in one atomic push. The hosts finish deploying independently.
- Public source includes `src/`, `public/`, the build configuration, documentation and sync script. Update the explicit path list in `scripts/sync-github.sh` if you add other top-level source files. Keep private data out of all public paths.
- Check [GitLab pipelines](https://gitlab.com/WARRAICH-11/portfolio/-/pipelines) and [GitHub Pages runs](https://github.com/WARRAICH-11/PORTFOLIO/actions) for publication status. When a build or push fails, the previously published Pages site remains available.
- To preview locally, run `npm run build` and `npm run preview`. Each project has a static page such as [VISION](https://warraich-11.is-a.dev/work/vision/). The build creates the sitemap from the same project list and keeps older hash links working.

### One-time access and token renewal

1. Create a [fine-grained GitHub token](https://github.com/settings/personal-access-tokens/new?name=GitLab%20portfolio%20sync&target_name=WARRAICH-11&contents=write) for **WARRAICH-11/PORTFOLIO** only, with **Contents → Read and write**.
2. In [GitLab CI/CD variables](https://gitlab.com/WARRAICH-11/portfolio/-/settings/ci_cd#js-cicd-variables-settings), set `PORTFOLIO_GITHUB_TOKEN` to the token. Choose **Masked and hidden**, enable **Protect variable**, disable **Expand variable reference** and scope it to `github-pages` when available. Never commit the token.
3. Run a fresh pipeline for GitLab `main`. A missing token produces a warning in `sync_github`. Replace an expired or revoked token in the same variable and run a new pipeline.

## Editing

- Project descriptions, public links and local example data live in `src/site/projects.ts`. A project can link to a demo, a public repository or both.
- Project illustrations are in `Artwork.tsx` and `ProjectScenes.tsx`. Motion follows scrolling where supported and respects reduced motion preferences.
- Edit the email, booking link and social profiles in `src/site/links.ts`. The call link opens the Iron Cord Labs calendar. Edit services and the bio in `Profile.tsx`.
- Check mobile layouts, keyboard focus after closing a project and reduced motion before publishing.
