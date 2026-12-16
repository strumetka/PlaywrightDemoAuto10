# Playwright Sauce Demo

Playwright tests for Sauce Demo, the Rahul Shetty Academy demo shop, and the
Playwright website. The suite uses TypeScript and runs on Chromium, Firefox, and
WebKit.

## Prerequisites

- Node.js LTS and npm
- Internet access to the demo websites
- Git

## Setup

Clone the repository and install its dependencies and browsers:

```powershell
git clone https://github.com/strumetka/PlaywrightDemoAuto10.git
cd PlaywrightDemoAuto10
npm ci
npx playwright install
```

On Linux, use `npx playwright install --with-deps` to install browser system
dependencies too.

## Configuration

Configuration is in `playwright.config.ts`. By default, dotenv loads `.env` in
the project root. To select a different file, set `TEST_ENV` to its suffix; for
example, `TEST_ENV=qa` selects `.env.qa`. These files are optional and ignored
by Git. A file can set the Playwright base URL:

```dotenv
URL=https://example.com
```

`URL` is used as Playwright's `baseURL` for relative navigation. The current
tests mostly use hard-coded absolute URLs, so changing `URL` does not switch
their target websites. Existing environment variables take precedence over
values loaded from the file. Do not commit credentials or secrets.

The data-driven Sauce Demo tests read their cases from
`test-data/placeorder.json`. The API test uses the demo account configured in
`tests/APITestingdemo.spec.ts`; it adds an item to a shared demo cart and
places an order. Runs require the external sites to be available and may
change demo account data.

## Run tests

Run all tests in all three browsers:

```powershell
npx playwright test
```

By default, browsers are visible and the API test pauses in the Playwright
Inspector. Click **Resume** to continue. To run headlessly without the pause,
set `CI` for the command:

```powershell
$env:CI = "true"
npx playwright test
Remove-Item Env:CI
```

CI mode also uses one worker and retries failed tests twice. The commands above
use PowerShell; in a POSIX shell, run `CI=true npx playwright test` instead.

Run a specific file or browser:

```powershell
npx playwright test LoginSauceDataDriven.spec.ts
npx playwright test --project=chromium
```

The project also provides these npm scripts:

```powershell
npm run po-test-chromium
npm run po-test-chromium:qa
```

Both run `LoginSauce.spec.ts` in Chromium. The second selects `.env.qa` and
uses Windows `cmd` syntax; on other platforms, set `TEST_ENV=qa` in your shell
and run `npm run po-test-chromium`.

## Reports and CI

After a run, open the HTML report:

```powershell
npx playwright show-report
```

The configuration captures screenshots and videos; traces are collected on
the first retry. Results are stored in `test-results` and the HTML report in
`playwright-report`. These generated files are ignored by Git.

GitHub Actions runs the complete suite on pushes and pull requests to `main`
or `master`, and uploads the HTML report as an artifact.
