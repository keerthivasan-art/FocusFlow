# FocusFlow

[Open the live study workspace](https://keerthivasan-art.github.io/FocusFlow/) · Day 04 of 30 · Keerthivasan A

FocusFlow combines a Pomodoro timer, study planner and progress dashboard. Plan a topic, start a session and see how your study time adds up across subjects. The app runs in a browser or a Windows WebView2 window.

![FocusFlow timer, daily goals, tasks, schedule and audio controls](preview.png)

## Try a session

1. Enter a subject and add a task. Select **Start focus** or press Space with the page body focused.
2. Complete a session to record the minutes against the current subject and task. Reset and skip give no credit.
3. Open **Dashboard** for the heatmap, streaks, badges and weekly totals. Export a monthly PDF or download all completed sessions as CSV or Excel.

By default, a 25-minute session queues a five-minute break. Every fourth session queues a 15-minute break. Settings controls durations, goals, cycle length and automatic switching. Pause before leaving the computer if automatic switching is enabled.

## Plan and personalize

- **Study hub** schedules topics and counts down to exams. Use a planned topic to copy it into the timer. Mark the planned item complete separately.
- **Scenes** offers three animated landscapes with a static fallback. Settings includes dark mode, accent colors and a custom wallpaper.
- **Audio** mixes rain, ocean or forest wind with the included Stillwater instrumental. Add local tracks with the folder button. The playlist clears when you reload.

## Data and backups

Use one tab at a time. FocusFlow stores progress in local browser storage. The hosted site, downloaded HTML and Windows app have separate storage. Use **Settings → Save backup** in the old version and **Restore backup** in the new one. Restoring replaces your study data and resets the timer. Backups can contain personal tasks and wallpaper images. Keep them private.

## Development

Use Node.js 24 and npm from the repository root.

```sh
npm ci
npm run dev
```

React and Tailwind CSS provide the interface. Three.js renders the landscapes. Vite builds the app and fflate packages Excel files.

`npm run build` creates the single-file offline edition FocusFlow-Phase6.html and the GitHub Pages site in docs. Open the HTML directly in Chrome or Edge. For deployment, commit the updated docs folder and select main and /docs in Pages settings.

`npm test` rebuilds and runs the browser checks using installed Chrome. Set CHROME_PATH to a Chromium executable if necessary. TEST_URL can point to a served build. The tests use a temporary browser profile and simulated time.

## Windows x64

Run the web build first. With .NET Framework 4.8 and NSIS 3 installed, run desktop/Build-Windows.cmd to produce the per-user installer. The app needs Microsoft Edge WebView2 Runtime. The supplied Windows package is unsigned and has not been run on Windows.

| Control | Action |
| --- | --- |
| Ctrl + Alt + F | Start or pause |
| Ctrl + Alt + M | Toggle compact mode |
| Minimize | Hide to the system tray |
| Right-click tray icon | Timer controls, optional startup and exit |

Close the app before upgrading. Uninstalling leaves the profile in %LOCALAPPDATA%\\FocusFlow\\Profile. Alerts require permission and an open app. System sleep may delay them.

Third-party notices are in licenses and desktop/release.
