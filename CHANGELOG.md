# Changelog

## 4.4.2 - 2026-12-08

### Fixed
- `WorkbookReader` (streaming) now rejects with `FILE_ENDED` on truncated XLSX input instead of hanging, and cleans up temp files.
- Require `unzipper/lib/parse` directly so `fs-extra` is no longer loaded at `require('exceljs')` time.
- Raise minimums to `tmp ^0.2.7` and `fast-csv ^4.3.6` (path traversal / DoS advisories in older ranges).
- `lib/utils/uuid.js` passes ESLint, uses `crypto.randomUUID` when available; added tests.
- Streaming reader no longer ends early on unzipper's premature `end` event (fixes lost shared strings, e.g. issue 1328) and no longer leaks temp files/fds or crashes on unhandled entry errors when input is cut mid-stream.
- Fix broken links in `docs/`.

### Changed
- `engines.node` is now `>=14.14.0` (required by `fs-extra`, a dependency of `unzipper@0.12`).

## 4.4.1 - 2026-12-08

### Security
- Bump `unzipper` to `^0.12.5` (GHSA-2756-j7rr-9464, zip slip). exceljs only uses `Parse`, so exposure was low.
- Remove the `uuid` dependency (GHSA-w5hq-g745-h8pq); v4 ids now come from a small `crypto.randomBytes` helper.

### Known, not fixed
- `glob` via `archiver` (GHSA-c6wh-w8c3-cv3g, moderate). Fix needs `archiver@8` (ESM-only, Node >= 18); not reachable because `archiver.glob()` is not used.

### Documentation
- `README.md` slimmed down; reference sections moved to `docs/`.

Earlier history: see [docs/release-history.md](docs/release-history.md).
