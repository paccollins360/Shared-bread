# Shared Money Hub — Android APK

This repository packages `app/src/main/assets/index.html` in a lightweight Android WebView app. The included page is a starter screen; replace it with your Shared Money Hub interface to customize the app.

## Build an APK on GitHub

The **Build Android APK** workflow runs on pushes to `main`, pull requests, and manual dispatch:

1. Open the repository's **Actions** tab and select **Build Android APK**.
2. Select **Run workflow** to start a build manually, or wait for a push or pull request build.
3. Open a successful run and download the **SharedMoneyHub-debug-apk** artifact.
4. Extract `app-debug.apk`, transfer it to your Android device, and install it. Android may ask you to allow installs from that source.

## Build locally

With JDK 17, Android SDK platform 35, and Gradle 8.7 installed, run:

```sh
gradle assembleDebug
```

The APK is written to `app/build/outputs/apk/debug/app-debug.apk`.

## Customize the app

Replace `app/src/main/assets/index.html` with your HTML, CSS, and JavaScript. The WebView enables JavaScript and DOM storage for local app data, while blocking file-URL cross-origin access. Commit the change to `main` to trigger a new APK build.
