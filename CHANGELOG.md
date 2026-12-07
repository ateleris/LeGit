# Changelog

All notable changes to LeGit are documented here. The format follows
[Keep a Changelog](https://keepachangelog.com/en/1.1.0/); versions follow
semver.

**Rule: every release from v1.0.0 on must have a section here.** The release
workflow refuses to build a `>= 1.0.0` tag whose version has no
`## [X.Y.Z]` heading in this file (`verify-version` job in `release.yml`).
Sections for pre-1.0 releases are welcome but optional - that early history
lives in the git log and the GitHub release notes.

## [Unreleased]

### Fixed

- Clicking just beside an empty text field (for example above the commit
  message box) no longer shows a blinking caret in its placeholder text

## [1.7.0] - 2026-11-27

### Added

- The commit button's menu offers "Amend & Force Push" while "Amend last
  commit" is checked, so an amended commit can be pushed in one click. It
  warns before removing commits from the remote that are not in your branch,
  and pushes without force when the amended commit was never pushed
- File lists (Working Changes, changed files, Compare, Files), the File
  History list and the Work Log's day list highlight the row under the
  pointer
- Global setting "Errors and warnings": show them as a toast (as before), as
  a banner below the repo tabs or as a popup; banner and popup stay until
  dismissed, so a failed push cannot go unnoticed

### Fixed

- Settings sync keeps what a computer changed while it could not send
  (receiving only, or just updated): its settings stay in place and are
  shared once it can send; if another computer changed the same setting, a
  warning names it
- Settings sync never overwrites a theme edited on a computer that could
  not send it: the edit is kept as "<name> (local copy)"
- Settings sync never replaces a sync file it cannot read, and a missing
  or unreadable themes folder no longer deletes the themes on the other
  computers
- Settings sync: the first sync after updating LeGit no longer sends this
  computer's default values for settings it did not know before, which
  could overwrite what another computer had set
- Settings sync: pointing LeGit at a different sync repository no longer
  deletes local themes that only the previous repository contained
- Settings sync between computers on different LeGit versions: an older
  LeGit no longer overwrites what a newer one synced (the two kept
  reverting each other). While another computer runs a version with newer
  settings, the older one receives the settings it understands and sends
  none until it is updated, and says so
- Settings sync refuses a sync repository written in a newer sync format
  instead of misreading or overwriting it
- Copying or generating an SSH key never writes over an existing key file
  unasked: a public key without its private key now counts as existing, and
  a failed existence check stops the write instead of letting it through
- Settings sync: turning on "Sync git profiles" on another computer no
  longer replaces the profiles on every synced machine with that computer's
  list; its profiles are added to the shared ones instead
- Settings sync: a computer that does not sync git profiles no longer
  removes the shared profiles from the sync repository when it syncs
- Opening a file with a very large conflict block no longer freezes the
  app for seconds
- Large merges, pulls and checkouts no longer exhaust memory: the
  line-ending check reads only small files instead of every changed file,
  and refreshes no longer pile up while the working tree is being rewritten
- SVG files without a width and height (icons with only a viewBox) show in
  the diff preview again instead of collapsing to nothing, the caption no
  longer shows made-up pixel dimensions for them, and a hint says when
  `currentColor` is being shown as black

### Changed

- Settings sync: computers that share a sync repository all need this
  version; one still on an older version receives settings but sends none
  until it is updated
- Every git command runs faster on Windows (about 20 to 40 ms less per
  command): LeGit no longer starts a hidden console for each one
- File View draws SVG files as images, like the Diff panel, and falls back
  to the source when a file does not preview as an image
- Line-ending chips and the line-ending commit warning are skipped when
  more than 1000 files are changed, and Working Changes now says so
- The uncommitted-changes row, the merge banner and the Working Changes
  list appear as soon as git reports what changed; per-file line counts
  load afterwards, and above 200 changed files only on request ("Count
  lines")
- Operations that change the repository (merge, rebase, cherry-pick,
  revert, reset, checkout, stash, discard, commit, including continue, skip
  and abort) show an activity bar below the repo tabs while they run, in
  the place of the merge/rebase banner
- While such an operation runs, other changes to the same repository are
  held back: staging, committing, pulling and the context-menu entries that
  would change the repository are disabled, naming the running operation.
  Reading history and diffs, and other repositories, stay fully usable
- A running merge, rebase, cherry-pick or revert can be stopped from the
  activity bar; a warning then says what state the repository is in (still
  in progress and abortable, or stopped early with files possibly left in
  Working Changes)
- Working Changes refreshes once when a merge, pull, checkout, rebase, reset
  or stash operation started in LeGit finishes, instead of continuously
  while it runs

## [1.6.5] - 2026-11-23

### Fixed

- Work Log and File History windows show the divider lines between their
  panes again when panel gap, corner radius or border width is customised

## [1.6.4] - 2026-11-20

### Changed

- Releases are now built only after the tagged commit's CI has passed
  (v1.6.3 shipped while CI was red; its app binaries were unaffected)

## [1.6.3] - 2026-11-20

### Fixed

- SVG previews without width/height attributes now render (they collapsed to
  an invisible 0x0 image in the diff and file views)

### Added

- Work Log window: per-day overview of your commits, stashes and uncommitted
  changes across all open repos, with read-only diffs (View menu)
- Trust SSH commit signers from a commit's details (with guided
  allowed-signers setup) and manage trusted signers per file in the global
  settings
- Warning in the commit composer when a staged file exceeds a size threshold
  (default 10 MB, configurable globally and per repo; LFS-tracked files
  don't trigger it)

## [1.6.2] - 2026-11-10

### Fixed

- The diff viewer's "Discard chunk" button now asks for confirmation
  (when destructive-action confirmation is on) instead of discarding
  immediately
- The diff viewer's "Discard edits" button and the merge panel's "Take
  ours/theirs" buttons now ask for confirmation before dropping unsaved
  in-editor edits (when destructive-action confirmation is on)
- A failed WebView2 startup no longer leaves an invisible LeGit process
  that silently blocks every later launch: LeGit now relaunches itself
  once and, if the window still cannot be created, reports the error and
  exits
- SVG previews that render blank (diagrams drawn via scripts or external
  files, which image previews cannot load) now say so instead of showing
  an empty pane

### Changed

- Git profiles now live in their own portable file (`git-profiles.json`
  next to the app settings) so dotfile managers like chezmoi can sync
  them between machines; existing profiles migrate automatically
- In a repository with no commits yet, the Changed Files panel hands its
  spot to Working Changes instead of showing an unfillable "select a
  commit" hint

## [1.6.1] - 2026-10-21

### Added

- Conflicted files can be resolved in bulk: a multi-selection or folder
  with conflicts gets a "Resolve N conflicted" context-menu submenu
  (take either side or mark resolved for all of them at once); single
  conflicted files use the same "Resolve conflict" submenu

### Changed

- The conflict "Take" entries now name the actual branches (e.g.
  "Take 'main' (current)" / "Take 'feature/x' (incoming)") instead of
  ours/theirs, including during rebases where git's ours/theirs invert;
  the merge view's Current pane is also named during a rebase

## [1.6.0] - 2026-10-19

### Fixed

- A user theme could silently shadow a same-named built-in theme (the
  picker showed both, but only the user copy ever loaded, and built-in
  updates never arrived): theme names are now unique - saving refuses a
  built-in's name, importing picks a free "(custom)" name, settings sync
  skips such themes, and existing shadowing themes are renamed to
  "<name> (custom)" at startup (the active theme follows the rename)

### Added

- Repository tabs can be grouped into named, collapsible, colorable groups
  by drag and drop (groups nest, sync across machines, and follow the tab
  style)
- Individual repository tabs can be given a custom color (context menu),
  synced like group colors
- Opening a submodule places its tab right of its superproject, joining
  the superproject's group

### Changed

- The repository tab strip no longer shows a scrollbar when many repos are
  open (it detached the tabs from the strip's bottom line); the strip edge
  fades out where tabs continue offscreen, and tabs are reached by
  scrolling with the mouse wheel or via the overflow menu
- The commit composer's "Committing as" line no longer appends
  "custom (this repo)" when the identity comes from the repo's local config
- Built-in themes give inactive repository tabs a slightly offset surface
  so their contour is visible against the tab strip, repo group
  containers use opaque colors instead of translucent washes (the strip
  border no longer shows through), and the strip's bottom border matches
  the active tab color so the active tab merges into it

## [1.5.2] - 2026-10-15

### Added

- Theme Editor: "Save as…" while editing saves the changes as a new theme
  and keeps the original (Save with a changed name still renames)
- Theme Editor: quick colors - pick eight seed colors (background, text,
  accent, error/warning/success, diff added/removed) and the full
  theme is generated
  from them with readable (AA) contrast enforced automatically; the
  detailed palette/token editor moved behind an Advanced toggle and
  opens automatically for hand-tuned themes
- The repository tab strip's tabs can be restyled (Global Settings >
  Appearance > Repository tabs): the classic flush look, rounded pills, or
  browser-style tabs with outward-curving bottom corners. The style picker
  is the whole default UI; tab height, spacing, outer spacing, corner
  radius, border thickness, and the strip separator thickness (with its
  own theme token) sit behind an Advanced toggle with tuned defaults
- The commit composer shows the identity the next commit will use
  ("Committing as ...", with the matching git profile when one is active);
  clicking it opens the repo's identity settings

### Changed

- Built-in themes can now be edited directly in the Theme Editor (live
  preview like user themes); their changes can only be saved as a copy
  ("Save as..."), so the shipped themes are never overwritten

- Expert knobs in Global Settings moved behind "Advanced" toggles (General's
  panel spacing/radius/border, the Commits graph geometry); they open
  automatically when a value was customized

### Fixed

- The collapse arrow on the divider between the global and repo panels no
  longer scales with the UI font size (the divider bar itself is fixed, so
  a scaled arrow outgrew it)
- Checkboxes and radio buttons now show a visible focus ring when reached
  with the keyboard (e.g. tabbing to the amend checkbox)
- Panels that share a dock slot (Diff / Merge, Working Changes / Changed
  Files) can no longer end up open side by side: opening one from the View
  menu (or any other way) now replaces the other, and applying a layout
  saved with both keeps only one

## [1.5.1] - 2026-10-12

### Fixed

- Editing a git profile now re-applies it to the repositories that use it
  (open ones immediately, closed ones when next opened), so commits no
  longer keep using the pre-edit identity; a repository whose local config
  was hand-edited after the apply is left untouched. Profile edits arriving
  via settings sync propagate the same way

## [1.5.0] - 2026-10-09

### Added

- Git profiles can now be shared between computers through settings sync:
  an opt-in "Sync git profiles" toggle in the Settings sync section (enable
  it on each computer). Profiles reference their SSH keys by file name
  under ~/.ssh; the keys themselves never leave a machine - use "Create &
  upload key" in Connected accounts to give a profile a key on another
  computer
- Which repository uses which profile travels with profile sync (matched by
  remote URL): a clone of the same repository on another computer suggests
  the profile used elsewhere, with a one-click "Review & apply" in the
  repository's identity settings

- SSH keys inside WSL distributions are now managed by LeGit: a new
  Settings > Git (WSL) > SSH keys section lists, generates, and
  connection-tests keys in the distro's own ~/.ssh, and each running
  distribution gets its own row in the Connected accounts key matrix with
  the same one-click upload, create-and-upload, and signing setup
- SSH keys uploaded to a platform are titled with the computer's name (and
  WSL distro, where applicable), e.g. "id_ed25519_work (LeGit, SIMON-PC)",
  so the same profile's keys from different machines stay tellable apart in
  the platform's key list
- Applying a profile to a WSL repo now resolves its SSH key by file name
  into the distro's ~/.ssh (an app-machine path would be unusable there);
  if the key is missing, LeGit offers to copy the key pair into the
  distribution, and if a DIFFERENT key sits under that name, it warns and
  offers replacing it
- Profiles with SSH signing also work on WSL repos: the signing key and
  allowed-signers paths resolve into the distro the same way, and the
  profile's identity is added to the distro's allowed_signers so its
  signatures verify there

- Connect a GitHub account by signing in with the browser (OAuth device
  flow): no manually created token needed; pasting a PAT remains available
  as the fallback and for GitLab / Azure DevOps
- Each connected account (now with its platform logo) lists every git
  profile plus the default ~/.ssh keys and shows which of them are
  registered on that account, with one-click "Upload key" and
  "Create & upload key" actions per identity
- Registered SSH keys can be revoked from the account right from that list
  (with confirmation)
- One-click commit-signing setup per identity in Connected accounts: creates
  the key if needed, registers it for authentication and signing on the
  account (Verified badge on the forge), adds it to ~/.ssh/allowed_signers
  for local verification, and configures the profile (or the global git
  config) to sign commits with it; registered signing keys show their own
  badge and can be revoked. Existing GitHub connections need a one-time
  reconnect to grant the signing-key permission

- "Push up to this commit" in the commit graph's context menu pushes the
  current branch to its upstream only up to that commit, leaving the newer
  local commits unpublished (offered on commits where the push is a
  guaranteed fast-forward)
- Settings sync: designate a git repository (Settings > Application >
  Settings sync) and LeGit mirrors shareable settings and themes across
  machines - imports at startup, commits and pushes changes automatically
- Settings > Appearance now explains when animations (like the attention
  pulse) are disabled because the OS requests reduced motion, and names the
  Windows setting that controls it
- A commit rejected by a pre-commit or commit-msg hook now says so (with the
  hook's output) and offers a one-click "Commit anyway (skip hooks)" retry
- Repo Settings > Git > Git hooks shows the repository's installed hooks,
  including where `core.hooksPath` redirects them (husky and similar tools),
  can open a hook in the external editor, delete a hook from `.git/hooks`
  (with confirmation), and open the hooks folder in the file manager

### Changed

- Git identity profiles and Connected accounts moved to a new top-level
  "Identity & accounts" settings group: they apply to local and WSL repos
  alike, while the Git group keeps this machine's git configuration
  (mirrored by Git (WSL)). Uploading SSH keys to a platform lives only in
  the Connected accounts block - the "Add the key" buttons in the key tools
  are gone
- Connected accounts shows one block per platform (GitHub, GitLab, Azure
  DevOps) with the connect controls inside the block; the separate
  platform-picker form below the list is gone
- A new Settings > Git > SSH keys section lists every key pair in ~/.ssh
  (copy public key, connection test with a key picker) and generates new
  pairs of both types; it replaces the "Default SSH keys" block that sat
  inside the identity form
- Disconnecting an account keeps its entry and shows the last verified key
  state ("as of last check") until you reconnect; the separate Remove action
  forgets the account entirely - neither ever deletes keys on the platform
- The inline branch/tag creation input in the commit list pulses briefly when
  it appears, so it is easier to spot
- Buttons for destructive actions consistently use the destructive style
  ("Reset all" in Keyboard Shortcuts, "Delete" in Git hooks)

### Fixed

- Staging, unstaging, discarding, or stashing hundreds of files at once no
  longer fails with "failed to spawn git" on Windows: file lists are passed
  to git via stdin (or split into batches for commands that cannot read
  them from stdin) instead of one overlong command line

- A git launch that fails before git runs (e.g. a missing binary) now shows
  up as a failed entry in the Git Command Log and as a warning in the log
  file instead of leaving no trace

- A `gpg.ssh.program` set to an empty value in the git config (which makes
  every signed commit fail with "cannot spawn") is now flagged with a warning
  in the signing settings; a one-click fix removes the broken global entry,
  and saving signing settings cleans it up automatically

- In a repository without commits the toolbar's Branch button is disabled
  with an explanation instead of silently doing nothing, and creating a
  branch from the Branches panel explains that the first commit is needed
  instead of showing a raw git error

- Uploading an SSH key that is already on the connected account now reports
  "already added" instead of failing; upload errors show the platform's
  message as a toast instead of a raw API response in the panel

- Commits panel: the Author/Date columns no longer drift out of line with
  their headers when the vertical scrollbar is visible (the header now
  reserves the scrollbar's width)
- Discarding a file that is staged as new (the state a stash pop leaves a
  previously staged new file in) now actually removes it - it used to report
  success while changing nothing
- A stuck WSL no longer hangs the app: every step of connecting to a distro
  now has a deadline and fails with a clear error naming the step (and
  suggesting `wsl --shutdown`), startup finishes even when a remembered WSL
  repository's distro cannot be reached, and the reconnect loop keeps
  retrying instead of silently stopping on a hung first attempt
- A lost WSL connection now terminates its wsl.exe bridge process (and with
  it the agent in the distro) instead of leaving both running; on app exit
  all bridges are terminated as well
- Git helpers and editors launched inside a WSL distro no longer share the
  agent's communication pipes, which a stdin-reading git command could
  block and garble (wedging the connection)
- The inline branch/tag creation input now shrinks to fit a narrow Refs
  column instead of being clipped out of view behind the "+N" chip
- Clicking a settings category near the end of the page no longer snaps the
  highlight back to the previous category; the clicked entry stays active
  until you scroll, and at the bottom of the page the last category is the
  current one
- The tab strip's View, open-repositories, and add-repository dropdowns no
  longer run off the bottom of a short window; they scroll internally instead
- Expanding a Refs section (Branches, Worktrees, Reflog, ...) no longer
  squashes another expanded section to a zero-height body; every expanded
  section keeps a minimum visible height
- Removing a worktree that contains an initialized submodule no longer dead-ends
  in an error: LeGit now explains git's refusal and offers a force-remove, with
  a warning naming what it deletes (the submodule checkout and any uncommitted
  changes inside it)

## [1.4.0] - 2026-10-01

### Added

- File history can open in its own window (commits left, diff right) via the
  new "Open file history in a separate window" setting
- The File History panel highlights the commit whose details it opened
- File rows with a commit context (File History, its popup window, and other
  rev-scoped menus) can open that version of the file in the external editor
  (a detached temp copy)
- File context menus gained "Open in folder" for the working-tree file
- Folder rows in the Files panel can "Stop tracking & ignore" the whole
  folder (`git rm --cached -r`, files stay on disk), like file rows
- The diff viewer has an "Ignore whitespace" toolbar toggle (`git diff -w`):
  hunk and line staging/discarding act on exactly the visible changes
  (whitespace-only edits stay untouched), editing pauses while it is on, and
  a whitespace-only file says "No changes except whitespace" instead of
  "No changes"

### Changed

- The tab bar's combined editor/folder button is split: an always-present
  "Open in folder" button and an editor button shown only when an
  external editor is configured (same split in the open-repositories dropdown)
- With no external editor configured, "Open in editor" on a file now opens it
  with the OS default application instead of revealing it in the file manager
- Long branch/tag chip names truncate their leading path first, keeping the
  last segment visible (like file paths)
- Folder rows in the Files panel use the same copy/open menu block as file
  rows (copy path, open in folder), with "Ignore folder" in its own group
- PR builds identify themselves: the version hash reads `<commit>.PR<number>`
  (the PR's head commit) and never carries the `.wip` marker
- The git settings sections (identity, signing, credential helper, line
  endings) load their config in one listing per scope instead of one git
  process per key - noticeably faster on WSL repositories
- The Files panel remembers its tree/flat view and "show ignored" toggle
  across restarts
- Scrolling deeper into the commit graph (and jumping to an old ref) now
  loads only the next page instead of refetching the whole loaded history,
  so deep scrolling stays fast in large repositories; a jump now asks
  before loading past 50,000 commits
- The log file now records what WSL repositories actually do: the agent's
  diagnostics and git calls inside the distro, connection losses and
  reconnect attempts, watcher starts, and whether each repository's watch
  survived a reconnect - previously a WSL repo could stop live-updating
  without a single log line
- The log file also records repository open/close (with the full
  `wsl://` locator), error toasts the user saw, a clean-exit marker, and
  the `LEGIT_FILE_LOG` environment variable can raise the file log's
  verbosity for field debugging

### Fixed

- The Merge panel recognizes conflict markers longer than 7 characters (git writes them for renamed files, nested merges, and the conflict-marker-size attribute) instead of claiming the file has no conflict markers left.
- A stash whose base commit was reworked away (rebased or amended after stashing) shows as a detached stash node in the graph instead of drawing a dangling line to the bottom of the window.
- Switching repository tabs keeps the Working Changes / Changed Files panel in step with the repo's selected commit: a commit selection shows that commit's files again, and a working-directory selection brings Working Changes back instead of another repo's leftover view.
- Staging or discarding from the diff's "Full file" view no longer silently applies only part of the change; the merged full-file view is display-only and the actions live in the Chunks view, whose hunks match what gets applied.
- Panel toolbars wrap onto additional rows instead of hiding their controls when the panel is too narrow.
- Changing a repo setting no longer removes lane locks or the selected git profile set earlier in the session.
- Settings, themes, layouts and keybindings are saved atomically, so a crash mid-save can no longer leave a truncated file; a settings file that fails to load is kept as `*.corrupt-<time>` instead of being overwritten with defaults.
- Errors that also report a failed recovery step (e.g. "checked out in another worktree" plus a failed stash restore) keep their specific guidance instead of turning into a generic error.
- A merge rejected by a hook is reported as an error instead of as conflicts when a file name contains "conflict".
- A push declined by the server (branch policy or pre-receive hook, e.g. Azure DevOps "use a pull request") no longer shows the misleading "pull first or force-push" advice; the toast names the remote rejection and clicking it opens the Git Command Log with the server's message.
- Live updates stay off when turned off while a repository's watcher is still starting, and closed repositories no longer keep a stale watcher error.
- Credentials embedded in a remote URL are now masked in every git error message, not only in fetch/pull/push errors.
- A file name containing "conflict (" can no longer make a failed merge, rebase or cherry-pick look like a conflict.
- Ignoring a file whose name contains `*`, `?`, `[` or `\` writes an escaped `.gitignore` line instead of a glob that also ignored unrelated files.
- A branch checked out in another worktree is recognised in both git wordings when switching, not only when deleting.
- Checking out a branch from the Branches panel, or creating a branch from a stash, now offers the same clickable "open that worktree" toast as the Commits panel when the branch is checked out elsewhere.
- Pushing or deleting tags and deleting remote branches show the specific authentication / rejected-push guidance instead of raw git output.
- Tags' "pushed" indicators refresh after a background or external fetch.
- The Merge panel no longer drops an unsaved conflict resolution when it is asked to clear; it asks first, like the Diff panel.
- If git could not confirm an auto-stash before switching branches, the error now says your changes may be in the stash instead of only reporting the git failure.
- Line-ending indicators for files at a revision no longer read oversized blobs in full before skipping them.
- Repo Settings now shows the `.gitattributes` line-ending rules of WSL repositories (the file was looked up at a wrong path on Windows).
- A WSL repository whose filesystem watch could not be re-established after a reconnect now shows the live-updates-off badge on its tab instead of silently never refreshing again.
- A WSL connection that wedges without closing (a stalled VM after Windows sleep/resume, a hung wsl.exe bridge) is now detected by a liveness ping and reconnected automatically; previously every panel of that repository froze on stale data until the app was restarted.
- A stale agent left in a distro by an older build of the same version (PR/dev builds) is redeployed automatically when it refuses the handshake, instead of failing the WSL connection until the install is cleaned up by hand.
- Reordering repository tabs no longer corrupts the persisted open-repository list for WSL repositories: the bare path written there lost the `wsl://` prefix, so those repos' tab order was forgotten on restart and stale entries accumulated.
- A lost window-focus event can no longer permanently freeze live updates: interacting with the app (click, keypress, window focus) corrects the stale "unfocused" state that kept watcher refreshes and the focus catch-up from running.
- Errors about a missing git binary on a WSL host no longer repeat themselves ("git executable not found at git executable not found at git").
- The diff viewer's "Open submodule" button (shown for a submodule with uncommitted changes) now opens submodules of WSL repositories; it dropped the `wsl://` host and tried a local path, unlike the Working Changes menu and the Submodules pane.

- Theme and layout names that Windows reserves (CON, NUL, COM1, ...) or that end with a dot are rejected on save instead of producing an unusable or silently renamed file.

### Changed

- Changing a repo's git binary override no longer restarts the repo session: the new binary is swapped in live, keeping panel state and selections.
- The Settings panels were redesigned: settings are grouped into finer categories (Branches, Remotes & sync, Submodules, Working tree, Application, ...), a search field filters them, and wide panels show a category nav that follows scrolling; Repo Settings mirrors the same layout. Category headers are full-width tinted bands that stay pinned while scrolling through their group (also in the Theme Editor).

## [1.3.3] - 2026-09-23

### Added

- New global setting to show author initials in the commit graph dots;
  with Gravatar avatars also enabled, initials appear only for authors
  without a Gravatar.
- Hovering a commit's subject shows the full message (including the body)
  when the cell can't show everything; hovering a commit dot shows the
  author.

### Changed

- The merge/rebase-in-progress and warning banners now use solid accent /
  warning colours in the built-in themes, so they clearly stand out when
  something needs attention.

### Fixed

- Gravatar dots in the commit graph no longer render slightly larger than
  plain dots (the lane-coloured ring overhung the dot radius).

## [1.3.2] - 2026-09-21

### Added

- Themes can give individual panels their own surface colours (Theme Editor →
  Panel overrides): e.g. a different background just for the Commits panel.
- macOS: a native menu bar (File / Edit / View / Window). View mirrors the
  in-app View menu (panels, saved layouts, maximize toggle), File opens
  repositories, the app menu's Settings… opens the Global Settings, and the
  Edit menu makes Cmd+C/V/X work in text fields.
- Panel border thickness setting (Appearance, under Panel corner radius):
  sets the panel-group border width; any value other than 1 switches to the
  spaced-chrome per-panel borders even without a gap or radius.
- While a merge is in progress, the commit message box is prefilled with
  git's standard merge message, so committing from the box concludes the
  merge with the same message the merge bar's Continue would use.

### Changed

- "Color branch chips by graph lane" and "Color stashes by their base
  commit's lane" are now global settings (Global Settings → Commits graph)
  instead of per-theme toggles, so they survive theme switches. Themes keep
  the branch-chip shade tuning; a theme that previously enabled the toggles
  needs them re-enabled once in Global Settings.

- The Working Changes layout rows (Global Settings) and the Interactive
  Rebase plan rows are drag-only now, with a drag handle matching the Layouts
  panel; the arrow buttons (and the layout rows' numbering) are gone.
- Summoning a panel never splits the layout anymore: a panel without a
  remembered spot joins an existing group as a tab (a related panel's group,
  or the active group) instead of carving out a new slot.

### Fixed

- The Refs panel's sections no longer stay collapsed to zero height when the
  first launch is slow (all space went to the last section until a divider
  was dragged); the initial size distribution now waits for the panel's
  first real measurement instead of giving up after 5 seconds.
- Panels no longer lose what they were showing when a layout is applied or a
  panel is closed and reopened: selections (Working Changes, Log, Changed
  Files), the open diff/merge/file view, log search and filters, and the
  Compare range now survive - and each repo remembers its own across tab
  switches.
- Applying a layout keeps the slot-sharing panel you are currently using:
  with a commit selected, Changed Files stays in place of a layout's Working
  Changes (and vice versa), and an in-progress Merge stays where the layout
  has Diff.
- Saving a theme that uses the "Lighter (40%)" or "Darker (40%)" filters no
  longer fails validation.
- A theme's per-panel `panel.border` override now also colours the panel's
  outer border (the spaced-chrome group border), following the visible tab.
- With "Color stashes by their base commit's lane" on, the line connecting a
  stash to its base commit is drawn solid in the base's lane colour instead
  of fading into the stash row's lane.

## [1.3.1] - 2026-09-17

### Added

- Saved layouts are reorderable: drag the rows in the Layouts panel. The
  "Apply saved layout N" shortcuts follow that order.
- The Layouts panel and the View menu show which shortcut applies each
  saved layout.
- Panel spacing and panel corner radius settings (Appearance): put a gap
  between the panels and round their corners; 0/0 keeps the classic flush
  look. The gap shows the theme's window background.

### Fixed

- Renaming a saved layout no longer moves it in the list, so it keeps the
  shortcut that applied it.
- The window now appears as soon as the theme has painted instead of after
  a 4-second fallback delay (the startup reveal was blocked by missing
  window permissions), and if it opens behind the app you are working in,
  the taskbar button flashes instead of staying silent.
- The View menu's "Maximize panel" entry now shows the actual configured
  shortcut instead of always claiming Ctrl+Shift+M.

## [1.3.0] - 2026-09-16

### Added

- "Add folder to .gitignore" in the Working Changes tree view's folder
  context menu (shown when the folder holds only untracked files).
- "Add to .gitignore" on a nested file is now a submenu offering the file
  itself (also the click action) or any folder layer above it.
- Keyboard Shortcuts panel (View menu): rebind any command with
  press-a-key capture, conflict detection, per-command or full reset, and
  import/export. Commit, fetch, pull, push, the panel summons and
  apply-saved-layout ship unbound - bind them here.
- Default shortcuts: F5 refreshes, Ctrl+1..9 jump to a repository tab,
  Ctrl+Tab/Ctrl+Shift+Tab switch tabs in recently-used order like Firefox
  (hold Ctrl to cycle deeper).
- Keyboard staging in Working Changes: Up/Down move the selection (the
  diff follows, Shift extends), Space (rebindable) stages/unstages the
  file, selection, or highlighted folder and advances to the next file,
  Ctrl+A selects all in the focused list (#21), Del discards with
  confirmation, and Left/Right fold folders. Files in flight dim until git
  confirms the move.
- The Files panel gets the same list keyboard: Up/Down move the selection
  (the file view follows), Left/Right fold folders, and a folder under
  the cursor takes the highlight - one highlight at a time in every file
  list.
- The commit graph gets Up/Down keyboard navigation: the selection moves
  like a native list with the details panels following, and Shift+Up/Down
  grows or shrinks a multi-commit selection for the bulk actions.

### Changed

- Named layouts now capture and apply only the repository section; the
  global section (Repositories, Theme Editor, Settings) keeps its own
  arrangement. Existing layout files still work - their global part is
  ignored.
- "Add to .gitignore" no longer prefixes nested paths with `/` - a pattern
  containing a slash is root-anchored already; top-level names keep the
  prefix, where it prevents matching at any depth.

- LeGit no longer demands a locally installed git when the machine has a WSL
  distribution: the startup screen only blocks when nothing can run git. WSL
  repositories use their distribution's binary.
- File context menus now share one common section (view, history, blame,
  copy path, open in editor) with consistent wording and order across panels.
- More UI spacing (paddings, margins, gaps) now scales with the global UI
  font size.

### Fixed

- The split buttons' caret menus (commit mode, pull strategy, push
  options, stash mode) no longer render behind a neighboring panel.
- Opening, cloning or initializing a repository on a machine without git now
  explains that git is missing and how to install it, instead of showing a raw
  error.
- A WSL distribution whose git is missing or older than LeGit supports is now
  reported when connecting to it, rather than failing later without a reason.
- Repository tabs are no longer forgotten at startup when git cannot be run on
  the app machine; they are kept for the next launch, as they already were for
  an unavailable WSL distribution.
- Every dropdown menu and popover now closes with Escape and dismisses
  consistently on outside clicks.
- The uncommitted-changes row no longer draws on top of a locked branch's
  lane when HEAD is behind that branch on the same line (e.g. main locked,
  dev checked out); it now branches out of HEAD on its own lane.

## [1.2.2] - 2026-09-11

### Added

- Filter boxes for the Branches, Tags, and Stashes lists in the Refs panel
  (substring match, Esc clears).

### Changed

- The branches/tags sort order dropdown moved from Global Settings into the
  Branches and Tags sections, next to the filter box; the two sections now
  keep independent sort orders (tags inherit the branches order until
  changed).

- Long branch, tag, and stash names in the Refs panel now truncate the path
  prefix first, so the name itself stays visible (as file names already did
  in Working Changes).

## [1.2.1] - 2026-09-10

### Fixed

- Submodules opened as a repo tab no longer show their own checkout as a
  foreign worktree (bogus entry in the Worktrees section, worktree icon on
  their own branch chip in the graph).

## [1.2.0] - 2026-09-10

### Added

- Case-only renames (e.g. `test.c` -> `Test.c`), which git cannot see on
  Windows/macOS, are now detected and shown as rename rows in Working
  Changes - including renames made while LeGit was closed. The row offers
  "Stage rename" and "Discard rename" (back to the tracked spelling) plus
  the usual blame/history/editor actions. Opt out via the new "Detect
  case-only renames" setting.
- Multi-selecting unpushed commits in the graph now offers "Drop N
  commits" and "Squash N commits into one" (with an editable message,
  prefilled from the selected commits) in the context menu. Both run as an
  automatic rebase in the background; a conflict rolls the branch back
  unchanged. The entries only appear when every selected commit is on no
  remote.
- Worktree support: a new Worktrees section in the Refs panel lists all
  worktrees and can add (new or existing branch), open as a separate repo
  tab, remove (with a force offer for dirty trees), lock/unlock (with an
  optional reason), add detached at a revision, and prune. Switching
  to a branch that is checked out in another worktree now says which one,
  branch chips in the commit graph mark such branches with a worktree
  icon (tooltip names the worktree), detached worktree HEADs appear as
  their own chip in the graph (right-click opens that worktree), a dirty
  worktree shows a dot on its chip and a "dirty" badge in the Worktrees
  section, the checked-out-elsewhere refusal toast opens that worktree on
  click, and a worktree tab live-updates when refs change in the main
  checkout.
- Themes can color branch and remote chips by the graph lane their commit
  occupies, with per-part filters (foreground/border/background) applied
  to the lane color - new toggle and dropdowns under Refs in the Theme
  Editor, off by default. A companion toggle colors stash nodes by their
  BASE commit's lane instead of their own row's lane.
- SVG files now render as images in the diff viewer (old/new panes, like
  PNGs) and in the file preview, falling back to the text diff when the
  content is not actually SVG.
- A repo whose file watcher failed to start now shows a "live updates off"
  badge on its tab with the reason (previously the failure was only a log
  line and the repo silently stopped auto-refreshing).

### Changed

- On Linux/WSL the file watcher no longer registers watches inside
  gitignored directories, so repos with huge ignored trees (`node_modules`,
  `target`, package caches) start their watch in a fraction of the time and
  no longer risk the OS watch limit.

### Fixed

- Clicking a very large changed file (e.g. a multi-megabyte exported SVG)
  no longer crashes the app with an out-of-memory error: diffs above 20 MB
  now show a "too large to display" notice instead of rendering.
- Clicking a staged rename in Working Changes now shows it as a rename
  (with content hunks if the file was also edited) instead of a whole-file
  addition; the row also shows the old name.
- Unstaging a staged rename now unstages both sides; previously the old
  path's deletion silently stayed staged.

## [1.1.1] - 2026-09-08

### Added

- **Named layouts.** Save any number of panel arrangements under a name and
  switch between them from the View menu (click applies; each entry's
  submenu can override the layout with the current arrangement). The new
  Layouts panel manages them - save, apply, override, rename, delete,
  import/export as `.legit-layout.json` files - and offers "Reset to default
  layout". The whole layout set can be exported/imported as a single file
  (e.g. when setting up LeGit on a new machine); Import accepts both file
  kinds.

### Changed

- The View menu's "Save as default layout" / "Reset to default layout"
  entries were replaced by named layouts; an existing saved default is
  migrated to a layout called "My layout" automatically.

## [1.1.0] - 2026-09-03

### Added

- **Remote repositories (WSL).** LeGit on Windows can now open repositories
  that live inside a WSL distribution — use the regular "Open repository…"
  and pick the folder under Explorer's Linux node: a `\\wsl.localhost\…`
  path is recognized and opened natively inside the distro. A small
  `legit-agent` is installed into the distro automatically (and removed
  again when the app is uninstalled) and runs git, file access, and the live
  filesystem watcher natively (no more "dubious ownership" or slow
  `\\wsl.localhost\` access). The git binary used inside each distro is
  configurable (Settings → Git (WSL)). Remote repos mix with local ones in
  tabs/recents (a compact WSL indicator shows the distro
  on hover), survive `wsl --shutdown` with auto-reconnect, share the in-app
  credential/SSH prompts and keychain, and reveal/open-in-editor do the
  right host-aware thing (`code .` opens VS Code Remote). A `legit` command
  is installed in the distro so `legit .` opens the current repo in the app,
  like `code .`.
- **Git settings for WSL distributions.** Settings now has a separate
  "Git (WSL)" section that configures each WSL distribution's own Git setup —
  git binary, identity, commit signing, credential helper and line endings —
  written to that distribution's global Git config, never the Windows one.
  Pick the distribution once at the top of the section; nothing is read or
  written until you connect (a distribution that is already running loads
  straight away). The credential-helper list now shows the helpers actually
  installed inside the distribution instead of Windows'. Connected accounts
  and identity profiles stay under "Git" — they are LeGit's own and already
  apply to WSL repositories.
- Dev and PR builds show the commit they were built from next to the version
  (`1.0.3+abc1234`) in About and the log file's session banner, so artifacts
  and bug reports identify their exact build - with a `.wip` suffix when the
  build carried uncommitted changes. Releases keep the clean version.

### Changed

- Failed git-lfs downloads (e.g. objects never uploaded to the server) now
  surface an actionable message naming the affected files and the fix
  (`git lfs push` by whoever pushed them) instead of raw LFS noise - and
  any pull, branch switch, checkout, clone, or submodule update that
  "succeeds" while leaving LFS pointer stubs on disk now warns that those
  files hold no real content instead of reporting plain success.

- Deleting a branch that git refuses as "not fully merged" now explains why
  and offers a force delete in place: after a merge it names the branch that
  already contains the work, after a squash/rebase PR merge it reports the
  changes as merged despite differing commit IDs, and only genuinely
  unmerged work gets a data-loss warning.

- "Test SSH connection" now shows an unknown server's host key fingerprint
  for confirmation instead of trusting it silently, matching what a fetch or
  push over SSH already does.

### Fixed

- A submodule declared in `.gitmodules` but not yet staged (`git add` of the path still pending) now appears in the Refs panel's Submodules section instead of being hidden until the first gitlink is staged.
- Submodule rows in Working Changes now show the fork icon (staged and unstaged alike), so a to-be-added submodule no longer looks like a plain new file.
- Opening the diff of a not-yet-staged nested repository (e.g. a submodule before `git add`) no longer shows "no changes"; it shows the submodule view with the commit that staging would record.
- Closing the last tab of a WSL repository no longer shows a "Connection lost — reconnecting…" toast; "reconnecting…" now only appears while the app will actually reconnect. A distro connected only for Settings reports the loss plainly instead, and a standing "reconnecting…" toast is retired when the reconnect stops.
- The git executable path from Settings is trimmed before it is applied, so a stray trailing space no longer breaks resolution.
- Cancelling a clone on Windows sometimes failed with "The partial clone
  could not be removed … being used by another process": only git's top
  process was killed and an orphaned helper kept the pack file open. A cancel
  now terminates the whole git process tree.
- The "Cloning" tab's spinner no longer wobbles after clicking cancel (the
  row squeezed it into an ellipse).
- "New repository" and "Clone repository" now work for folders inside a WSL
  distribution. Picking a `\\wsl.localhost\…` folder (or typing a `wsl://`
  path) ran Windows git over the share, which failed with "dubious ownership"
  after `init` had already created the repository; both now run the
  distribution's own git inside WSL, and a cancelled WSL clone is cleaned up
  there too.
- A running clone is no longer lost when its dialog is dismissed. Each clone
  now gets its own "Cloning" tab in the repo tab strip while it runs: the tab
  shows the progress percentage, selecting it shows the clone's details and a
  progress bar in place of the repo panels, and its close button cancels the
  clone (after confirmation, removing the partial files). Closing the "+"
  menu or the Repositories panel mid-clone therefore keeps the clone visible
  and cancellable. The clone's outcome is reported as a toast (previously a
  clone that failed after the dialog closed failed silently), and the "+"
  menu no longer pins itself open while cloning.
- Repositories with very large working trees (e.g. a home directory opened as
  a repo) no longer hold up startup: the filesystem watcher now attaches in
  the background instead of blocking the "restoring repositories…" splash,
  and the repo refreshes once it is live. Previously six restored repos could
  take a minute to appear.
- The filesystem watcher no longer follows symlinked directories. Following
  them made it walk shared trees (package stores, caches) repeatedly, which
  could exhaust the operating system's watch limit and leave a repo with no
  live updates at all.
- Repo Settings no longer offers a per-repository Git executable override for
  repositories inside WSL. It showed the Windows git as the default and opened
  a Windows file picker for a path that has to exist inside the distribution,
  while the override was rejected anyway; it now shows the distribution's git
  and links to Settings → Git (WSL).
- Unsaved changes in one Settings form no longer suppress the
  "unsaved changes" confirmation when another form on the same panel is clean,
  so closing the tab can no longer discard edits silently.
- A WSL distribution that LeGit connected to only for Settings is no longer
  restarted every 15 seconds in the background after `wsl --shutdown`.
  Auto-reconnect now applies to distributions with open repositories; a
  Settings-only connection reports the loss and waits for Reconnect.
- The WSL indicator on a repository tab now uses the same colour as the tab's
  name, so it brightens with the text on the active tab instead of staying
  dimmed.
- A credential the server rejects no longer deletes a different stored
  credential for the same host from the OS keychain.
- An untracked nested git repository (a submodule-to-be not yet added) showed
  up in Working Changes as a nameless row under its parent folder; it now
  renders under its own name.

### Security

- A token embedded in a remote URL (`https://<token>@github.com/...`) is no
  longer written to the log file when adding or editing a remote; only the
  redacted form is logged. Existing log files may still contain one - the
  log folder is reachable from Global Settings, About.

- Imported themes are checked more strictly: a palette entry must be a single
  colour, so a theme can no longer smuggle other CSS (such as a remote
  `url(...)` that would phone home) into the UI.

- Remote names that look like command-line options are now refused, as branch
  and tag names already were.

- The app ships with a Content Security Policy, and deleting a submodule's
  retained git directory refuses to follow a symlink out of the repository.

## [1.0.3] - 2026-08-24

### Fixed

- Long filenames in the file lists (Working Changes, Changed Files) now
  truncate with an ellipsis instead of overlapping the +/- change counts.

## [1.0.2] - 2026-08-24

### Added

- Multi-commit selection in the Commits panel: Ctrl+click toggles rows,
  Shift+click selects a range. Right-clicking the selection offers bulk
  cherry-pick (oldest first), bulk revert (newest first), and, for exactly
  two commits, comparing them.
- Temporarily maximize a panel: Ctrl+Shift+M or View menu expands the active
  panel's group over the whole dock area; the same action, Esc, or navigating
  to another panel restores the previous layout. Maximization is never saved
  as the resting layout.
- Automatic update check on startup (Global Settings, on by default;
  check-only): an available update shows a toast, and clicking it opens the
  install prompt. Nothing downloads without confirmation.
- The update prompt now shows the release's changelog.
- Copy actions in the context menus: a commit's SHA and full message (and
  the SHAs of a multi-selection) in the Commits panel, and branch/tag names
  from ref chips and the Branches panel.

### Changed

- GitHub release notes now carry the version's changelog section instead of
  a generic body (assembled automatically by the release workflow).
- Error toasts now disappear on their own after 30 seconds instead of
  staying until dismissed (the details remain in the Git Command Log).

### Fixed

- Error ("fatal: ambiguous argument 'HEAD'") when initializing or opening a
  repository that has no commits yet; the commit graph now shows empty
  instead.
- The commit graph briefly showed the previously selected repository's
  commits after switching repos (or on window focus) while the new
  repository's history was still loading.

## [1.0.1] - 2026-08-21

### Changed

- Crash log stack traces now show real component/function names instead of
  minified ones.
- New default commit-graph metrics: row height and lane width 22, dot radius
  8, line width 2 (denser graph out of the box).
- The global dock now defaults to the left of the repo area instead of above
  it (existing installs keep their saved placement).

### Fixed

- Crash ("Something went wrong", React errors 300/310) when closing the last
  repository or opening one afterwards while panels are open.

## [1.0.0] - 2026-08-21

First public release. LeGit is a free, cross-platform Git GUI (Tauri 2:
Rust backend, React frontend) that wraps your installed `git` executable -
every operation is an ordinary git invocation, so behaviour and config match
the command line exactly.

Highlights of what 1.0 ships:

- **Commit graph** with lane locking, ref chips, type-to-jump, full-history
  search (message / author / SHA / rev), configurable columns, and
  content-fitted column widths.
- **Working changes & staging**: hunk- and line-level stage/unstage/discard,
  inline and split diff views (CodeMirror 6) with action parity and opt-in
  syntax highlighting, commit composer with amend and split commit-&-push.
- **Full daily-driver feature set**: branches/remotes/tags/stashes,
  interactive rebase, merge with conflict editor, cherry-pick/revert with
  mainline selection, submodules, file history, blame, compare, reflog,
  LFS detection with image previews, line-ending guardrails.
- **Panel system** (dockview): arrange, persist, and reset every panel;
  first-run layout designed for the click-through workflow.
- **Theme system**: every colour in the app resolves from a user-editable
  theme token; bundled themes meet WCAG AA contrast floors; live theme
  editor. The whole UI scales with one font-size setting.
- **Auth via git profiles**: SSH keys and credential-helper managed HTTPS,
  in-app passphrase/credential prompting; LeGit stores no secrets itself.
- **Auto-update**: in-app "Check for updates" against GitHub Releases
  (signed update artifacts).
- **Crash logging**: rotating log files with panic backtraces and frontend
  error capture ("Open log folder" in Global Settings → About).
