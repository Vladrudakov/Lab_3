# Hotel Booking System API — OpenAPI, TypeScript SDK & Zudoku Docs

Laboratory Work #3 (**Variant 1: Hotel Booking System — `Hotel`, `Room`**).

## Contents

- **[`apis/openapi.yaml`](./apis/openapi.yaml)** — OpenAPI 3.0.3 specification defining full CRUD operations for `Hotel` and `Room`, query filtering, pagination, status codes (`200`, `201`, `204`, `400`, `401`, `404`, `409`, `500`), examples, and dual authentication (`bearerAuth` JWT + `apiKeyAuth` `X-API-Key`).
- **[`sdk/typescript-fetch/`](./sdk/typescript-fetch/)** — TypeScript Fetch SDK client (`hotel-booking-sdk`) generated via OpenAPI Generator CLI `7.28.0`.
- **[`pages/`](./pages/) & [`zudoku.config.tsx`](./zudoku.config.tsx)** — Local Zudoku documentation portal featuring:
  - Top navigation: `Documentation`, `API Reference`, `About`
  - Left sidebar: `Installation`, `Authorization`, `About`
- **[`.github/workflows/deploy.yml`](./.github/workflows/deploy.yml)** — Automated GitHub Actions workflow deploying the built Zudoku portal to GitHub Pages.

## Local Development

```bash
# Install dependencies
npm install

# Run Zudoku documentation portal locally
npm run dev

# Build static documentation site (outputs to ./dist)
npm run build

# Validate the OpenAPI specification
npm run validate:api

# Regenerate the TypeScript Fetch SDK
npm run generate:sdk
```

## Deploying to GitHub Pages

1. Push this repository to GitHub (e.g., `https://github.com/Vladrudakov/hotel-booking-api`).
2. Open **Settings → Pages** in your GitHub repository.
3. Under **Build and deployment → Source**, select **GitHub Actions**.
4. The workflow in `.github/workflows/deploy.yml` automatically detects the repository name for `basePath`, builds Zudoku, and publishes the site to `https://<username>.github.io/<repo-name>/`.

## Author

**Vlad Rudakov** — [github.com/Vladrudakov](https://github.com/Vladrudakov) · `mc.litecloud@gmail.com`
