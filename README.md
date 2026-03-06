# gitlab-cicd-demo

A complete, runnable **Node.js** project that demonstrates a production-grade
**GitLab CI/CD pipeline** with branch-based deployment rules.

---

## 📁 Project Structure

```
gitlab-cicd-demo/
├── .gitlab-ci.yml          ← Pipeline definition (the star of the show)
├── .eslintrc.js            ← ESLint rules (used by test_lint job)
├── .gitignore
├── package.json
│
├── config/
│   ├── index.js            ← Centralised env-var config loader
│   └── .env.example        ← Template — copy to .env for local dev
│
├── scripts/
│   ├── build.js            ← npm run build (copies src → dist/)
│   └── deploy.sh           ← Deployment script (called by CI deploy jobs)
│
├── src/
│   ├── index.js            ← Entry point (starts HTTP server)
│   ├── app.js              ← Express app factory
│   ├── routes/
│   │   ├── api.js          ← /api/* endpoints
│   │   └── health.js       ← /health endpoint
│   └── services/
│       ├── mathService.js  ← Pure math utilities (unit-test target)
│       └── messageService.js ← In-memory message store
│
└── tests/
    ├── unit/
    │   ├── mathService.test.js
    │   └── messageService.test.js
    └── integration/
        └── api.test.js     ← Supertest end-to-end API tests
```

---

## 🔄 Pipeline Overview

```
commit push
     │
     ▼
┌────────────┐   ┌────────────┐   ┌───────────────────────┐   ┌─────────────────────┐
│  install   │──▶│   build    │──▶│         test          │──▶│       deploy        │
│            │   │            │   │  unit · lint · integ  │   │  (branch-dependent) │
└────────────┘   └────────────┘   └───────────────────────┘   └─────────────────────┘
```

### Branch rules

| Branch        | install | build | test | deploy_dev | deploy_prod |
|---------------|:-------:|:-----:|:----:|:----------:|:-----------:|
| `feature/*`   | ✅      | ✅    | ✅   | ❌         | ❌          |
| `develop`     | ✅      | ✅    | ✅   | ✅ auto    | ❌          |
| `main`        | ✅      | ✅    | ✅   | ❌         | ✅ manual   |

> **`deploy_prod` requires a manual trigger** (the `when: manual` gate) to
> prevent accidental production deployments.

---

## 🔐 GitLab CI/CD Variables

Set these in **GitLab → Settings → CI/CD → Variables** (mark them as **masked**
and **protected** as appropriate).

| Variable      | Used by       | Description                              |
|---------------|---------------|------------------------------------------|
| `DEV_SERVER`  | `deploy_dev`  | Hostname / IP of the development server  |
| `PROD_SERVER` | `deploy_prod` | Hostname / IP of the production server   |
| `API_KEY`     | `deploy.sh`   | Secret key for authenticating deploys    |

For local development, copy `config/.env.example` to `.env` and fill in values.

---

## 🚀 Local Development

```bash
# 1. Install dependencies
npm install

# 2. Set up local env
cp config/.env.example .env
# Edit .env with your local values

# 3. Start dev server
npm run start:dev
# → http://localhost:3000

# 4. Available endpoints
curl http://localhost:3000/
curl http://localhost:3000/health
curl "http://localhost:3000/api/add?a=5&b=3"
curl "http://localhost:3000/api/multiply?a=6&b=7"
curl http://localhost:3000/api/messages
curl -X POST http://localhost:3000/api/messages \
     -H "Content-Type: application/json" \
     -d '{"text":"Hello GitLab CI!"}'
```

---

## 🧪 Running Tests Locally

```bash
# Lint
npm run lint

# Unit tests (with coverage)
npm run test:unit

# Integration tests
npm run test:integration

# All tests
npm test

# Build
npm run build
```

---

## 📦 Pipeline Jobs Explained

### `install_deps`
Runs `npm ci` (reproducible install from `package-lock.json`).
The `node_modules/` folder is cached using the `package-lock.json` checksum as
cache key, so subsequent pipelines on the same dependencies are fast.

### `build_app`
Runs `scripts/build.js`, which:
1. Cleans `dist/`
2. Copies `src/` into `dist/src/`
3. Writes `dist/build-info.json` (version, commit time, Node version)
4. Writes a production-only `dist/package.json`

The `dist/` artefact is passed to downstream jobs and retained for 1 day.

### `test_unit`
Runs Jest unit tests with coverage. Publishes:
- **JUnit XML** report (`junit.xml`) — shown in GitLab MR test summary
- **Cobertura** coverage report — shown as coverage % on MR

### `test_lint`
Runs ESLint across `src/` and `tests/`. Fails the pipeline on any rule violation.

### `test_integration`
Runs Supertest end-to-end tests against the running Express app (no server
needed — Supertest binds directly to the app). Only runs on `develop` and `main`.

### `deploy_dev`
- Runs **only on the `develop` branch**
- Uses `$DEV_SERVER` and `$API_KEY` variables
- Calls `scripts/deploy.sh` which simulates `rsync` + `pm2 reload`
- `resource_group: development` prevents concurrent dev deploys

### `deploy_prod`
- Runs **only on the `main` branch**, but requires **manual approval**
- Uses `$PROD_SERVER` and `$API_KEY` variables
- `resource_group: production` prevents concurrent prod deploys
