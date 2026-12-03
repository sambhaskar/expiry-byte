# Experibyte Website

React, TypeScript and Vite website with prerendered pages, metadata and static assets.

## Setup

Use Node.js 22+ and pnpm 9.15.0.

```sh
corepack enable
pnpm install --frozen-lockfile
pnpm dev
```

## Build

```sh
pnpm build
```

The build creates the website in `dist/`. The existing Cloudflare configuration serves this directory.

## GitHub and Hosting

Push this folder directly as the repository root. Keep the connected hosting project's root directory at the repository root and its build command as `pnpm build`.

- Application: `apps/vite/client/`
- Assets: `apps/vite/public/`
- Shared packages: `packages/`
- Local backups: `website1/website1.zip` (excluded from Git)

`website1/`, dependencies and generated output remain on your computer and are excluded from new commits. Configure `SITE_URL` in the hosting environment when changing the production domain.
