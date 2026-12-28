# rid.dev landing page

Personal one-page landing for the "rid.dev" developer brand (Raúl Diéguez), built with Next.js as a static export and hosted on AWS Amplify (free tier, default amplifyapp.com URL; no custom domain yet).
Brand kit (source of truth for symbol, colors, fonts, copy): `/Users/rid/Proyectos Personales/rid-dev-brand/` (README.md, svg/, png/, fonts/, github/profile-README.md).

## Specs

- S1 — Hosting: "AWS Amplify (capa gratuita)". The site must deploy on Amplify Hosting from the GitHub repo with a committed `amplify.yml`; the build output is a fully static export (`output: 'export'`, `out/` folder). No domain purchase: "Por ahora sin web" / "saquemos por el momento el dominio … en la cuenta gratuita de amplify de aws".
- S2 — Page type: "Landing personal de una página". One page (`/`) with: hero (animated 3D obsidian jellyfish, "rid.dev", "FROM IDEA TO PRODUCTION", one-line intro), What I do, Tech stack, Featured projects, How I work, Links, footer.
- S3 — Stack: "Next.js (estático)". Next.js App Router + TypeScript, static export, no server features.
- S4 — Brand: palette 10S Obsidian blood (#000000, #1A0606, #2F2A2A, #0D0B0B, #9CA3AF, #991B1B, #B91C1C, #F87171, #FAFAFA); wordmark "rid" #FAFAFA + ".dev" #B91C1C in Space Grotesk Bold; descriptor "FROM IDEA TO PRODUCTION" in JetBrains Mono SemiBold #F87171; jellyfish symbol geometry exactly as in the kit; dark radial background #1A0606 → #000000. Brand/content language: English.
- S5 — Content (English), consistent with github/profile-README.md: intro "Hi, I'm Raúl Diéguez — full-stack developer. I take products from idea to production: web, mobile and integrations."; What I do: Web apps (Next.js/React), Mobile (React Native + Expo/EAS), Backend & APIs (Node.js, NestJS, Spring Boot, .NET), Data (PostgreSQL, Prisma, Supabase, Oracle), Deploy (Vercel, Railway, AWS Amplify); Featured projects: Mi Casa Pro — "my full-stack starter" (https://github.com/RIDProjects/Mi-Casa), ecoflow-monitor (https://github.com/rid-dot-dev/ecoflow-monitor), ecoflow-monitor-app (https://github.com/rid-dot-dev/ecoflow-monitor-app); How I work: "Understand before coding", "Small, reviewable changes with tests", "AI as a tool I direct, not a shortcut"; Links: GitHub https://github.com/rid-dot-dev. No invented contact info, social URLs, stats or testimonials (YouTube/Instagram links are added later when the user provides them).
- S6 — Quality: responsive (mobile first), accessible (semantic landmarks, alt text, sufficient contrast, `prefers-reduced-motion` disables the jellyfish animation), favicon/apple-touch/OG image from the kit, page metadata (title "rid.dev · From idea to production", description).

## Tasks

- T1 — S2-S6 — writer (gentle-ai-worker) — scaffold Next.js static site + landing page + tests + docs — done, commit: 2395ac9 (npm test 9/9, lint ok, build ok)
- T2 — S1 — writer (gentle-ai-worker) — `amplify.yml` + README deploy section — done, commit: ad622c7 (+ README in 2395ac9)
- T3 — S1 — parent — create GitHub repo rid-dot-dev/rid-dev-web and push — done (public, main pushed)
- T4 — S1 — human — connect the repo in the Amplify console (GitHub OAuth) and confirm the live URL — dropped (L4: hosting moved to Vercel)
- T5 — L4 — parent — deploy to Vercel under a vercel.app domain — done: https://rid-dev.vercel.app (project rid-dev, GitHub repo connected, NEXT_PUBLIC_SITE_URL set; og:image verified absolute)

## Log

- L1 — User (verbatim): "saquemos por el momento el dominio en vercel o mejor vamos a hacerlo en la cuenta gratuita de amplify de aws el resto vemos en la marcha"
- L2 — User answers: hosting "AWS Amplify (capa gratuita)"; web "Landing personal de una página"; stack "Next.js (estático)".
- L4 — User (verbatim): "montalo en vercel bajo un dominio de vercel"
- L3 — Evidence: no AWS CLI or Vercel CLI installed on this machine; Amplify deploy will be connected via the Amplify console. GitHub account is `rid-dot-dev` (gh authenticated).
