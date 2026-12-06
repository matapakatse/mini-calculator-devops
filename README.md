# Two-Step Calculator

A deliberately small website that adds or multiplies two numbers. The application is simple; the project demonstrates the full software delivery path: source control, automated testing, containerization, and deployment.

## Live application

The production calculator is available at [mini-calculator-devops.vercel.app](https://mini-calculator-devops.vercel.app/).

## What each part means

- **GitHub** stores the source code and its history online.
- **Docker** packages the website with Nginx so it runs the same way on any computer with Docker.
- **CI (continuous integration)** automatically tests the calculator and builds the Docker image after every push or pull request.
- **CD (continuous deployment)** is provided by Vercel: after the GitHub repository is connected, every push to `main` is deployed automatically.
- **Vercel** hosts the public website. Its Hobby plan is suitable for a small personal/student demo, subject to Vercel's current plan limits.

## Run and test locally

Open `index.html` directly in a browser, or start a small local server:

```bash
npm start
```

Run the automated tests:

```bash
npm test
```

## Run with Docker

Build the image:

```bash
docker build -t two-step-calculator .
```

Run the container:

```bash
docker run --rm -p 8080:80 two-step-calculator
```

Then visit <http://localhost:8080>.

## Push to GitHub

1. Create an empty repository on GitHub named `two-step-calculator` (do not add another README).
2. In this project folder, run:

```bash
git init
git add .
git commit -m "Build two-step calculator with CI and Docker"
git branch -M main
git remote add origin https://github.com/YOUR-USERNAME/two-step-calculator.git
git push -u origin main
```

3. Open the repository's **Actions** tab. A green check means the tests passed and Docker built successfully.

## Deploy to Vercel for free

1. Sign in at [vercel.com](https://vercel.com) with GitHub.
2. Select **Add New → Project**, then import `two-step-calculator`.
3. Leave the framework preset as **Other** and the build/output fields empty.
4. Select **Deploy**.
5. Copy the generated `*.vercel.app` link. Future pushes to `main` redeploy automatically.

No payment is required for a small personal/student project that stays within the current Hobby plan limits.

## 90-second presentation script

> I built a two-operation calculator using HTML, CSS, and JavaScript. It can add or multiply two numbers. I kept the application small so I could focus on the delivery process.
>
> The source code is stored on GitHub, which gives me version history and a place to collaborate. The project also has automated tests for the calculator logic.
>
> This GitHub Actions file is the CI part. Whenever I push code, GitHub creates a fresh environment, runs the tests, and confirms that the Docker image builds. If any step fails, I see a red cross instead of deploying broken code unnoticed.
>
> The Dockerfile packages the same website inside an Nginx web server. That makes the runtime repeatable: anyone with Docker can build and run the same container.
>
> Finally, Vercel hosts the public site. Connecting Vercel to GitHub provides continuous deployment: every successful change pushed to the main branch is published automatically. So the project is small, but it demonstrates the same workflow used by larger applications.

## Suggested live demo

1. Open the Vercel URL and calculate `8 + 4`, then `8 × 4`.
2. Show the files in the GitHub repository.
3. Open **Actions** and show the latest green CI run.
4. Open `Dockerfile` and explain that Nginx serves the three website files.
5. Open the Vercel dashboard and show the deployment linked to the latest commit.
