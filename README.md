# zk ai — PWA + TWA (Debug APK CI)

This repo is a hackathon-ready PWA (free/browser fallbacks). The included GitHub Actions workflow builds a debug Android APK using Bubblewrap and uploads it as an artifact.

Quick local
1. npm ci
2. npm run dev
3. Visit http://localhost:3000

To get the APK via GitHub Actions:
1. Push this repo to GitHub (main branch).
2. Open Actions → Build APK (debug) workflow run.
3. Download the artifact `zk-ai-apk` and extract app-debug.apk.
