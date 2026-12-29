# Shared Money Hub

The HTML app tracks manually entered amounts; it does not connect to banks or move money. Without sharing, data stays in the browser on that device.

## Set up sharing

Sharing requires a Firebase Realtime Database and an HTTPS website. The repository does not include a Firebase project or a deployed website.

1. Create a Firebase project and a **Realtime Database** in the [Firebase console](https://console.firebase.google.com/). Copy its database URL, such as `https://YOUR-PROJECT-default-rtdb.REGION.firebasedatabase.app`.
2. In the database's **Rules** tab, replace the rules with the contents of `database.rules.json` and publish them. These rules deny listing hubs, but allow anyone who knows a hub's random link to read, change, or delete its data.
3. In `Shared Money Hub — Chime, Venmo, OnePay & Bank (1).html`, set `FIREBASE_DATABASE_URL` to the database URL. Do not put an administrator credential or service account key in the app.
4. Publish the HTML file and `shared-sync.js` together on the same HTTPS website. Everyone must use that deployed website, not a local file or an older APK. HTTPS is required to generate secure share links.
5. Open the website, enter any initial balances, choose **Share**, and create a link. Send it privately to each person. Opening the link loads the same shared hub; each person can view and edit it. Changes are checked roughly every five seconds.

The first share copies the current browser data to the database. Opening a shared link does not replace the device's separate local data. Keep a backup using **Data → Export Backup**.

## Privacy and reliability

- **Anyone with the full link can read and modify everything in that hub**, including names, balances, and notes. There are no individual logins, view-only permissions, or per-person audit identities. Do not share the link publicly or enter bank credentials. The app loads third-party scripts, and Firebase hosts the shared data.
- The link is a bearer secret; the database owner can also see the data and hub identifiers. The rules permit anonymous creation of random hubs, so monitor Firebase usage and billing. For stronger access control or abuse prevention, use authenticated accounts and server-side authorization instead.
- There is no automatic link revocation. To remove access, export a backup, delete the old hub in the Firebase console, and create a new shared hub and link. Deleting a hub is permanent unless you have a backup.
- Shared edits require an internet connection. If two people edit at once, a conflicting edit is rejected rather than overwriting the other person's change; review the refreshed data and enter the change again. If a save cannot be confirmed, check the shared data before retrying.

## Build the local-only Android APK

The **Build Android APK** GitHub Actions workflow runs on pushes, pull requests, or manually from the Actions tab. Open a successful run and download the `SharedMoneyHub-debug-apk` artifact; unzip it and install `app-debug.apk` on your Android device. It is a debug build and may require permission to install apps from the download source.

The APK bundles the HTML app and stores its balances on that device only. It needs internet access to load its interface libraries. Sharing is not available in the APK: use the configured HTTPS website on Android for shared hubs. The included `SharedMoneyHub-debug-apk.zip` is an older prebuilt APK, not the output of this workflow.
