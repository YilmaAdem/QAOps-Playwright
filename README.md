## Project Overview

QAOps-Playwright is a Playwright-based learning and QA automation repository for testing web applications and REST APIs. It combines JavaScript and TypeScript examples, Page Object Model implementations, API and UI tests, Cucumber BDD scenarios, visual checks, Excel utilities, and Azure Playwright cloud execution.

The primary application under test is the Rahul Shetty Academy e-commerce application. The suite demonstrates complete purchase flows, authentication, order creation, order-history validation, network interception, negative scenarios, file downloads/uploads, and browser automation patterns.

### Key Capabilities

- Playwright UI automation
- REST API testing with Playwright request contexts
- Mixed API/UI end-to-end scenarios
- JavaScript and TypeScript test examples
- Page Object Model and page-object-manager patterns
- Custom Playwright fixtures
- Cucumber/Gherkin BDD testing
- Screenshot and visual snapshot testing
- ExcelJS-driven test data and download/upload validation
- Chromium-first execution with Safari and additional browser configurations available for extension
- Parallel execution with Playwright workers
- Tag-based test selection
- Microsoft Azure Playwright cloud execution
- GitHub Actions CI/CD
- Playwright HTML and Allure reporting
- Cucumber HTML reporting
- Jenkins reference material

---

## Technology Stack

### Languages and Runtimes

| Technology | Purpose |
|---|---|
| JavaScript | Primary test implementation language |
| TypeScript | Typed Playwright examples and utilities |
| Gherkin | Cucumber/BDD feature specifications |
| JSON | Test data and configuration |
| YAML | GitHub Actions workflows |
| Node.js | Runtime and package management |
| HTML | Generated reports and sample applications |

### Frameworks and Libraries

- **Playwright Test** — browser and API test framework
- **Playwright Request API** — REST API testing
- **Cucumber.js** — behavior-driven development
- **Allure Playwright** — Allure result generation
- **ExcelJS** — reading and updating Excel files
- **Azure Identity** — Azure authentication
- **Azure Playwright** — cloud-hosted Playwright execution
- **TypeScript** — optional static typing

### Reporting

- Playwright HTML Reporter
- Playwright list reporter
- Allure Playwright reporter
- Cucumber HTML reporter
- Playwright trace files
- Failure screenshots
- Visual baseline snapshot directories
- GitHub Actions workflow artifacts

### CI/CD and Cloud

- GitHub Actions
- Azure Login GitHub Action
- Azure Playwright Service / Playwright Workspaces
- Microsoft Azure Storage role configuration
- Jenkins setup notes
- Playwright cloud Linux workers

---

## Repository Structure

```text
QAOps-Playwright/
├── .github/workflows/
│   └── playwright.yml               # GitHub Actions cloud test pipeline
├── tests/
│   ├── API/                         # JavaScript API and network tests
│   ├── API_ts/                      # TypeScript API tests
│   ├── UI/                          # JavaScript UI and E2E tests
│   ├── UI_ts/                       # TypeScript UI tests
│   ├── PageObjects/                 # JavaScript page objects
│   ├── pageObjects_ts/              # TypeScript page objects
│   ├── Utils_ts/                    # TypeScript utilities
│   ├── JSbasics/                    # JavaScript language examples
│   └── TypeScripts_basic/           # TypeScript language examples
├── Utils/
│   ├── APIUtils.js                  # Login and order API helper
│   ├── fixtures.js                  # Custom Playwright fixtures
│   ├── helper.js                    # Shared test helpers
│   ├── placeOrderTestData.json       # Order test data
│   └── fourEvent.js / SixEvent.js   # Event practice utilities
├── GherkinsFeatures/
│   ├── OrderCreation.feature        # BDD feature
│   ├── stepDefinitions/             # Cucumber step implementations
│   └── helper/                      # BDD support files
├── ExcelJSUtil/
│   ├── EndToEndExcel_testing.js     # Download/update/upload example
│   └── workingwithexcel.js          # Excel manipulation example
├── PlayWrightAutomation/
│   ├── pageobjects/                 # Nested framework example
│   ├── pageobjects_ts/              # Nested TypeScript POM
│   ├── features/                    # Additional Cucumber features
│   ├── tests/                       # Additional Playwright tests
│   └── utils/                       # Nested utilities
├── allure-results/                  # Raw Allure results
├── allure-report/                   # Generated Allure report
├── cucumber-report.html             # Generated Cucumber report
├── playwright-report/                # Generated HTML report
├── playwright.config.js             # Local Playwright configuration
├── playwright.service.config.js     # Azure Playwright configuration
├── package.json                     # Root npm scripts and dependencies
└── README.md
```

> **Repository organization note:** The repository currently contains both a root framework and a nested `PlayWrightAutomation/` project. These may eventually be merged or clearly separated in separate README sections.

---

## Framework Architecture

### Page Object Model

The JavaScript suite uses page objects for:

- Login
- Dashboard/product selection
- Shopping cart and checkout
- Payment and order submission
- Order history

Relevant classes include:

- `LoginPage`
- `DashboardPage`
- `CheckoutPlaceOrder`
- `OrderHistory`
- `POManager`

`POManager` instantiates and exposes reusable page objects, avoiding direct construction throughout higher-level tests:

```javascript
const { POManager } = require('../PageObjects/POManager');

const poManager = new POManager(page);
const loginPage = poManager.getLoginPage();
```

A matching TypeScript implementation exists under `tests/pageObjects_ts/`.

### Custom Fixtures

`Utils/fixtures.js` extends the Playwright base test with:

- `authenticatedPage`
- `createOrder`
- `testDataForOrder`

Example usage:

```javascript
const { customTest } = require("../../Utils/fixtures");

customTest("@Regression authenticated order test", async ({
    authenticatedPage,
    createOrder
}) => {
    await authenticatedPage.goto("https://rahulshettyacademy.com/client/");
    await authenticatedPage.locator("button[routerlink*='myorders']").click();
    await expect(authenticatedPage.getByText(createOrder.orderId)).toBeVisible();
});
```

### API Utilities

`Utils/APIUtils.js` centralizes:

- User login
- Bearer token retrieval
- Order creation
- API response processing

This enables API setup to occur in `beforeAll`, custom fixtures, or mixed API/UI tests.

### Test Data

The repository uses a combination of:

- JSON test data
- Inline JavaScript objects
- Cucumber scenario outlines and examples
- Excel files
- Environment variables for Azure configuration

Test credentials are currently embedded in source files and must be moved to environment variables or a secret manager.

### Test Organization

Tests are organized primarily by concern:

- `tests/UI` — browser and end-to-end tests
- `tests/API` — API and network tests
- `tests/UI_ts` — TypeScript UI tests
- `tests/API_ts` — TypeScript API tests
- `GherkinsFeatures` — business-readable scenarios
- `Utils` — fixtures and reusable helpers
- `ExcelJSUtil` — Excel validation utilities

Tests use Playwright tags in titles such as `@SmokeTest`, `@Regression`, `@Web`, and `@API`.

---

## Supported Testing Types

### UI Testing

The suite covers:

- Login
- Product selection
- Cart operations
- Checkout
- Payment entry
- Order placement
- Order-history verification
- Locators and special locators
- Hidden elements
- Popups
- Frames
- Buttons and controls
- Security-oriented browser checks
- Page navigation
- Screenshot capture
- Network idle waits

### API Testing

Examples demonstrate:

- API login
- Bearer token extraction
- Order creation
- API response assertions
- POST, GET, and DELETE operations
- Request headers and payloads
- Network response interception
- API setup for UI verification
- Mixed API/UI workflows
- Authentication through `localStorage`

### Database Testing

No direct database client or SQL test utilities are currently present. Database validation would require adding a database driver or API boundary for controlled test setup and verification.

### End-to-End Testing

The framework includes complete e-commerce flows:

1. Log in.
2. Select a product.
3. Add it to the cart.
4. Continue through checkout.
5. Enter payment details.
6. Place the order.
7. Retrieve the order ID.
8. Verify it in order history.

Both fully UI-driven and mixed API/UI approaches are demonstrated.

### Cross-Browser Testing

The root configuration is Chromium-focused:

- `browserName: "chromium"`
- `headless: true`

A nested `playwright.config1.js` and the `SafariNewConfig` npm script provide a browser/project-specific configuration example.

`--project=<project-name>` can be used when valid browser projects are defined:

```bash
npx playwright test --project=chromium
npx playwright test --project=firefox
npx playwright test --project=webkit
```

Add browser projects to `playwright.config.js` before relying on this as a standard execution mode.

### Visual Testing

The repository includes:

- Locator-level screenshots
- Page-level screenshots
- A visual snapshot directory
- A commented `toMatchSnapshot` example
- A commented `toHaveScreenshot` example

For reliable visual testing, move from manual screenshot capture to Playwright snapshot assertions with explicit baseline review and CI storage.

### Cucumber/BDD Testing

Cucumber scenarios provide business-readable acceptance tests:

- Valid order creation
- Negative login validation
- Data-driven scenario outlines
- Playwright browser hooks
- Failure screenshots
- Reusable page objects

### Additional Capabilities

- Download/upload validation with ExcelJS
- Custom browser context creation
- Network interception
- Trace capture
- Failure screenshots
- Tag-based test selection
- Data-driven testing
- Parallel workers
- Azure cloud execution
- Screenshot artifacts

---

## Setup Instructions

### Prerequisites

- Node.js LTS
- npm
- Git
- Microsoft Azure CLI for Azure/Playwright Workspaces setup
- Azure subscription and Playwright Workspace where applicable
- Jenkins only when using Jenkins execution
- Allure CLI only for local Allure report viewing/generation

### Clone and Install

```bash
git clone https://github.com/YilmaAdem/QAOps-Playwright.git
cd QAOps-Playwright
npm ci
```

Install Playwright browsers:

```bash
npx playwright install
```

For CI or minimal Linux environments:

```bash
npx playwright install --with-deps
```

### Root Project

Run commands from the repository root unless testing the nested project.

### Nested Framework

The `PlayWrightAutomation/` directory contains its own `package.json` and `node_modules` installation context:

```bash
cd PlayWrightAutomation
npm ci
npx playwright install
```

### Required Environment and Azure Configuration

The GitHub workflow expects:

| Name | Location | Purpose |
|---|---|---|
| `AZURE_CREDENTIALS` | GitHub secret | Azure login service-principal credentials |
| `PLAYWRIGHT_SERVICE_URL` | GitHub variable | Azure Playwright Workspace URL |

Example GitHub configuration:

- Add `AZURE_CREDENTIALS` under **Settings → Secrets and variables → Actions → Secrets**
- Add `PLAYWRIGHT_SERVICE_URL` under **Settings → Secrets and variables → Actions → Variables**

Azure CLI examples found in the repository:

```bash
az login
```

```bash
az storage account show \
  --name "pwstrgrrd4320" \
  --resource-group "rrd" \
  --query id -o tsv
```

```bash
az role assignment create \
  --assignee "<client-or-object-id>" \
  --role "Storage Blob Data Contributor" \
  --scope "$(az storage account show \
    --name pwstrgrrd9171 \
    --resource-group rrd \
    --query id -o tsv)"
```

### Recommended Environment Variables

Credentials and URLs should be removed from test code and supplied through environment variables:

```bash
export TEST_BASE_URL="https://rahulshettyacademy.com/client/"
export TEST_USERNAME="<username>"
export TEST_PASSWORD="<password>"
export API_BASE_URL="https://rahulshettyacademy.com"
export PLAYWRIGHT_SERVICE_URL="<workspace-url>"
```

On Windows PowerShell:

```powershell
$env:TEST_USERNAME="<username>"
$env:TEST_PASSWORD="<password>"
$env:PLAYWRIGHT_SERVICE_URL="<workspace-url>"
```

---

## Test Execution

### Run the Full Suite

```bash
npx playwright test
```

### Run a Specific Test File

```bash
npx playwright test tests/UI/AddItem_placeOrder.spec.js
npx playwright test tests/API/webAPI-placeOrder_view.spec.js
npx playwright test tests/UI/Visual_ScrnshotTesting.spec.js
```

### Run by Browser

```bash
npx playwright test --browser=chromium
npx playwright test --browser=firefox
npx playwright test --browser=webkit
```

### Run by Test Name

```bash
npx playwright test --grep "Add to cart"
npx playwright test --grep "Place Order"
npx playwright test --grep-invert "visual"
```

### Run by Tag

```bash
npx playwright test --grep @SmokeTest
npx playwright test --grep @Regression
npx playwright test --grep @Web
npx playwright test --grep @API
npx playwright test --grep "@SmokeTest|@API"
```

### NPM Scripts

```bash
npm run regression
npm run WebTests
npm run SmokaTests
npm run APITest
npm run cucumberRegression
```

The nested project also provides:

```bash
cd PlayWrightAutomation
npm run regression
npm run webTests
npm run APITests
npm run SafariNewConfig
```

### Parallel Execution

```bash
npx playwright test --workers=4
npx playwright test --workers=50%
npx playwright test --workers=1
npx playwright test --config=playwright.service.config.js --workers=4
```

The Playwright configuration currently sets retries to `0`. Add retry policies cautiously:

```javascript
retries: process.env.CI ? 2 : 0,
workers: process.env.CI ? 4 : undefined
```

### Cucumber Execution

```bash
npx cucumber-js GherkinsFeatures/OrderCreation.feature
npx cucumber-js GherkinsFeatures/OrderCreation.feature --tags "@Regression"
npx cucumber-js GherkinsFeatures/OrderCreation.feature --tags "@Validation"
npx cucumber-js GherkinsFeatures/OrderCreation.feature --retry 1 --exit
```

The package script generates a Cucumber HTML report:

```bash
npm run cucumberRegression
```

---

## Reporting

### Playwright HTML Report

The root configuration generates:

```text
playwright-report/
```

Open the report:

```bash
npx playwright show-report
npx playwright show-report playwright-report
```

HTML reporting is currently open as `never`, making it suitable for CI.

### Allure Report

Raw Allure results:

```text
allure-results/
```

Generated report:

```text
allure-report/
```

Generate and open Allure reports:

```bash
npx allure generate allure-results --clean -o allure-report
npx allure open allure-report
```

Install Allure CLI if it is not available:

```bash
npm install --global allure-commandline
```

### Cucumber Report

Generated location:

```text
cucumber-report.html
```

Open it directly in a browser or publish it through CI.

### Traces and Screenshots

The root configuration enables:

- Trace collection
- Screenshots only on failure
- Cucumber failure screenshots

Generated Playwright data is normally found under:

```text
test-results/
playwright-report/
```

Failure and trace paths can also be uploaded as GitHub Actions artifacts.

### Azure Playwright Workspaces

The service configuration enables the Azure Playwright reporter:

```javascript
reporter: [
    ["html", { open: "never" }],
    ["@azure/playwright/reporter"]
]
```

Review execution and cloud reports in the configured Microsoft Azure Playwright Workspace.

---

## CI/CD Integration

### GitHub Actions

The main workflow:

```text
.github/workflows/playwright.yml
```

It triggers on pushes and pull requests to `main` or `master` and:

1. Checks out source.
2. Sets up Node.js LTS.
3. Runs `npm ci`.
4. Logs in to Azure.
5. Verifies `PLAYWRIGHT_SERVICE_URL`.
6. Runs Playwright using `playwright.service.config.js`.
4. Executes tests with four workers.
5. Uploads `playwright-report/` as an artifact.

### Azure Authentication

The pipeline requires:

- `AZURE_CREDENTIALS`
- `PLAYWRIGHT_SERVICE_URL`

The Azure login step uses repository secrets while the workspace URL is a repository variable.

### Jenkins

The repository contains a `Jenkins login.txt` file and screenshots from Jenkins usage. A committed `Jenkinsfile` was not identified. To integrate Jenkins:

1. Install Node.js on the Jenkins agent.
2. Install Playwright dependencies and browsers.
3. Configure Azure credentials if using Azure execution.
4. Run `npm ci`.
5. Run Playwright tests.
6. Archive HTML, Allure, traces, and screenshots.
7. Publish Cucumber or Allure reports through Jenkins plugins.

Example Jenkins stage:

```groovy
stage('Playwright Tests') {
    sh 'npm ci'
    sh 'npx playwright install --with-deps'
    sh 'npx playwright test --workers=4'
}

post {
    always {
        archiveArtifacts artifacts: 'playwright-report/**',
                         allowEmptyArchive: true
        archiveArtifacts artifacts: 'test-results/**',
                         allowEmptyArchive: true
    }
}
```

### Cloud Execution

Azure Playwright execution is configured through:

- `playwright.service.config.js`
- `@azure/playwright`
- `@azure/identity`
- `DefaultAzureCredential`
- `PLAYWRIGHT_SERVICE_URL`

The default service OS in the configuration is Linux.

---

## Utilities and Reusable Components

### API Utility

`Utils/APIUtils.js` contains reusable methods for:

- `getToken()`
- `createOrder()`

### Custom Fixtures

`Utils/fixtures.js` provides:

- Pre-authenticated page fixture
- API-created order fixture
- Static test-data fixture

### Page Object Manager

`tests/PageObjects/POManager.js` centralizes page-object construction and exposes page objects by role.

### Data-Driven Utilities

The repository includes:

- JSON test data
- Cucumber scenario outlines
- ExcelJS reading and writing utilities
- Programmatic table scanning
- Inline payload objects

### Excel Utilities

`ExcelJSUtil/` demonstrates:

- Downloading an Excel file
- Finding a named cell
- Updating a neighboring cell
- Re-uploading the modified file
- Validating the result in the browser

---

## Best Practices and Contribution Guidelines

### Coding Conventions

- Use descriptive `.spec.js` or `.spec.ts` filenames.
- Separate UI, API, POM, and utility concerns.
- Prefer role-based locators and stable application attributes.
- Keep assertions inside test or step-definition code.
- Keep login and order setup outside tests whenever possible.
- Prefer fixtures or page-object managers for setup.
- Use JSON or environment variables for test data.
- Avoid hard-coded credentials.
- Keep Playwright waits explicit and avoid arbitrary sleeps.
- Use `expect` for assertions rather than raw conditional checks.
- Clean up browser contexts and API contexts.
- Capture artifacts for failures.

### Recommended Locator Priority

1. `getByRole`
2. `getByLabel`
3. `getByText`
4. Semantic CSS or data attributes
5. Stable application-specific CSS attributes
6. XPath only where no stable alternative exists

### Adding a New UI Test

1. Add or update the relevant page object.
2. Add test data to JSON or environment configuration.
3. Create `tests/UI/<FeatureName>.spec.js`.
4. Add a meaningful test title and category tag.
5. Use custom fixtures if setup is shared.
6. Run the test locally.
7. Run it again in parallel.
8. Add/update visual snapshots only when required.

Example:

```javascript
const { test, expect } = require('@playwright/test');

test('@SmokeTest displays the dashboard', async ({ page }) => {
    await page.goto(process.env.TEST_BASE_URL);
    await expect(page).toHaveTitle(/Ecommerce/);
});
```

### Adding a New API Test

```javascript
const { test, expect, request } = require('@playwright/test');

test('@API creates a resource', async () => {
    const context = await request.newContext({
        baseURL: process.env.API_BASE_URL
    });

    const response = await context.post('/api/resource', {
        data: {
            name: 'QA automation'
        }
    });

    expect(response.ok()).toBeTruthy();
});
```

### Adding a Cucumber Scenario

1. Add the scenario to `GherkinsFeatures/OrderCreation.feature`.
2. Add matching step definitions.
3. Reuse existing page objects.
4. Add the appropriate `@Regression` or `@Validation` tag.
5. Run Cucumber with `--tags`.

---

## Sample Commands

```bash
# Install
npm ci
npx playwright install --with-deps

# Run everything
npx playwright test

# Run smoke tests
npm run SmokaTests
npx playwright test --grep @SmokeTest

# Run web tests
npm run WebTests
npx playwright test --grep @Web

# Run API tests
npm run APITest
npx playwright test tests/API

# Run in parallel
npx playwright test --workers=4

# Run with cloud configuration
npx playwright test --config=playwright.service.config.js --workers=4

# Open Playwright report
npx playwright show-report

# Generate Allure report
npx allure generate allure-results --clean -o allure-report
npx allure open allure-report

# Run Cucumber
npm run cucumberRegression
npx cucumber-js GherkinsFeatures/OrderCreation.feature --tags "@Regression"
```

---

## Missing Documentation and Recommended Improvements

The following additions would make the framework easier to adopt:

1. **Central environment example**
   - Add `.env.example`.
   - Document required variables and defaults.
   - Add environment loading such as `dotenv`.

2. **Remove embedded credentials**
   - Replace login values in test files, fixtures, payloads, and features.
   - Remove credentials from source and Git history where applicable.
   - Use GitHub/Azure secrets and CI variables.

3. **Consolidate duplicate projects**
   - Clarify whether the root suite or `PlayWrightAutomation/` is authoritative.
   - Prefer one package manifest and one Playwright configuration.

4. **Fix and standardize configuration**
   - The root `playwright.config.js` exports `config`, then calls `module.exports = defineConfig(...)` again.
   - Retain a single exported configuration.
   - Avoid duplicate nested exports.
   - Fix or remove the unused `trace` import.
   - Correct the Cucumber npm script if the feature or tags change.

5. **Add browser projects**
   - Define Chromium, Firefox, and WebKit projects explicitly.
   - Separate desktop and mobile configurations.

6. **Add explicit base URL support**

   ```javascript
   use: {
       baseURL: process.env.TEST_BASE_URL,
   }
   ```

7. **Add database testing**
   - Document whether database validation is required.
   - Add a supported database client and isolated test data lifecycle.

8. **Document test isolation and cleanup**
   - Account creation
   - Order cleanup
   - API state cleanup
   - Browser storage cleanup

9. **Add CI artifact retention**
   - Allure reports
   - Cucumber report
   - Trace files
   - Videos
   - Screenshots
   - JUnit XML for enterprise CI tools

10. **Add `Jenkinsfile`**
    - Replace loose Jenkins instructions with an executable pipeline.
    - Include Playwright browser installation and report publishing.

11. **Add linting and formatting**
    - ESLint
    - Prettier
    - TypeScript checking
    - Pre-commit validation

12. **Add project conventions**
    - Naming patterns
    - Branch and pull-request workflow
    - Test tagging policy
    - Definition of smoke, regression, and API suites
    - Visual snapshot update policy
    - Data ownership and secrets policy

13. **Create release and quality gates**
    - Minimum smoke-test pass criteria
    - Retry and flakiness policy
    - Browser support matrix
    - Azure cost/scale guidance
