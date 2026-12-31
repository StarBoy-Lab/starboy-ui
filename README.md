# starboy-ui

A trimmed, generic copy of the StarBoy Lab website interface: shared UI components, the dark theme, holiday decorations, and sample content pages.

This is not the full production site. Account, moderation, and operational code are not included.

## Preview

The sample pages use placeholder content ("Your Lab"). The holiday decorations are picked automatically from the calendar date.

![Home page cycling through the default, Thanksgiving, Christmas, and New Year decorations](docs/screenshots/seasonal-themes.gif)

| Home | Projects |
| --- | --- |
| ![Home page with the default dark theme](docs/screenshots/home-default.png) | ![Projects listing page](docs/screenshots/projects.png) |

| Project detail | Update Log |
| --- | --- |
| ![Sample project detail page](docs/screenshots/project-detail.png) | ![Update Log page](docs/screenshots/updates.png) |

### Seasonal decorations

| Thanksgiving | Christmas | New Year |
| --- | --- | --- |
| ![Home page with Thanksgiving decorations](docs/screenshots/home-thanksgiving.png) | ![Home page with Christmas decorations](docs/screenshots/home-christmas.png) | ![Home page with New Year decorations](docs/screenshots/home-newyear.png) |

### Mobile

| Home | Home, Christmas | Projects |
| --- | --- | --- |
| ![Home page on a phone](docs/screenshots/mobile-home.png) | ![Home page on a phone with Christmas decorations](docs/screenshots/mobile-home-christmas.png) | ![Projects page on a phone](docs/screenshots/mobile-projects.png) |

## What's included

- UI primitives such as containers, cards, links, pagination, and page transitions
- Dark theme styles and decorative visual effects
- Date-based holiday decorations (Thanksgiving, Christmas, and New Year)
- Sample home, projects, update log, and about pages
- Cloudflare Workers / OpenNext configuration with placeholder values

## Quick start

```bash
git clone https://github.com/StarBoy-Lab/starboy-ui.git
cd starboy-ui
npm install
npm run build
npm run dev
```

To build for Cloudflare Workers:

```bash
cp wrangler.example.jsonc wrangler.jsonc
```

Open `wrangler.jsonc` and fill in your own values, including your Cloudflare account ID and domain. This local file is ignored by git.

```bash
npm run cf:build
```

## Security notes

The Content Security Policy in `next.config.ts` is an example. It limits resources to the same site, disallows inline styles and framing, and does not allow `unsafe-eval`. Data URLs are allowed only for images because some decorative assets use embedded SVGs.

Only `script-src` still allows `'unsafe-inline'`, because the statically rendered Next.js pages and the theme initialization script need inline scripts.

In production, use middleware to generate a per-request nonce. Send that nonce in the Content-Security-Policy header and forward it to Next.js and the theme script, as described in the [Next.js CSP guide](https://nextjs.org/docs/app/guides/content-security-policy). After switching to nonces, remove `'unsafe-inline'` from `script-src`.

This policy describes the production build. If you need to run `next dev`, keep any development-only exceptions separate and do not carry them into production.

## License

The source code is licensed under the MIT License. See [LICENSE](LICENSE).

The original site's name, mascot, logo, text, and photos are not covered by the MIT License. All rights reserved. See [NOTICE](NOTICE).
