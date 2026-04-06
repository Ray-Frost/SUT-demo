# sut-demo

`sut-demo` is the system under test (SUT) used in the paper's end-to-end testing setup. It is not the testing platform itself.

This repository is a small Next.js app that gives the test stack something concrete to drive: login, view assets, and add or delete assets.

## What This App Covers

Main business scenario:

- an operator signs in
- the operator lands on the asset dashboard
- the operator views existing hardware assets
- the operator starts the add-asset flow
- the operator can add or delete an asset

Core pages:

- `/`: login page
- `/dashboard`: asset list / dashboard
- `/dashboard/add`: add-asset form

Implementation notes:

- asset data is stored in browser `localStorage`
- the storage key is `sut-assets`
- demo login credentials are `admin / password`

## Local Start

Install dependencies:

```bash
npm install
```

Start the app:

```bash
npm run dev
```

Open [http://localhost:3000](http://localhost:3000).

`demo-test-lib` currently points to `http://localhost:3000` directly, so keeping this port matters for local smoke runs.

## E2E Selectors And Conventions

Current Playwright smoke coverage depends on these stable `data-testid` hooks:

- `username-input`
- `password-input`
- `login-btn`
- `asset-table`
- `add-asset-btn`

Other useful test hooks already present in the UI:

- `error-msg`
- `global-nav`
- `asset-name`
- `asset-serial`
- `asset-status`
- `asset-owner`
- `submit-asset-btn`
- `delete-btn-<assetId>` for row-level delete actions

Current test conventions:

- keep existing `data-testid` values stable unless you update the consuming tests
- prefer adding new dedicated test hooks instead of coupling E2E to text or CSS structure
- preserve the login flow and the `/dashboard` and `/dashboard/add` routes
- preserve local compatibility with `http://localhost:3000` for smoke testing

## Relationship To Other Repos

This repo is only the app under test.

- `demo-test-lib`: the Playwright-based smoke test project. It opens this app, uses the selectors above, and emits `results.json` plus case-code annotations for downstream consumption.
- `e2e-orchestrator`: the platform / operator UI and backend. It does not live here. It runs configured smoke suites from `demo-test-lib` against this app through `sut_base_url` (default `http://localhost:3000`) and stores run metadata and artifacts.

In short:

- `sut-demo` = target application
- `demo-test-lib` = test suite
- `e2e-orchestrator` = runner and observation platform
