# Sesi9 - Selenium WebDriver Test Automation

Automated UI test suite built with [Selenium WebDriver](https://www.selenium.dev/) and [Mocha](https://mochajs.org/), targeting Chrome.

## Test Scenarios

- **test/cura.js** - Logs into the [Katalon CURA demo app](https://katalon-demo-cura.herokuapp.com/) and verifies the "Make Appointment" button is displayed.

## Prerequisites

- [Node.js](https://nodejs.org/) (LTS recommended)
- Google Chrome installed (ChromeDriver is managed automatically by Selenium Manager)

## Installation

```bash
npm install
```

## Running Tests

```bash
npm run test
```

### Generate an HTML report (mochawesome)

```bash
npm run report-mochawesome
```

Report output is written to `mochawesome-report/`.

### Generate a simple HTML report

```bash
npm run report-simple-html
```

Report output is written to `report/report.html`.

## Tech Stack

- [selenium-webdriver](https://www.npmjs.com/package/selenium-webdriver)
- [mocha](https://www.npmjs.com/package/mocha)
- [mochawesome](https://www.npmjs.com/package/mochawesome)
- [mocha-simple-html-reporter](https://www.npmjs.com/package/mocha-simple-html-reporter)
