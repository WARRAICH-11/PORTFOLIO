# Hassan Warraich

[Portfolio](https://warraich-11.is-a.dev/) · [Vercel](https://hassanwarraich.vercel.app/) · [GitHub](https://github.com/WARRAICH-11/PORTFOLIO) · [GitLab](https://gitlab.com/WARRAICH-11/portfolio)

The portfolio uses React, TypeScript and Vite. Use Node 22 and run `npm ci`, then `npm run dev` for development.

## Publishing

- Keep the GitLab and GitHub `main` branches on the same version of the source. Push updates to both remotes. The existing Vercel integration builds from GitLab.
- `npm run build` type-checks the client, builds the static assets and renders the initial HTML. Use `npm run preview` to check the output.
- From a checkout with GitHub write access, `npm run deploy` runs the build and publishes only `dist/` to the GitHub repository’s `gh-pages` branch. The domain comes from `public/CNAME`. Keep the root paths, custom domain and HTTPS settings intact.
- Both hosts use the custom domain for canonical and sharing links. Existing links such as [VISION](https://warraich-11.is-a.dev/#work/vision) use URL fragments and require no rewrite rules.

## Editing

- Project descriptions, public links and local example data live in `src/site/projects.ts`. A project can link to a demo, a public repository or both.
- Project illustrations are in `Artwork.tsx` and `ProjectScenes.tsx`. Motion follows scrolling where supported and respects reduced motion preferences.
- Edit the email, booking link and social profiles in `src/site/links.ts`. The call link opens the Iron Cord Labs calendar. Edit services and the bio in `Profile.tsx`.
- Check mobile layouts, keyboard focus after closing a project and reduced motion before publishing.
