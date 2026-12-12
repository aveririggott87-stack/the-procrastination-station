## V10.7 — Cleaning workflow

Tasks now use ordered cleaning phases and equipment guidance. All 61 default tasks have individual instructions. Existing IDs, saved progress and custom descriptions are retained. Starting preferences can intentionally override the default order. Existing active sessions are not reordered automatically. No database change. Browser navigation testing was blocked by the environment. Advanced dependencies, dynamic machine availability, and additional game mechanics remain future improvements.

# The Procrastination Station — corrected flat upload

Extract the ZIP. Upload ALL extracted files directly to the root of your existing GitHub repository and commit, replacing matching files. No folders are required. GitHub Pages should use main / (root). After deployment, hard refresh.

Supabase URL and publishable key are already configured. If you already ran the SQL and set the authentication redirect URL, do not repeat those steps. Otherwise run setup.sql once in Supabase SQL Editor and set the Site URL and allowed redirect URL to your GitHub Pages URL. Default Supabase email delivery may restrict recipients to project team members; configure custom SMTP before inviting other users.

For local development run npm test and serve this directory over HTTP. Do not put database passwords or secret keys in this repository. Confirm stock asset web usage rights.

## Version 3 update
Upload all 16 files directly into your existing GitHub repository root, replacing matching names. No database changes are required. Existing account keys and stored state are unchanged. Personal to-dos use the existing parking list. Reset session discards only the active queue. Winter white replaces the default Christmas tan. Browser interaction testing could not run in the restricted build environment.

V4: Home discovery collection, replayable reward dialogs, queued unlock announcements, visible per-room add/edit controls. Existing storage keys and database schema are unchanged.

V5: Real-life rewards now support editing and deletion, including existing and redeemed rewards. Editing preserves redemption status; deleting does not change XP or cleaning history.


## V7
IM Fell English and Karla load through Google Fonts. Settings has separate appearance, cleaning, audio and account sections. Preview buttons use unsaved volume values; Save persists preferences. Ambient sound is synthesized winter wind or fireplace, or None. Playback requires a user click. Existing accounts and state schema are unchanged; older voice volume inherits the previous shared volume.

## V8
Completed task occurrences cannot award XP again through the checklist or session engine. Daily tasks reopen on manual new day; longer recurring tasks reopen after their interval. Previously awarded XP is intentionally retained. The seasonal video is shared across tabs except Settings. Audio still uses browser speech and generated sounds; external audio files are not included.

## V9
Home / Today shows all outstanding personal to-dos from the shared list. Completing an item there updates the same record without awarding cleaning XP. No database changes.

## V10 update
Upload all 16 files at the repository root. No Supabase schema changes. Home contains the full personal to-do list; Task Library is management only. Dashboard combines lifetime XP, weekly activity, logged time, room activity, discoveries and filterable history. Local calendar dates determine daily eligibility; the app checks for a new date while open and on startup. Daily quests refresh on the next local day (claim completed daily quests before midnight). Existing history and XP are retained. Room bars represent share of weekly logged activity, not a cleanliness score. Weekly XP shown as logged XP excludes awards that older versions did not write into history. Browser smoke test was attempted but blocked by the environment; engine tests passed.

## V10.1
Removed obsolete tasksView reference that prevented startup. Replaced background video with a 29-second 720p clip with a blended loop transition and updated poster/cache. No database or storage schema changes.

### V10.2
Cleaning history is collapsed by default on the Dashboard. Expand it to view entries and change the date filter. No data migration required.

## V10.3
Optional room/task priority on Home and Plan; Focus can reorder pending tasks and retain elapsed time. Starting preferences respect cleaning mode, scope, effort and budget. No database changes.

### V10.4
Dashboard content now lives on Home; old Dashboard and History links resolve to Home. Adventure rank titles are derived from lifetime XP (no XP changes), and next-discovery progress is derived from existing seasonal counts. Cleaning history remains collapsed by default. No database changes.

### V10.5
Replaced Christmas background video with the snowy pinecone clip, optimized to 720p with a blended loop and matching poster. Updated cache version. No changes to map artwork, cleaning behavior or database.

## V10.8 — Living village visual release
- New winter artwork and art-aligned landmarks. Window lights and lanterns increase with existing landmark counters; restored buildings have drifting chimney smoke; the market tree lights up; the secret woodland portal animates only after its existing unlock. Snow is ambient and collectible reveals include a brief particle burst. Reduced-motion preferences disable moving effects. No changes to XP thresholds, account storage or database schema.
- Wide-screen Home uses two columns for the hero/adventure summary, and Map has its own wider content limit. Existing mobile layout remains single-column where needed. Focus retains its narrow layout.
- New quest chains, additional secret locations, seasonal world unlocking and advanced adaptive cleaning are not part of this visual release.
- Engine and overlay markup tests pass. Full live-browser visual testing was blocked by the environment's browser navigation policy. Inspect the animation placement on the deployed website before further game development.

## V10.8.2
Restores all application functions accidentally removed in V10.8.1; compact map preserves the full artwork and overlay alignment.

## V10.9 — Home-first cleaning and session-based rewards
Upload all 16 files at the repository root. No Supabase changes. The two supplied WebP images are used directly; old JPG files in an existing repo can be left alone or removed after deployment.

- Home contains Quick launch for immediate sessions, Choose your approach for configurable planning and preview, and an inline Focus panel with an expandable modal. Old #plan and #focus links resolve to Home. The separate Plan and Focus tabs are removed.
- Apartment reset incorporates Deep clean and includes every enabled recurring task and unfinished one-off task in scope, regardless of weekday, recurrence, prior credit or effort. Time is a target; a confirmation explains if the full estimate exceeds it. The fresh library has 61 tasks totaling 509 estimated active minutes. By room behaves similarly within scope. Time-limited modes retain a hard time budget and show omitted task counts in previews. Unavailable starting preferences fall back to other eligible tasks. Low effort filters lighter activities; Medium prioritizes easier tasks; High uses the full eligible pool. Explicit full resets ignore effort filtering to avoid omitted tasks.
- Focus has a collapsible Christmas-styled timeline, review/reopen previous tasks, postpone current work to the end, and individually written smaller-step checklists for all 61 defaults. Custom task descriptions remain intact. Minimize Focus to keep working inline. Breaks still work. The existing laundry station remains independent; machine availability is manual, not automated.
- Session completion is transactional: work is provisional in memory, and task history, XP, quests and village counters update only after every queued task is marked complete. Cancelling, replacing, refreshing or closing an unfinished session discards it. Navigating between pages or minimizing the modal does not discard it. Existing banked history and game progress are retained. Previously credited task occurrences can be cleaned again in a reset but earn no duplicate XP, quest or village credit; repeated work is recorded with zero XP on full session completion. Laundry timer tracking is independent and does not itself award XP. Personal to-dos completed within a session are banked only at session finish; standalone to-dos remain independent.
- Settings includes a confirmed board reset (type RESET): clears lifetime and seasonal XP, landmark counters and quests, cancels active session; retains cleaning history, task library, settings, laundry records and real-life reward definitions/redemption records. The new board starts with a fresh credit boundary. No automatic reset is performed on upgrade.
- Test coverage: engine regression tests, starting-room fallback, full reset at all effort levels, session transaction, duplicate credit protection, board reset, and village markup. Actual Chromium DOM interaction tests with inline local scripts and mocked storage/config passed. Local HTTP browser navigation was blocked by environment policy, so deployed GitHub Pages, service-worker behavior, live Supabase sync, actual media playback and mobile visual rendering are not verified. Back up account data through Settings before deployment if desired.

## V10.9.1 — Task priorities and compact Focus
- Task Library includes a saved High / Normal / Low priority dropdown on every row and in the task editor. Defaults: selected household essentials are High, monthly/seasonal tasks are Low, other tasks are Normal. User choices override defaults and persist in the existing task objects. No data migration or schema change.
- Timed plans select the explicit starting preference first if eligible, then High / Normal / Low, due status, effort preference, overdue score and workflow order. Low effort continues to exclude hard/long tasks. Execution retains cleaning phase order (except an explicit starting preference); high priority is primarily a selection rule, not an instruction to mop before sweeping.
- Apartment reset and By room still include every enabled recurring task by default, even beyond the time target. Optional Fit reset to available time applies a hard estimated active-minute limit and priority-based selection to those reset modes, including recurring tasks not yet due. Completion of that shorter session banks rewards normally, but it is not a full apartment reset. Finished one-offs and disabled tasks remain excluded. Priority changes apply to new plans, not the active queue.
- Inline Focus is capped at 680px on wide screens and sits beside Quick launch / planning. On smaller screens it stacks and remains capped at 720px. Pop-up remains available and uses the existing focus layout. Existing game assets, session cancellation and transactional XP rules are unchanged.
- All existing engine tests and new priority/time-budget tests pass. Local Chromium DOM tests using simulated storage verified priority changes persist, optional timed reset starts, Focus can minimize into a narrow column, mobile width does not overflow, and previous session controls still function. Live GitHub/Supabase, external fonts and actual video playback were not verified in this environment.
- Upload all 16 files at repository root, replacing matching names. No Supabase SQL changes. Cache version updated.

## V10.9.2 — Home layout refinement
Compact full-width introduction, independent cleaning and support columns, and a standalone collapsible planning card. Focus appears only while a session is active. Desktop cards no longer reserve equal-height rows. Narrow screens stack. All existing session, reward, task priority and persistence logic is unchanged.

Task Library rows now show Edit, Disable/Enable, Delete in that order. Priority is editable only in the task editor (existing values retained). No new state fields or schema changes.
- Fixed an existing form submission defect: a hidden input named `id` shadowed the form's ID property, preventing task and reward editors from dispatching their save actions. Submit dispatch now reads the actual ID attribute.
- All engine regression tests passed. Local Chromium DOM tests verified Home with and without a session, pop-up minimize, timeline, task editing and priority persistence, action order, disable/enable, timed reset, cancellation, board reset, and mobile width. Visual screenshots inspected with the shipped poster, local fonts substituted. Live account synchronization, external fonts and video playback were not verified.
