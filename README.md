# QUIZWERK

Kahoot-style interactive quiz platform with **Word (`.docx`) Q/A import**, **configurable per-question timer**, **immediate correct-answer reveal**, **end-of-quiz results & wrong-answers review**, and **Live Game PIN multiplayer**.

## Features

- **Import from Word (`.docx`)**: Upload any `.docx` document formatted as numbered questions with `✓` (or `✔` / `+`) marking the correct answer:
  ```text
  1. В какой период истории человечества огонь добывали путем трения?
  ✓ 1. в палеолите;
  2. в эпоху железа;
  3. в мезолите;
  4. в неолите;
  5. в эпоху бронзы.
  ```
- **Quiz Creator & Editor**: Build quizzes from scratch, import from `.docx` or pasted text, customize default or per-question durations, edit options, and export back to `.docx`.
- **Configurable Question Duration & Subset**: Choose `10s`, `15s`, `20s`, `30s`, `45s`, `60s`, or any custom duration (`5–300s`), select all questions, a number range (e.g. `1–30`), or a random sample, and shuffle options/questions.
- **Immediate Correct Answer Display**: After answering (or when time runs out), the board highlights the `✓` correct answer and shows earned speed/streak points.
- **End Results & Wrong Answered Questions**: Displays total points, accuracy, and every missed/timed-out question alongside your answer and the `✓` correct answer, plus a **Retry Mistakes** button.
- **Solo Mode + Live Game PIN Mode**: Study solo on one device or host a live room where players join from their phones/laptops over the internet using a 6-digit PIN.

## Run Locally

Requires Node.js 18+ (zero external npm packages needed):

```bash
node server.js
```

Open `http://localhost:3000`.

## Access from the Internet

### Option 1: Instant Public HTTPS Tunnel (No Account Needed)
With `node server.js` running on port `3000`, open a tunnel using OpenSSH (`localhost.run`) or Cloudflare Quick Tunnel:

```bash
ssh -R 80:localhost:3000 nokey@localhost.run
```

### Option 2: Permanent Cloud Hosting (Render / Railway / Docker)
Push this directory to a GitHub repository and deploy directly:
- **Render**: Blueprint included in `render.yaml` (`Start Command: node server.js`).
- **Docker / Railway / Fly.io**: `Dockerfile` included (`docker build -t quizwerk . && docker run -p 3000:3000 quizwerk`).
