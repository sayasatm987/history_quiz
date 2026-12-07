# QUIZWERK

Static, offline-capable interactive quiz trainer ready for **GitHub Pages**.

## Features

- **Offline Quiz Mode**: Works completely offline after the first visit via Service Worker (`public/sw.js`) or by opening `public/index.html` directly in a browser.
- **Configurable Question Duration & Subset**: Choose `10s`, `15s`, `20s`, `30s`, `45s`, `60s`, or any custom duration (`5–300s`), select all questions, a number range (e.g. `1–30`), or a random sample, and shuffle options/questions.
- **Immediate Correct Answer Display**: After answering (or when time runs out), the board highlights the `✓` correct answer and shows earned speed/streak points.
- **End Results & Wrong Answered Questions**: Displays total points, accuracy, and every missed/timed-out question alongside your answer and the `✓` correct answer, plus a **Retry Mistakes** button.
- **Static Word (`.docx`) Exports**: Download any quiz as a formatted `.docx` file from `public/exports/`.

## Deploy to GitHub Pages (Free & Permanent)

1. Push this repository to GitHub (`main` or `master` branch).
2. In your repository on GitHub, open **Settings → Pages**.
3. Under **Build and deployment → Source**, select **GitHub Actions**.
4. The workflow in `.github/workflows/pages.yml` automatically runs `node build-static.js` and deploys `./public` to your permanent `https://<username>.github.io/<repo>/` URL.

## Rebuild & Local Preview

Requires Node.js 18+ (zero external npm packages needed):

```bash
npm run build
npm start
```

Open `http://127.0.0.1:3000`.
