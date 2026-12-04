# Contributing to CougarJobs

Thanks for helping make CougarJobs better for Cougs.

## Bugs and ideas

- **Bugs:** open a [GitHub issue](https://github.com/MarkShinozaki/cougarjobs/issues) using the bug template. Include steps, what you expected, and screenshots if it's visual.
- **Features:** open an issue with the feature template before writing code, so we can agree it fits.
- **Security problems:** do not open an issue. Follow [SECURITY.md](SECURITY.md).

## Workflow

1. Fork the repo and create a branch from `main` (for example `fix/search-icon` or `feat/job-filters`).
2. Set up locally: `bun install`, then `bun dev`.
3. Make your change, keeping it small and focused.
4. Make sure these pass:
   ```bash
   bun run lint
   bun run typecheck
   bun run build
   ```
5. Open a pull request against `main` and fill in the template. Add screenshots (light and dark mode) for UI changes.

## Code style

- TypeScript everywhere; no `any` unless there's a good reason.
- Tailwind v4 utilities; keep custom CSS inside `@layer`.
- Reuse existing components before adding new ones.
- ESLint must pass with zero warnings.

## Design

- Follow [BRANDING.md](BRANDING.md) for logo, colors, type and dark mode.
- **Keep it simple and minimal.** CougarJobs is intentionally clean with few features. Polish beats more features; changes that add clutter will likely be declined.

## Out of scope

- The gateway (API) and database services are private and not in this repo. Backend changes, data access and integrations can't be accepted here.
- Never commit secrets, API keys or `.env` files.

## License

By contributing, you agree that your contributions are licensed under the [MIT License](LICENSE).
