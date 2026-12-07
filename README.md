# job-feed-starter

A small Python job feed for freshers, plus a mobile-first web page that shows it.

- `jobfeed/feed.py` cleans `data/jobs.json` (325 fictional posts) into a fresher-only feed.
- `frontend/` is a one-page job browser with a city filter and a job title search.
- **Selected track: Frontend.** The Backend track (`search()` and `GET /jobs`) is not implemented.
- **Live:** https://job-feed-starter-beep.vercel.app/

## Tech stack

- **Python 3** (standard library only) and `pytest` for tests.
- **Frontend:** React, TypeScript, Vite and Tailwind CSS. Filters are local React state; there is no backend, database or state library.
- Built and tested with Node 22.22, npm 10.9 and Python 3.9.

## Repository structure

```
ISSUE.md  NOTES.md  README.md  AI_PROMPTS.md
pytest.ini                # pythonpath = . (so `pytest -q` can import jobfeed)
data/jobs.json            # 325 raw posts (unchanged)
jobfeed/feed.py           # cleaning + fresher_feed()
tests/test_feed.py        # existing tests (unchanged)
scripts/export_feed.py    # writes fresher_feed() to the frontend as JSON
frontend/                 # Vite + React + TS + Tailwind app
  src/App.tsx             # state (city, query) and layout
  src/components/         # FilterBar, JobList, JobCard, EmptyState
  src/lib/filterJobs.ts   # city + title filter
  src/data/feed.json      # generated, committed
```

## The three Python bug fixes

1. **`normalize_city`:** the alias lookup used the city as written, but the keys are lowercase, so "Bangalore" was not mapped to "Bengaluru". It now looks up `city.lower()`.
2. **`min_years`:** it took the last number, so "0-2 yrs" counted as 2 and "1-3 years" as 3. It now takes the smallest number.
3. **`dedupe`:** the duplicate key was compared as written. It now uses casefolded company and title plus the normalized city, so case and city aliases no longer create duplicates.

Function names, signatures, tests and data are unchanged. The pipeline order is unchanged: dedupe first, then the fresher filter. With the fixes, 325 posts become 231 after dedupe and 164 in the fresher feed.

## Python setup and tests

```bash
python3 -m venv .venv && source .venv/bin/activate
pip install pytest
pytest -q
```

Expected: `3 passed`. `python -m pytest -q` works too. The root `pytest.ini` (`pythonpath = .`) puts the repo root on the import path, so `jobfeed` imports correctly from either command. It needs pytest 7 or newer; both commands were verified with pytest 8.4.2.

## Generate the frontend dataset

`fresher_feed()` is the single source of truth; the frontend contains no eligibility, city or dedupe logic. From the repo root:

```bash
python3 scripts/export_feed.py
```

This writes `frontend/src/data/feed.json` in the same order as the Python feed (the same file is produced on every run). From `frontend/`, `npm run export-feed` does the same. Re-run it and commit the file after any change to the Python logic.

## Frontend

```bash
cd frontend
npm install
npm run dev       # local development server
npm run build     # type-check (tsc -b) and production build into dist/
npm run preview   # serve the production build locally
npm run lint
```

For Vercel, set the Root Directory to `frontend`. The Vite preset is detected automatically (build `npm run build`, output `dist`), and no extra configuration is needed.

## How the filters work

- **City:** a dropdown with "All cities" plus the cities found in the data. A job matches when its city equals the selected one.
- **Search:** the text is trimmed and lowercased, and a job matches when its title contains it, so "ANALYST" and "analyst" give the same results. Only the title is searched, not the company.
- **Combined:** both filters apply together (a job must match both). The list keeps the Python feed order.
- **Results:** the count updates as you type (for example "1 job in Pune matching “analyst”"). When nothing matches, an empty state offers "Clear filters"; "Reset" clears both fields at any time.

## Known limitations

- **Dedupe runs before the fresher filter (kept on purpose).** If a senior listing of a post appears first in the file, the fresher listing of the same post is dropped. This hides 12 posts today; filtering first would give 176 instead of 164. `ISSUE.md` does not ask for this change, so the original order is preserved.
- The feed is in Python's order, which is not sorted by date.
- Search matches the title only, and words separated by more than one space do not match.
- Some "Senior Software Engineer" posts appear because their experience label is "Internship" or "0-1 years" in the dataset.
- The job links point to the fictional `jobs.example.com`.
- The Backend track (`search()` and the HTTP endpoint) is not implemented. Hidden tests have not been run by me, so I make no claim about them.
