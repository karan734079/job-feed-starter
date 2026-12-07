# Notes
**What broke:** freshers went missing in `jobfeed/feed.py`: `min_years` took the last number ("0-2 yrs" counted as 2), `normalize_city` skipped the alias lookup for "Bangalore", and `dedupe` compared raw, case-sensitive values.
**What I changed:** `min_years` takes the smallest number, `normalize_city` looks up `c.lower()`, `dedupe` keys on casefolded company/title plus the normalized city. Tests, data and signatures are untouched. 325 posts -> 231 deduped -> 164 fresher.
**Frontend (`frontend/`, React + TS + Vite + Tailwind):** `python3 scripts/export_feed.py` writes `fresher_feed()` to `frontend/src/data/feed.json`; the page only filters it (city + title search), so no Python logic is copied. Deploy on Vercel: root dir `frontend`, `npm run build`.
**Known limitation (kept on purpose):** `fresher_feed` dedupes first, then filters, so a senior listing that comes first hides the fresher listing of the same post (12 today; filter-first would give 176). The feed keeps Python's order, which is not date-sorted.
**Threw away:** a JS re-implementation of the cleaning, a backend API, `search()`, and any state library.
