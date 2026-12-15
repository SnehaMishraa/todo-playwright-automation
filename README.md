# TodoMVC – Playwright Test Automation

## About the Project

This project contains automated end-to-end tests for the TodoMVC React application using **Playwright and JavaScript**.

The purpose of this project is to practice UI automation, validate application functionality, and understand cross-browser testing and Continuous Integration (CI).

**Application under test:** https://todomvc.com/examples/react/dist/

## Tech Stack

- JavaScript
- Playwright
- Node.js
- Git and GitHub
- GitHub Actions (CI/CD)

## Test Scenarios

The automated test suite covers the following scenarios:

- Launch the TodoMVC application.
- Add new todo tasks.
- Mark todo tasks as completed.
- Verify completed and active tasks.
- Navigate between All, Active and Completed filters.
- Verify the remaining task count.
- Clear completed tasks.
- Validate application behaviour across multiple browsers.

## Cross-Browser Testing

Tests are configured to run on:

- Chromium
- Firefox
- WebKit

## Project Structure

```text
To-do-automation/
│
├── .github/
│   └── workflows/
│       └── playwright.yml
│
├── tests/
│   └── todo-demo1.spec.js
│
├── .gitignore
├── package.json
├── package-lock.json
├── playwright.config.js
└── README.md
```

## Installation and Setup

**1. Clone the repository**

```bash
git clone https://github.com/SnehaMishraa/todo-playwright-automation.git
```

**2. Navigate to the project folder**

```bash
cd todo-playwright-automation
```

**3. Install dependencies**

```bash
npm install
```

**4. Install Playwright browsers**

```bash
npx playwright install
```

## Running Tests

Run all tests:

```bash
npx playwright test
```

Run tests in headed mode:

```bash
npx playwright test --headed
```

Run tests in Chromium only:

```bash
npx playwright test --project=chromium
```

Open the HTML test report:

```bash
npx playwright show-report
```

## Continuous Integration – GitHub Actions

This project uses GitHub Actions to automate test execution.

The workflow is configured to trigger when:

- Code is pushed to the main branch.
- A pull request is created targeting the main branch.

The workflow automatically:

1. Checks out the repository.
2. Sets up Node.js.
3. Installs project dependencies.
4. Installs Playwright browsers.
5. Executes the automated test suite.

## Learning Outcomes

Through this project, I am gaining practical experience in:

- Writing end-to-end automation test scripts.
- Using Playwright locators and assertions.
- Performing cross-browser testing.
- Understanding test execution and reporting.
- Using Git and GitHub for version control.
- Implementing CI workflows using GitHub Actions.

## Author

**Sneha Mishra**

GitHub: https://github.com/SnehaMishraa

---

*This is a learning and portfolio project focused on QA automation and software testing.*
