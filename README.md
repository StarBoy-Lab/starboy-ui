# starboy-ui

A trimmed, generic copy of the StarBoy Lab website interface: shared UI components, the dark theme, holiday decorations, and sample content pages.

This is not the full production site. Account, moderation, and operational code are not included.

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
