# Pink Calculator

A responsive two-operation calculator used to demonstrate a complete software delivery workflow with automated testing, containerization, continuous integration, and continuous deployment.

## Production

- **Live application:** [mini-calculator-devops.vercel.app](https://mini-calculator-devops.vercel.app/)
- **Source repository:** [github.com/matapakatse/mini-calculator-devops](https://github.com/matapakatse/mini-calculator-devops)
- **CI status:** [GitHub Actions](https://github.com/matapakatse/mini-calculator-devops/actions)

## Features

- Adds or multiplies two numbers
- Supports integers, decimals, and negative values
- Validates invalid inputs and unsupported operations
- Responsive interface with accessible form controls
- Automated unit tests for the calculation logic

## Technology stack

- **HTML5** for semantic page structure
- **CSS3** for responsive styling and animation
- **JavaScript** for calculator behaviour and validation
- **Node.js** for running automated tests
- **Docker and Nginx** for containerized web serving
- **GitHub Actions** for continuous integration
- **Vercel** for production hosting and continuous deployment

## Architecture

```text
Browser
   |
   v
Nginx container
   |
   +-- index.html
   +-- styles.css
   +-- calculator.js
```

The application is a static frontend served by Nginx. Calculation logic runs in the browser and does not require a backend or database.

## CI/CD pipeline

Every push or pull request to `main` triggers the GitHub Actions workflow:

1. Check out the repository.
2. Configure Node.js.
3. Run the automated calculator tests.
4. Build the Docker image to verify the container configuration.

Vercel is connected to the GitHub repository. Changes pushed to `main` are automatically built and released to the production URL.

```text
Code change -> Git push -> GitHub Actions -> Tests -> Docker build -> Vercel deployment
```

## Docker

The production container uses the lightweight `nginx:1.27-alpine` image and copies only the files required to serve the application.

```bash
docker build -t pink-calculator .
docker run --rm -p 8080:80 pink-calculator
```

The container is then available at <http://localhost:8080>.

## Local development

```bash
npm start
```

Run the automated test suite with:

```bash
npm test
```

## Project structure

```text
.
|-- .github/workflows/ci.yml  # CI workflow
|-- Dockerfile                # Nginx container image
|-- calculator.js             # Application logic
|-- index.html                # Page structure
|-- styles.css                # Responsive visual design
|-- test.js                   # Automated tests
|-- package.json              # Project scripts and metadata
|-- vercel.json               # Vercel configuration
`-- README.md
```
