# Notes
- **What broke:** freshers were missing from the feed, and all 3 tests in `tests/` failed.
- **Causes:** `min_years` took the last number ("0-2 yrs" counted as 2); `normalize_city` skipped the alias lookup for "Bangalore"; `dedupe` compared raw, case-sensitive values.
- **Fixed:** `min_years` takes the smallest number; `normalize_city` looks up `c.lower()`; `dedupe` keys on casefolded company/title plus the normalized city. Tests, data and signatures untouched. Frontend: `python3 scripts/export_feed.py` writes `fresher_feed()` to `frontend/src/data/feed.json`. Live: https://job-feed-starter-beep.vercel.app/
- **Deliberately excluded:** Backend track (`search()`, `GET /jobs`) because I chose Frontend; no JS copy of the cleaning logic, backend, database or state library, to keep it small and avoid drift from Python. Nothing was built and then discarded.
- **Known limitations:** `fresher_feed` still dedupes first, then filters, so a senior listing that comes first hides the fresher listing of the same post (12 today; filter-first would give 176). The feed keeps Python's order, which is not date-sorted. I have not run the hidden tests.
- **Validated:** `pytest -q` and `python -m pytest -q` both give 3 passed; feed is 325 -> 231 -> 164 posts and matches `feed.json`; tests and data are byte-identical to the starter ZIP; `tsc` and `npm run build` pass.
