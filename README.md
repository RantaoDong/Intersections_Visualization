# Intersections

[Visit Intersections](https://rantaodong.github.io/Intersections_Visualization/) to explore the project.

See [PROJECT.md](PROJECT.md) for design decisions and [AGENTS.md](AGENTS.md) for collaboration rules.

## Development

Use Node.js 24 and npm. Run `npm ci` to install dependencies and `npm run dev` to start Vite. Open the project URL printed by Vite.

Run `npm run build` to check types and build the site in `dist/`. Use `npm run preview` to inspect the production build locally.

## Deployment

In **Settings → Pages → Build and deployment**, select **GitHub Actions** as the source. Leave the custom domain empty.

Every push to `main` triggers [Deploy to GitHub Pages](https://github.com/RantaoDong/Intersections_Visualization/actions/workflows/pages.yml). The workflow publishes only the built files after a successful build. To redeploy manually, select **Run workflow** on `main`.

Vite uses `/Intersections_Visualization/` as the base path to match the repository name. Update this path and the links above if the repository is renamed.
