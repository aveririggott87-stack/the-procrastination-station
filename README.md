# The Procrastination Station
A static, mobile-responsive cleaning planner and seasonal game. No build step required.

## 1. Try it locally
Extract the ZIP. In the extracted folder run `python -m http.server 8000` and open `http://localhost:8000`. Alternatively upload to GitHub Pages first. Do not double-click index.html: browser module security may block scripts. With blank config, the site operates as a local-only demo. Demo data is not automatically transferred into an authenticated account.

## 2. Publish with GitHub Pages
1. Create a new GitHub repository, e.g. `the-procrastination-station`. A public repo is normally required for free GitHub Pages.
2. Upload the **contents** of this folder, including subfolders, not the ZIP or an enclosing folder. `index.html` must be at the repository root. Verify the stock media license allows public hosting before uploading the included assets. Otherwise replace `assets/winter.jpg`, `assets/christmas.mp4`, and `assets/poster.jpg` with licensed alternatives. Public repository files can be downloaded by anyone.
3. In repository Settings > Pages, select Deploy from a branch, `main`, `/ (root)`, and Save. Wait for GitHub to display the published URL. Use that actual URL in step 3. The site is not deployed by this package.

## 3. Configure separate accounts and sync
1. Create a Supabase project at https://supabase.com/dashboard. In its SQL Editor, run the contents of `supabase/setup.sql` once. This creates a per-user row with row-level security (RLS). Users cannot read/write another user's row through the API. Do not disable RLS.
2. In Authentication settings, enable email sign-in and new user signups. Use the default magic-link email template (with ConfirmationURL). In URL Configuration, set Site URL to the published GitHub Pages URL and add that exact URL (including trailing slash) to allowed redirect URLs. For local testing add `http://localhost:8000/` as well.
3. Obtain the project URL and public publishable key (or legacy anon key) from project settings / Connect. Edit `js/config.js`, e.g. `window.STATION_CONFIG={url:'https://YOURPROJECT.supabase.co',anonKey:'YOUR_PUBLIC_KEY'};`. Never put a secret key or service_role key in the repository.
4. Commit the edited configuration to GitHub. Reload the deployed site. Sign in with your email, then open the emailed link. Configure custom SMTP in Supabase before sharing broadly; built-in email delivery may be restricted and rate limited. Email addresses are not public, but the default task template is part of the source code.
5. Sign in on your phone with the same address to resume your account. Each different email gets a distinct auth UUID and separate state, sessions, task list, history, rewards and settings. To test isolation, sign in as a second authorized test email in a private browser and verify its fresh state does not include your completed tasks. The initial task template is shared; each account can customize or delete its own tasks.

## Using it
- Home: choose a mode or resume a saved session; manually start a new cleaning day.
- Plan: select time, energy, room, optional custom tasks and break timing. Preview before starting. Time budget is active cleaning time, not appliance or break time.
- Focus: start/pause, extend, complete, skip/defer or save/end. Laundry loads run independently. Keep the page open for audible alerts; mobile OS/browser background throttling may delay sounds. Timers are timestamp-based and recover after reopening.
- Tasks: edit the 61 starter tasks, frequencies, weekdays, difficulty and definitions of done; add one-off tasks. Your changes are private after account setup.
- Map: Christmas village landmark rings fill as chores are completed. Click a landmark for requirements. Completed landmarks unlock discoveries; seasonal XP is independent of lifetime XP. No decorating or token movement.
- Quests: optional generated challenges, reroll, claim XP and define real-world rewards. Quest periods are difficulty/goal categories in this version, not automatic calendar resets.
- Settings: switch between Christmas and botanical palettes, customize colors, video opacity/blur, timer chimes, speech and generated ambient wind. Export your data as JSON.

## Sync behavior and limits
Sync polls the authenticated database every five seconds and on reconnection. Same account across devices shares its entire state. Use one active cleaning device at a time to avoid conflicting writes. Revision checks prevent silent overwrites: if another device has changed the data, the remote copy wins and the unsynced local copy is preserved under the browser storage key `station:<user UUID>:conflict`. There is no automatic merge or restore UI in this version. Signing out separates the account from subsequent users, but browser-local caches persist; do not use a shared/public browser for private information. Offline shell caching is provided; authenticated cold starts may require network access and browser install support varies. No background push notifications.

## Customization
- `js/tasks.js`: starter apartment task template, modes and landmark coordinates/goals. Remove personal references before making a public repository if desired.
- `js/engine.js`: due-date rules, plan selection, XP.
- `js/app.js`: interface, synchronization, game and timer controls.
- `css/style.css`: visual design. Figtree loads from Google Fonts with system fallback.
- `assets/`: supplied stock media and generated app icon. The source MOV was converted to a muted 1280px H.264 MP4.

## Current scope / verification
This is a first functional version, not a production-hardened service. Christmas is the only illustrated map; botanical is a working color skin. Seasonal music, fireplace recordings, duplicate collectible inventory, fine-grained task-specific instructions, automatically expiring quests, and additional world maps are not included. The ambient wind is synthesized, no external music asset is bundled. Full reset uses room order with kitchen last; a limited time budget may omit rooms. Due tasks are prioritized within that order. Independent laundry tracking is available alongside ordinary task entries. Supabase authentication and live isolation must be verified after configuration; no real credentials or project were used to build this package. Run `npm test` (Node 18+) for the core logic checks; no dependencies are needed for these tests.
