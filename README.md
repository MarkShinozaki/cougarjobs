# CougarJobs

CougarJobs helps **Washington State University** students and alumni find jobs in Seattle and across the Northwest (WA, OR, ID) and connect with professionals on LinkedIn.

## This repo is the open-source frontend

This repository contains only the CougarJobs web app (Next.js). The **gateway (API) and database services are private** and are not included here.

### Why the split?

- **Frontend is open for transparency.** Anyone can see how the site works, what it shows, and how it treats visitors, and can suggest improvements.
- **Backend and data stay private.** The gateway and database handle user data, credentials and integrations, so they are kept closed to protect students' information.
- **No secrets live in this repo.** Configuration and keys are stored in the hosting provider (Vercel), never in code. The frontend runs on its own with sample data.

## Run it locally

Requires [Bun](https://bun.sh).

```bash
bun install
bun dev
```

Open http://localhost:3000. No environment variables are needed.

## Scripts

```bash
bun dev            # Development server
bun run build      # Production build
bun start          # Production server
bun run lint       # ESLint
bun run typecheck  # TypeScript
```

## Stack

Next.js (App Router), TypeScript, Tailwind CSS v4, Lucide icons, Bun.

## Contributing and security

- Want to help? Read [CONTRIBUTING.md](CONTRIBUTING.md).
- Design follows [BRANDING.md](BRANDING.md).
- Found a vulnerability? See [SECURITY.md](SECURITY.md). Please don't open a public issue.

## License

[MIT](LICENSE) © 2026 Mark Shinozaki. The license covers this frontend only, not the private gateway or database services.

**Go Cougs!**
