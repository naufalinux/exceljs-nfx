# Changelog

## 4.4.1 - 2026-12-08

### Security
- Bump `unzipper` to `^0.12.5` (GHSA-2756-j7rr-9464, zip slip). exceljs only uses `Parse`, so exposure was low.
- Remove the `uuid` dependency (GHSA-w5hq-g745-h8pq); v4 ids now come from a small `crypto.randomBytes` helper.

### Known, not fixed
- `glob` via `archiver` (GHSA-c6wh-w8c3-cv3g, moderate). Fix needs `archiver@8` (ESM-only, Node >= 18); not reachable because `archiver.glob()` is not used.

### Documentation
- `README.md` slimmed down; reference sections moved to `docs/`.

Earlier history: see [docs/release-history.md](docs/release-history.md).
