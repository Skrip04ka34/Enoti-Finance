# Home Ledger

Personal finance app for the Cost Sheet and Income vs Expense workbook. Runs in any browser, installs on Android, works offline and syncs between devices through your Google Drive.

The code in this repository holds **no financial data**. Your data lives on your devices and in a private app folder in your Google Drive.

---

## 1. Put the app on GitHub Pages (about 5 minutes)

1. Sign in at github.com and click **New repository**.
2. Name it `home-ledger`, leave it **Public** (free Pages hosting needs a public repo; it contains only code), and click **Create repository**.
3. On the new repo page click **uploading an existing file**. Drag in all six files: `index.html`, `sw.js`, `manifest.webmanifest`, `icon-192.png`, `icon-512.png`, `README.md`. Click **Commit changes**.
4. Go to **Settings → Pages**. Under *Build and deployment*, set Source to **Deploy from a branch**, Branch to **main** and folder **/ (root)**. Click **Save**.
5. Wait a minute and refresh. GitHub shows your address:
   `https://YOUR-USERNAME.github.io/home-ledger/`

## 2. Create the Google sign-in for Drive sync (about 10 minutes, once)

Use your **personal Gmail**. Company Google Workspace accounts often block unverified apps.

1. Open **console.cloud.google.com** and create a project called `Home Ledger` (project picker at the top, then **New project**).
2. Go to **APIs & Services → Library**, search **Google Drive API** and click **Enable**.
3. Go to **Google Auth Platform** (also listed as *OAuth consent screen*) and click **Get started**:
   - App name `Home Ledger`, support email = your Gmail.
   - Audience: **External**.
   - Contact email = your Gmail. Agree and **Create**.
4. Still in Google Auth Platform, open **Audience** and, under *Test users*, click **Add users** and add your Gmail. Leave the app in **Testing**; no Google review is needed.
5. Open **Clients → Create client**:
   - Application type: **Web application**, name `Home Ledger web`.
   - **Authorized JavaScript origins → Add URI**: `https://YOUR-USERNAME.github.io`
     Use only the origin: no `/home-ledger`, no trailing slash. The app's Data page shows the exact value to paste.
   - Leave redirect URIs empty and click **Create**.
6. Copy the **Client ID** (it ends in `.apps.googleusercontent.com`). It isn't a secret; it only works from your GitHub address.

The first time you connect, Google shows *“Google hasn’t verified this app”*. That's expected for your own testing app. Click **Continue**. The app asks only for its own hidden Drive folder (`drive.appdata`) and can't read your other files.

## 3. First run

**On the laptop**

1. Open `https://YOUR-USERNAME.github.io/home-ledger/`.
2. Go to **Data → Import the full workbook** and choose `Expense Tracker-2026.xlsx`. This loads all Cost Sheet and Income/Expense history.
3. In **Data → Google Drive sync**, paste the Client ID, then click **Save Client ID** and **Connect Google Drive**. Approve access. The badge at the top turns green: *Synced*.

**On the Samsung S24 Ultra**

1. Open the same address in **Chrome**.
2. Tap **⋮ → Add to Home screen → Install**.
3. Open Home Ledger from the home screen, go to **Data**, paste the Client ID and tap **Connect Google Drive**. Your data downloads from Drive.

## 4. Monthly routine

- **Income & Expense:** export the month from your expense app, then in Home Ledger tap **Import month** and pick the file. Check the preview and tap **Import month**. Totals are rounded to whole AED and fill the row dated the 1st of the next month, matching your workbook. New categories ask once which column they belong in.
- **Cost Sheet:** on **Cost Sheet**, tap **Add month**. It is pre-filled with last month's balances, so you change only what moved. Use **Count notes** for cash and **Convert** for USD/RUB/BGN. Sums like `103409.4+30808.84-321.88` work.
- **Export:** on **Data**, export *Cost Sheet Revised*, *IncomeVsExpense* or both. Each export uses the same sheet names, columns and layout as the workbook, with plain values.

## How your data is kept safe

- Every change is saved on the device immediately and works offline.
- When signed in, changes upload to Drive within a couple of seconds. The app also checks Drive each time it opens.
- Google sign-in lasts about an hour. After that the badge says **Tap to sync**; tap it to sign in silently and catch up.
- If two devices changed things before syncing, the app asks which version to keep. The other version stays available under **Data → Undo last replace**.
- **Data → Download backup** saves a full JSON copy whenever you want one.

## Updating the app

Replace `index.html` (or any file) in the GitHub repo. Devices pick up the new version the next time the app is opened online. Your data is untouched.
