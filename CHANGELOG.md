# Changelog

All notable changes to this project will be documented in this file.

The format is based on [Keep a Changelog](https://keepachangelog.com/en/1.1.0/),
and this project adheres to [Semantic Versioning](https://semver.org/spec/v2.0.0.html).

## [0.1.0] - 2026-12-31

### Added

- First public release: a trimmed, generic copy of the StarBoy Lab website interface, built with Next.js 16, React 19, TypeScript, and Tailwind CSS 4.
- Sample pages with placeholder content for the home page (including a terminal demo), projects list and project details, Update Log, and About page, plus loading and 404 pages.
- Shared components for the site header, footer, containers, cards, links, pagination, and page transitions.
- Dark-only theme with liquid-glass styles and decorative effects that respect reduced-motion preferences.
- Holiday decorations for Thanksgiving, Christmas, and New Year, selected automatically by date (America/Phoenix time), with a Christmas countdown on the home page and a script to generate holiday artwork.
- Example security headers, including a Content Security Policy that restricts resources to the same site and blocks framing, inline styles, and `unsafe-eval`. Inline scripts are still allowed for this static sample; production use should switch to per-request nonces.
- Optional Cloudflare Workers build using OpenNext, with a Wrangler configuration template that uses placeholder values.
- gitleaks workflow to scan the repository for committed secrets.
- CodeQL workflow for JavaScript and TypeScript, running on pushes and pull requests to `main` and weekly.
- Dependabot for weekly npm and GitHub Actions updates.
- Build check on GitHub Actions that runs `npm ci` and `npm run build` (including the TypeScript check) for every push and pull request to `main`.
- Desktop and mobile screenshots and an animated preview of the holiday themes in the README.

[0.1.0]: https://github.com/StarBoy-Lab/starboy-ui/releases/tag/v0.1.0
