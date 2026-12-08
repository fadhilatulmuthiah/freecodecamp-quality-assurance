# freeCodeCamp Quality Assurance

This repository contains my solutions, automated test suites, and practice projects completed as part of the **freeCodeCamp Quality Assurance** curriculum, focusing on unit and functional testing, backend application workflows, and database/API integration.

## Tech Stack & Tools

- **Backend & Web:** Node.js, Express, Pug
- **Database & Auth:** MongoDB, MongoDB Atlas, `express-session`, Passport (`LocalStrategy`, `passport-github`)
- **Testing & Assertions:** Mocha, Chai, Zombie.js
- **Workflow & Environment:** Git, GitHub, VS Code, `.env`

## Projects & Modules Included

1. **Quality Assurance and Testing with Chai (`boilerplate-mochachai`)**
   - Wrote unit and functional tests using Mocha and Chai.
   - Tested HTTP responses, query parameters, form submissions, and headless browser behavior with Zombie.js.

2. **Metric-Imperial Converter (`boilerplate-project-metricimpconverter`)**
   - Built unit conversion and input-validation logic between metric and imperial units.
   - Added unit and functional tests covering valid inputs, invalid numbers, invalid units, and combined invalid inputs.

3. **Issue Tracker (`boilerplate-project-issuetracker`)**
   - Implemented issue creation, filtering, updates, and deletion with MongoDB.
   - Verified CRUD endpoints and edge cases with automated functional tests.

4. **Personal Library (`boilerplate-project-library`)**
   - Built API endpoints for managing books, listing books with comment counts, adding comments, and deleting books or collections.
   - Tested API behavior and error responses with functional tests.

5. **Sudoku Solver (`boilerplate-project-sudoku-solver`)**
   - Implemented Sudoku validation and solving logic along with placement-check and solve routes.
   - Verified with **26 passing tests** covering row, column, and 3x3 region checks as well as solver cases.

6. **American British English Translator (`boilerplate-project-american-british-english-translator`)**
   - Built translation logic between American and British English for vocabulary, titles, and time formats, including highlighting translated terms.
   - Verified with **30 passing tests** covering locale handling, translation logic, and error cases.

7. **Advanced Node and Express (`boilerplate-advancednode`)**
   - Practiced server-side rendering with Pug, MongoDB integration, session management, and authentication flows with Passport (`LocalStrategy` and GitHub OAuth).

## Getting Started & Running Tests

1. Go to a project folder, for example: `cd boilerplate-project-sudoku-solver`
2. Install dependencies: `npm install`
3. Set up required environment variables in `.env` (such as `NODE_ENV=test`, `PORT`, or `MONGO_URI`)
4. Run the test suite: `npm test`

## Key Takeaways

- **Automated Testing:** Writing unit and functional tests with Mocha and Chai to verify happy paths, edge cases, and regressions.
- **Debugging & Setup:** Troubleshooting routes, assertions, npm scripts, and environment configurations (`.env`, MongoDB Atlas, OAuth) systematically.
- **Project Organization:** Maintaining clean commits and structured documentation across multiple projects.
