# Threat Modeling Refactor

## Description
`threat-modeling-refactor` is a beginner-friendly Node.js CommonJS project for the jile.school Day 8 challenge, **Refactor Threat Modeling for Security**. It demonstrates how to separate authentication, token handling, threat modeling, and risk evaluation into clean modules with automated tests.

## Learning Objectives
- Understand secure registration and login flows
- Hash passwords with `bcryptjs`
- Create and verify JWTs with `jsonwebtoken`
- Build and validate a simple threat model
- Calculate risk scores and risk levels
- Practice refactoring into small focused modules
- Write automated tests with Jest

## Technologies
- Node.js
- CommonJS
- Jest
- bcryptjs
- jsonwebtoken
- In-memory storage only

## Project Structure
```text
src/
  auth.js
  users.js
  token.js
  threatModel.js
  risk.js
  solve.js

tests/
  auth.test.js
  token.test.js
  threatModel.test.js
  risk.test.js
  solve.test.js
```

## Installation
```bash
npm install
```

## How to Run Tests
```bash
npm test
```

## How to Run Demo
```bash
npm run demo
```

The demo prints a complete workflow:
- register a user
- log in
- verify the JWT
- create a threat model
- calculate the risk score and risk level

## Security Concepts Learned
- Password hashing instead of storing plain text passwords
- Authentication versus authorization
- JWT-based session verification
- Input validation for security-sensitive data
- Threat modeling basics
- Risk scoring and severity classification

## Refactoring Notes
- Authentication logic lives in `src/auth.js`
- User storage is isolated in `src/users.js`
- JWT operations are separated into `src/token.js`
- Threat model validation and creation are in `src/threatModel.js`
- Risk calculation rules are centralized in `src/risk.js`
- `src/solve.js` demonstrates the full workflow using the smaller modules

## Author
EL HOUSSINE ZAHI
