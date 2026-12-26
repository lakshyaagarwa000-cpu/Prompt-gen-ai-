# PromptPilot AI

A free, static, installable web app MVP for prompt structuring and task-category-based AI model guidance.

## What works
- Generates a structured prompt from a user's task and optional context.
- Detects or accepts a task category.
- Recommends a model *type* and suggests provider/model families to compare.
- Copy-to-clipboard.
- Responsive layout.
- PWA manifest and service worker for install/offline support.

## Important limitations
This MVP does not call an AI model. The prompt is generated with deterministic templates and model suggestions are category-based guidance, not live benchmark results. It deliberately does not claim that a particular named model is universally best. Provider models, prices, availability and capabilities change often.

A genuinely AI-powered public product needs a secure server-side API integration. Never put a secret API key in `app.js`, HTML or any public GitHub repository. A "free" deployment does not mean inference is free; providers may change free tiers and impose limits. For a zero-cost launch, keep this no-key MVP public. Add an optional user-owned API key or a metered backend later.

## Run locally
1. Extract the ZIP.
2. Open the folder in VS Code.
3. Start a local server, e.g. with the VS Code Live Server extension, or run `python -m http.server 8000` in this directory.
4. Visit `http://localhost:8000`.

Service workers and install prompts require localhost or HTTPS.

## Publish free with GitHub Pages
1. Create/sign in to GitHub.
2. Create a **public** repository named `promptpilot-ai`.
3. Upload all files and folders from this project (the files inside the `PromptPilotAI` folder, not the ZIP).
4. In repository **Settings → Pages**, choose **Deploy from a branch**.
5. Select branch `main`, folder `/ (root)`, then Save.
6. Wait for GitHub Pages to finish deploying. Your public URL will be shown in the Pages settings, normally `https://YOUR-USERNAME.github.io/promptpilot-ai/`.
7. Open that HTTPS URL on Android Chrome. Use browser menu → **Install app** or **Add to Home screen**.

## Android app note
This is a Progressive Web App (PWA), not a Play Store APK. It installs from the public HTTPS website and runs in a standalone window. Publishing to Google Play requires a separate Android wrapper, developer account, store compliance and possibly fees; that is outside the free MVP.

## Before public launch
- Test on Android and desktop.
- Check all links, copy button and offline reload.
- Add a privacy policy and contact/support details if collecting data or adding analytics/accounts.
- Do not collect sensitive information.
- Add accessibility checks and test on multiple browsers.
