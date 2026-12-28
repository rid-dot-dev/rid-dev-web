# rid.dev

Personal one-page landing site for the **rid.dev** developer brand (Raúl Diéguez — full-stack developer, "From idea to production").

Built with Next.js (App Router, TypeScript) and exported as a fully static site (`output: 'export'` → `out/`). Styled with plain CSS and brand tokens from the rid.dev brand kit: dark radial background (`#1A0606` → `#000000`), Space Grotesk wordmark, JetBrains Mono descriptor, and the bioluminescent obsidian jellyfish symbol as an inline animated SVG (disabled under `prefers-reduced-motion`).

## Local development

```bash
npm install
npm run dev
```

Open <http://localhost:3000>.

## Tests

```bash
npm test
```

Vitest + Testing Library render the landing page and assert section headings, exact copy, project/GitHub links, the accessible jellyfish, and the reduced-motion CSS rule.

## Lint

```bash
npm run lint
```

## Build (static export)

```bash
npm run build
```

The static site is written to `out/` (including `out/index.html`). To preview the export locally:

```bash
npx serve out
```

## Deploy to AWS Amplify

The repository includes `amplify.yml`, so Amplify Hosting builds the static export with no extra configuration.

1. Open the AWS Amplify console and choose **Host web app** (Amplify Hosting).
2. Connect **GitHub** and select the repository `rid-dot-dev/rid-dev-web`.
3. Select the `main` branch. Amplify detects the committed `amplify.yml` automatically.
4. Confirm the build settings and deploy. The build runs `npm ci`, then `npm run build`, and publishes the `out/` directory.

This fits within the AWS Amplify free tier. The app is served at the default Amplify URL `https://main.<appId>.amplifyapp.com`. A custom domain can be added later from the Amplify console once you want one.

Optional: set `NEXT_PUBLIC_SITE_URL` in the Amplify environment variables (or add a domain later) to override the absolute URL used for Open Graph/Twitter metadata; otherwise it is derived from the Amplify branch and app ID at build time.
