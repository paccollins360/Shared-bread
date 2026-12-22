# Shared Money Hub — Android APK (GitHub Actions)

This folder is a ready-to-build Android project that wraps **Shared Money Hub** (`app/src/main/assets/index.html`) into an installable Android `.apk` using **GitHub Actions**. No Android Studio required!

## How to build your APK on GitHub

1. **Create a new repository** on [github.com](https://github.com/new) (e.g. `shared-money-hub`). Public or private both work.
2. **Unzip** this archive on your computer.
3. **Upload all files & folders inside** (including the hidden `.github` folder!) to the root of your new GitHub repo.
   - Tip: If uploading through the GitHub website, make sure `.github/workflows/build-apk.yml` is created/uploaded too — hidden folders starting with `.` are sometimes skipped by drag-and-drop.
4. Go to your repo's **Actions** tab on GitHub.
5. Wait ~1–2 minutes for **Build Android APK** to finish with a green checkmark.
6. Click the completed workflow run → scroll to **Artifacts** → download **SharedMoneyHub-debug-apk**.
7. Unzip it to get `app-debug.apk`, send it to your Android phone, tap it, and install (allow "Install unknown apps" for your browser/Files app if prompted).

## Updating the app later

Replace `app/src/main/assets/index.html` with your updated HTML file and commit/push to `main` — GitHub will automatically build a fresh APK!
