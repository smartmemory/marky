# Changelog

## Unreleased

## v0.1.15

### Fixed
- Pasting text with line breaks keeps them. Before, single newlines in pasted plain text (and in preformatted text copied from web pages) turned into spaces. Pasted Markdown still becomes headings, lists and code blocks.

## v0.1.14

### Added
- Plain mode for `.txt` files (TYPES-1, text part): the raw text in a monospace box, nothing parsed, and a file you did not edit is never rewritten. Edited files keep their line endings (CRLF stays CRLF).
- Unsaved untitled documents are kept in the app data folder as you type and come back, edits intact, after quitting and relaunching (like TextMate). They are removed when you save, or close the window and choose Discard. Quit no longer asks about untitled documents.

## v0.1.13

### Added
- `.txt` files are registered with the OS (Open With / double-click), and Save As offers `.txt`. "Set as Default" now covers plain text files too. Opening via the Open dialog, the `marky` command and links already worked.

### Fixed
- Marky no longer quits when you close the last document window. Clicking the Dock icon with no windows opens a new document. Cmd+Q still quits.

### Planned
- SHARE-1 online sharing and collaborative editing: design, plan and contract in `docs/features/SHARE-1/` (PLANNED, nothing built). Relay is self-hosted; v1 states that the server operator can read shared documents. New `ROADMAP.md` lists RENDER-1 and SHARE-1.

## v0.1.12

### Fixed
- Zoom (Cmd+Plus and Cmd+Minus) now scales text, headings, code and spacing. Before, it only widened the space between lines.

## v0.1.11

### Added
- Open several Markdown files at once from the Open dialog or Finder. Each document has its own window. Opening a file again brings its window forward.
- Press Cmd+Shift+R (Ctrl+Shift+R on Windows and Linux) to revert the focused document to its saved contents. Marky asks before discarding edits.

### Fixed
- Save and Save As replace files atomically, preserving the original file if a write fails and keeping its permission bits on success.
- Saving a document that changed on disk offers Overwrite, Save As, or Cancel.

### Changed
- A file that changes on disk reloads without asking when the open document has no unsaved edits. The reload prompt appears only when there are edits to lose.

## v0.1.10

### Added
- Back/Forward document history restores files and scroll positions via the Go
  menu, Cmd/Ctrl+[ and Cmd/Ctrl+], arrow buttons, or mouse back/forward buttons.
  History covers documents reached by following links. Opening a document
  any other way (Open, Open Recent, drag-drop, launch) starts a fresh history.

### Fixed
- File links such as `other.md#section` now scroll to the matching heading after opening.

## v0.1.9

### Added
- Cmd+click (Ctrl+click on Windows/Linux) a link to follow it. An external
  `http(s)`/`mailto` link opens in your browser or mail client, a `#heading`
  link jumps to the matching heading in the current document, and a relative
  or absolute `.md`/`.markdown`/`.txt` link opens that file in Marky.

## v0.1.8

### Fixed
- Release CI builds again on all platforms. Removed the stale macOS-only
  lockfile and only pass Apple signing environment variables when secrets exist,
  restoring signed updater artifacts and `latest.json` so in-app "Check for Updates"
  works again. Tauri npm packages are pinned to the Rust crates' minor versions
  so CI no longer fails on a version-mismatch check.

## v0.1.7

### Added
- Print support (File > Print… or Cmd+P). Opens the native macOS print panel,
  which includes Save as PDF, Open in Preview, and other PDF options via the
  built-in PDF dropdown. The editor chrome (Find/Replace bar, frontmatter panel)
  is hidden during printing so only the document content renders on the page.
- Reopen the last document on launch by default. Toggle this behavior via
  Marky > Reopen Last Document on Launch. Files opened by the OS take priority.

### Changed
- `npm run release` script for manual macOS releases.

## v0.1.6

### Added
- YAML frontmatter is now preserved and editable. Files that begin with a `---`
  block show a collapsible frontmatter panel above the document, and the raw
  YAML round-trips losslessly instead of being mangled into a horizontal rule.
  File menu has an "Insert Frontmatter" action for files that have none, and
  clearing the panel removes the block on save.

### Changed
- The About dialog and the bug-report template now read the app version
  dynamically via `getVersion()` instead of a hardcoded string, so they no
  longer go stale on release.

## v0.1.5

### Added
- Find / Replace (Cmd+F to find, Cmd+Alt+F to replace). Highlights all matches
  with a match counter, Enter / Shift+Enter to step through results, a
  match-case toggle, and Replace / Replace All. Esc closes the bar.

### Fixed
- New / blank documents were not editable: the editor mounted without focus and
  the editable area collapsed to a single line, so there was no cursor and
  nowhere to click. The editor now focuses on mount (and after File → New) and
  fills the page, so a new file is immediately editable and can be saved.

### Changed
- Release workflow now supports Apple code signing + notarization when `APPLE_*`
  secrets are configured (falls back to unsigned builds otherwise).
- README documents the correct `xattr -dr com.apple.quarantine` workaround for
  unsigned macOS builds (the old "right-click → Open" advice no longer works).

## v0.1.4

### Fixed
- Window would not close (Close / Cmd+W did nothing) once a document was open. The `core:window:allow-close` / `allow-destroy` capabilities were missing, so Tauri silently denied `window.close()`.

## v0.1.3
- Zoom shortcuts (Cmd +/-)
- Auto-updater via GitHub Releases
- Inline Mermaid diagram rendering
</content>
</invoke>
