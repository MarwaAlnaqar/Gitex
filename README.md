# Gitex 2026

Expo React Native app for Gitex 2026, with web support and GitHub Pages deployment.

## Run locally

```bash
npm install
npm start
```

Use the Expo CLI to open the app on Android, iOS, or web.

## GitHub Pages

Push the repository to GitHub with the default branch named `main`. The workflow in `.github/workflows/deploy-pages.yml` builds the Expo web export and deploys it to GitHub Pages.

In the repository settings, set Pages → Build and deployment → Source to **GitHub Actions**.
