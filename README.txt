MY WEEK - IPAD WEB APP (PWA)
Version 1.0.0

START HERE
This package contains the application files for a personal, offline-first
planner. There is no account, server-side database, or external JavaScript.
Host the files together at a stable HTTPS address; do not just open index.html
in the iPad Files app. The web app uses a service worker to cache its own files.

FREE HOSTING OPTION: GITHUB PAGES
1. On your computer, extract this ZIP. Create a personal GitHub account if
   you do not already have one, then create a new public repository named
   my-week-planner. Use a personal account, not a work repository.
2. Open the repository, choose Add file > Upload files (or the upload link
   in an empty repository), and upload the extracted app files to the root:
   index.html, pwa.js, sw.js, manifest.webmanifest, icon-180.png,
   icon-192.png, icon-512.png, icon-maskable.png, and .nojekyll.
   README.txt is optional. If your file picker hides .nojekyll, use
   GitHub's Add file > Create new file to create .nojekyll at the root.
   Do not upload the ZIP itself or any personal planner backup.
3. Commit the files to the main branch. Go to Settings > Pages. Under
   Build and deployment, choose Deploy from a branch, main, / (root), Save.
4. Once GitHub shows the published URL, enable Enforce HTTPS if available.
   A project URL normally looks like https://YOUR-USERNAME.github.io/my-week-planner/
   Use the actual URL displayed by GitHub. The app must be served over HTTPS.
   Official instructions:
   https://docs.github.com/en/pages/getting-started-with-github-pages/configuring-a-publishing-source-for-your-github-pages-site

INSTALL ON IPAD
1. Open the published HTTPS address in Safari on the iPad, while connected.
2. Tap Share > Add to Home Screen (More may be needed). Enable Open as Web App
   if offered. Tap Add. The purple calendar icon will appear on Home Screen.
3. Open My Week from Home Screen while online. Wait for the header to say
   Offline ready and Saved on this device. This confirms the app's files
   were cached and the app is able to save data locally at that moment.
4. Personalize from Settings & backup. If using the old planner, export its
   JSON backup from the original browser and import it in the installed app.
   Use Files or AirDrop to transfer the backup privately to her iPad.
5. TEST BEFORE RELYING ON IT: add a sample task and check it off, enable
   Airplane Mode and ensure Wi-Fi is off, fully close My Week, then launch it
   from the Home Screen again. Verify the task still appears checked. Add a
   second task while offline; close/reopen again and verify it is saved.
   Turn off Airplane Mode and delete the sample tasks. If the app does not
   open offline, reconnect, launch from the Home Screen, and check the status.
   Apple instructions:
   https://support.apple.com/guide/ipad/ipad8f1f7a29/ipados

HOW TO USE
Today: today's tasks, unfinished homework from the past 30 days, and planning.
My Week: full weekly checklist with previous/next week and category filters.
Homework: school items in the chosen week. Activities: dance and track.
Progress: category completion totals, fully completed days, the chosen week
and three previous weeks, a printable parent review, and weekly reflections.
Use Add task for one-time tasks or recurring daily/weekly/selected-day tasks.
Set an end date when an activity season ends. Each occurrence has its own
checkmark. To change one date, edit it and use Skip this date, then add a new
one-time task if needed. Editing or deleting a recurring definition can
change the historical schedule. Prefer ending the routine and adding a new
one when its pattern changes, and keep periodic backups.

PRIVACY & BACKUPS
The hosted application code is public if using GitHub Pages. The planner's
name, tasks, notes, dates, checkmarks and reflections are stored locally on
her device using localStorage. They are not sent to the host. The host may
keep ordinary access logs. There is no cross-device sync or separate parent
login. The Home Screen app and Safari may have separate storage; enter actual
information only after installing the app. Clearing website data, deleting
or reinstalling the app, or storage eviction may erase data. Export a JSON
backup regularly using Settings & backup; save in Files or another trusted
location. Importing a backup replaces current data after confirmation. A
backup contains personal information and should never be uploaded publicly.

UPDATES
Keep the same HTTPS origin and app location to preserve local data. Back up
first. To modify the application, replace the relevant files on the host and
change VERSION in sw.js with each release so the service worker refreshes
its cache. In Settings & backup, check for updates and install an available
update. If necessary, close all instances of the app and reopen while online.

TESTING AND LIMITATIONS
The interface was tested at 820x1180, 1180x820 and 390x844 browser viewports.
Browser simulation verified task creation, repeating schedules, separate
weekly checkmarks, category views, progress totals, reflections and importing
a compatible backup with simulated local storage. The service worker's logic
was tested with a mock cache and offline fetch environment. The available
managed browser blocked real localhost navigation; actual installation,
Safari storage persistence, and offline reopening on a physical iPad are not
verified. Complete the Airplane Mode test above before using it for real work.
