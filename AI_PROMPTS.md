# AI Prompts Log

AI-assisted development log for the Beep Engineering hiring assessment (Frontend track).

- **Tool:** Cursor agent chat (Auto), working inside this repository.
- **Prompts are verbatim.** They are copied exactly as submitted, in chronological order, and have not been reworded.
- **Not prompts:** the "Additional instructions" blocks are answers to the multiple-choice forms the assistant showed between prompts. The "Architectural decisions" and "Outcome" blocks are factual summaries of what happened in each stage.
- **Missing item:** there was no separate typed prompt for stage 5. See Prompt 5.

---

## Prompt 1 — Repository Analysis and Planning

### 1.1 Prompt (verbatim)

````markdown
Act as a senior software engineer assisting me with the Beep Engineering hiring assessment.

The repository contains a Python job feed with 325 fictional job posts. I have selected the Frontend track.

**Objective**

Understand the existing implementation, identify the three failing tests, and prepare a minimal implementation plan before making any code changes.

**Requirements**

- Inspect the repository structure, ISSUE.md, README, Python source code, tests and dataset.
- Understand the existing job feed logic and data flow.
- Install pytest if necessary and execute `pytest -q`.
- Identify each failing test and explain its root cause, expected behavior and actual behavior.
- Identify relevant edge cases based on the documented requirements.
- Propose minimal fixes without changing existing tests, function names or signatures.
- Determine how the corrected fresher feed can be consumed by a frontend without unnecessary backend infrastructure.
- Plan a mobile-first frontend with a city filter and search box.

**Constraints**

- Do not modify any files during this phase.
- Preserve compatibility with hidden tests.
- Do not hardcode test-specific values.
- Avoid unnecessary dependencies and architectural complexity.
- Keep the complete assessment within the expected 60–90 minute scope.

Provide a concise audit report and implementation plan. Wait for my approval before proceeding.
````

### 1.2 Additional instructions (form answers after the audit report)

````text
Question order: Follow the expected behavior documented in ISSUE.md. If filtering before deduplication is consistent with the requirements, implement it and validate the duplicate senior/fresher listing scenario. Otherwise, preserve the existing behavior and only fix the documented bugs. Avoid unnecessary changes that could affect hidden tests.
Question host: Selected option(s) vercel
Question proceed: Selected option(s) changes
````

### 1.3 Architectural decisions

1. Found the three failing tests and their root causes, plus a fourth issue no test covers: `fresher_feed` dedupes before it filters, so a senior listing that comes first hides the fresher listing of the same post.
2. Decided to keep the dedupe-first, filter-second order, because `ISSUE.md` documents only the three bugs and does not ask for a change of order.
3. Planned to export the Python feed as JSON for a static frontend, instead of adding a backend or copying the cleaning logic into JavaScript.

### 1.4 Outcome

No repository files were modified. pytest was installed in a temporary virtualenv outside the repo. The initial run showed 3 failed.

---

## Prompt 2 — Python Bug Fixes

### 2.1 Prompt (verbatim)

````markdown
I approve preserving the existing dedupe-first, filter-second pipeline because changing its order is outside the documented requirements in ISSUE.md.

Implement only the three documented Python bug fixes:

- Correct the number extraction in `min_years`.
- Fix case-sensitive city cleaning.
- Fix case-sensitive duplicate cleaning.

Preserve existing function names, signatures and pipeline order. Do not modify the existing tests or dataset, and do not hardcode expected results.

Keep the changes minimal and focused on the root causes.

After implementation, run `pytest -q` and provide:
- Root cause of each bug.
- Before-and-after code explanation.
- Actual test results.
- Modified files.

Do not start frontend development yet. Wait for my approval.
````

### 2.2 Architectural decisions

1. `normalize_city` looks up `c.lower()` in `CITY_ALIASES`.
2. `min_years` returns the smallest number found, `min(int(n) for n in nums)`.
3. `dedupe` keys on casefolded, stripped company and title plus the normalized, casefolded city.

### 2.3 Outcome

Only `jobfeed/feed.py` changed (three lines). The tests passed (3 passed) and the real dataset gave 325 posts → 231 after dedupe → 164 in the fresher feed.

---

## Prompt 3 — Python Validation

### 3.1 Prompt (verbatim)

````markdown
Review and validate the implemented Python bug fixes before proceeding with frontend development.

- Verify that all existing tests pass.
- Confirm that existing tests and function signatures remain unchanged.
- Check relevant edge cases based on ISSUE.md and existing function documentation.
- Calculate the corrected fresher feed count using the actual dataset.
- Verify the senior/fresher duplicate scenario and explain its impact on the feed.
- Confirm that the existing dedupe-first, filter-second pipeline remains unchanged.
- Record the preserved pipeline behavior as a known limitation.

Report actual results, potential hidden-test compatibility concerns and any remaining issues.

Do not change undocumented behavior or start frontend development. Do not claim that hidden tests pass.
````

### 3.2 Architectural decisions

1. Left undocumented behaviour alone, for example `"NAVI  MUMBAI"` with a double space is not normalised.
2. Recorded the preserved pipeline order as a known limitation instead of changing it.

### 3.3 Outcome

- 12 fresher posts were found hidden behind earlier senior listings. Filtering first would give 176 posts instead of 164.
- `NOTES.md` was created to record the limitation.

---

## Prompt 4 — Frontend Architecture and Planning

### 4.1 Prompt (verbatim)

````markdown
The Python bug-fixing and validation phases are complete. All three existing tests pass, and the corrected Python pipeline returns 164 fresher job posts from the original dataset of 325 posts.

We will preserve the existing pipeline order and avoid undocumented changes.

Now prepare an implementation plan for the Frontend track of the Beep Engineering assessment.

**Objective**

Build a lightweight, professional, mobile-first job discovery page using React, TypeScript and Vite.

**Functional requirements**

- Display the corrected fresher job feed.
- Provide a city filter using the available canonical cities.
- Provide a case-insensitive job role search box.
- Support city and search filters simultaneously.
- Display the matching job count.
- Provide an empty state and filter reset functionality.
- Display relevant job information based on the actual dataset fields.

**Data integration**

- Use the corrected Python `fresher_feed` function as the single source of truth.
- Propose a reproducible script to export the corrected feed as JSON.
- Do not duplicate Python eligibility, city normalization or deduplication logic in JavaScript.
- Do not hardcode the feed count or available cities.
- Preserve the ordering returned by the Python feed.

**Technical requirements**

- React, TypeScript, Vite and Tailwind CSS.
- Local React state for search and city filters.
- Simple, maintainable component structure.
- Mobile-first responsive design.
- Accessible form controls.
- Vercel-compatible production build.

**Constraints**

- Do not modify the corrected Python logic or existing tests.
- Do not introduce a separate backend API, database, authentication or global state management.
- Avoid unnecessary dependencies and features outside the assessment scope.
- Keep the solution easy to explain and modify during a live technical interview.

**Expected output**

Provide:
1. Proposed folder structure.
2. Component architecture and responsibilities.
3. Python-to-frontend data flow.
4. TypeScript data types based on the actual dataset.
5. Filtering logic approach.
6. UI layout plan.
7. Build and deployment strategy.
8. Estimated implementation time.

Do not implement anything yet. Wait for my approval.
````

### 4.2 Additional instructions (form answers after the plan)

````text
Question search_scope: Selected option(s) title
Question order: Selected option(s) python_order
Question deploy: Selected option(s) later
Question proceed: Selected option(s) yes
````

The form options behind these ids were: search only the job title; keep the exact Python feed order; build only and deploy later; approve the plan and implement.

### 4.3 Architectural decisions

1. The app lives in `frontend/` (Vite + React + TypeScript + Tailwind v4), with filter state in local `useState` only.
2. `scripts/export_feed.py` writes `fresher_feed()` to `frontend/src/data/feed.json`. The file is bundled with a static import, so there is no fetch and no backend.
3. Search matches the job title only. The list keeps the Python feed order. The city list and the count come from the data.

---

## Prompt 5 — Frontend Implementation

**MISSING AS A SEPARATE PROMPT.** No separate typed prompt was submitted for this stage. The implementation started from the form answers recorded under Prompt 4 (4.2), where the last answer was `proceed: yes`. If you have a separate prompt for this stage, please provide it manually.

### 5.1 Architectural decisions

1. Scaffolded with `npm create vite@latest frontend -- --template react-ts` and added `tailwindcss` and `@tailwindcss/vite`. No other runtime dependencies were added.
2. Components: `App` (state), `FilterBar`, `JobList`, `JobCard` and `EmptyState`. The filtering lives in a pure function, `lib/filterJobs.ts`.
3. The filter bar was compacted to 148px tall on a 375px viewport, after the first measurement gave 204px.
4. The Reset button is always shown but disabled when no filter is active, to avoid layout shift in the sticky bar.
5. No `vercel.json` was added.

### 5.2 Outcome

`npm run build` and `oxlint` passed. In the local production preview, the filters, count, empty state and reset behaved as expected, and the layout was checked at 375px, 710px and 1200px.

---

## Prompt 6 — Final Testing and Review

### 6.1 Prompt (verbatim)

````markdown
The frontend has been deployed successfully to Vercel.

Live URL: https://job-feed-starter-beep.vercel.app/

Perform a final assessment review against the original Beep Engineering requirements.

- Run `pytest -q` and report the actual results.
- Confirm existing tests, dataset, function signatures and pipeline order remain unchanged.
- Verify that the frontend dataset is generated from the corrected Python fresher feed.
- Verify city filtering, case-insensitive title searching, combined filters, result counts and empty states.
- Verify mobile responsiveness and accessibility.
- Run the TypeScript checks and production build.
- Review the deployed application if accessible.
- Identify unused code, unnecessary dependencies and potential bugs.
- Confirm that NOTES.md contains no more than 10 lines.
- Verify that README.md contains accurate setup, testing and build instructions.

Do not introduce new features or change existing behavior unnecessarily.

Provide a concise final validation report with actual results, remaining limitations and submission readiness. Clearly distinguish verified checks from checks that could not be performed.
````

### 6.2 Outcome

- The deployed JS and CSS were byte-identical to the local build.
- 13 filter scenarios on the live site matched the counts computed from Python.
- Findings: the README was out of date, `search()` was not implemented, there was no root `.gitignore`, and there was no favicon.
- This review used `python -m pytest -q`. A bare `pytest -q` failure was found in the next stage.

---

## Prompt 7 — Documentation and Cleanup

### 7.1 Prompt (verbatim)

````markdown
The final validation report is approved. The core assessment requirements have been completed.

Before submission, perform the following limited documentation and cleanup changes.

**1. Update README.md**

Include:
- Project overview and selected Frontend track.
- Technology stack.
- Repository structure.
- Summary of the three Python bug fixes.
- Python dependency installation and test instructions.
- Reproducible frontend dataset generation instructions.
- Frontend installation, local development and production build commands.
- Explanation of city filtering and case-insensitive job title searching.
- Known limitations, including the preserved dedupe-first pipeline.
- Live deployment URL: https://job-feed-starter-beep.vercel.app/

Remove outdated statements claiming that the three tests currently fail.

**2. Repository cleanup**

- Add a root `.gitignore` for Python caches, virtual environments and other relevant local files.
- Add a simple favicon consistent with the existing application branding.
- Ensure no secrets, unnecessary generated files or local environment files are committed.

**3. Review NOTES.md**

- Keep it within the required maximum of 10 lines.
- Accurately describe what broke, what changed, what was deliberately excluded and the known limitations.
- Do not fabricate implementation details or discarded approaches.

**4. Final validation**

- Run `pytest -q`.
- Run TypeScript validation and the frontend production build.
- Confirm that the generated frontend dataset still matches the corrected Python feed.
- Verify the existing tests and dataset against the original starter ZIP if it is available.
- Report the actual results.

**Constraints**

- Do not implement the backend `search()` function or API because we selected the Frontend track.
- Do not change the existing Python pipeline.
- Do not introduce new dependencies or unnecessary functionality.
- Do not redesign the existing frontend.
- Do not claim that hidden tests pass.
- Do not push, deploy or submit anything automatically.

Provide a final summary of the changes, validation results and any remaining limitations.
````

### 7.2 Architectural decisions

1. The favicon is a white "F" on an indigo-700 square, matching the app's indigo buttons. It is `frontend/public/favicon.svg`, linked from `index.html`.
2. `NOTES.md` was reworded. "Threw away" became "Deliberately not built", because the listed items had been planned but never built.

### 7.3 Outcome

- The tests and dataset were confirmed byte-identical to the original starter ZIP.
- `feed.py` differed from the starter only in the three intended lines.
- Found that a bare `pytest -q` failed with `ModuleNotFoundError: No module named 'jobfeed'`, in this repo and in the original starter. `python -m pytest -q` passed. The README was updated to say so.

---

## Prompt 8 — Pytest Configuration and Final Documentation

### 8.1 Prompt (verbatim)

`````markdown
The final cleanup and validation results are approved. Complete the following remaining changes before submission.

## 1. Fix pytest configuration

The assessment explicitly requires running `pytest -q`, but this command currently fails to import `jobfeed` in the local environment.

Add a minimal root-level `pytest.ini` configuration:

```ini
[pytest]
pythonpath = .
```

- Do not modify existing tests.
- Do not modify Python business logic or function signatures.
- Do not modify the dataset.
- Do not introduce unnecessary dependencies.
- Update README.md with the verified test commands.
- Remove the outdated explanation of the import failure if it is resolved.

## 2. Improve NOTES.md formatting

Restructure NOTES.md into concise, readable bullet points instead of paragraphs.

Cover the following:
- What broke.
- What caused the three bugs.
- What was fixed.
- What was deliberately excluded and why.
- Known limitations.
- Actual validation results.

Use bold labels where appropriate for readability.

Keep the entire file within the assessment's maximum limit of 10 lines, including headings and blank lines.

Do not fabricate discarded approaches, implementation details or test results.

## 3. Structure AI_PROMPTS.md

Create or update AI_PROMPTS.md to document the actual AI-assisted development process.

Organize the prompts chronologically using clear headings:

- Prompt 1 — Repository Analysis and Planning
- Prompt 2 — Python Bug Fixes
- Prompt 3 — Python Validation
- Prompt 4 — Frontend Architecture and Planning
- Prompt 5 — Frontend Implementation
- Prompt 6 — Final Testing and Review
- Prompt 7 — Documentation and Cleanup
- Prompt 8 — Pytest Configuration and Final Documentation

Include the actual prompts submitted during each stage, along with any additional instructions and architectural decisions.

Preserve the original prompt wording. Do not generate replacement prompts, invent missing prompts or rewrite them to make them appear better.

If any prompt is unavailable in the conversation history, identify it as missing so I can provide it manually.

Use consistent Markdown headings, numbered sections and separators to improve readability.

## 4. Final validation

- Run `pytest -q`.
- Run `python -m pytest -q`.
- Confirm both commands pass all three existing tests.
- Verify that the tests and dataset remain byte-identical to the original starter ZIP.
- Confirm that the corrected fresher feed still contains 164 posts.
- Run the frontend TypeScript check and production build.
- Verify that NOTES.md contains no more than 10 lines.

## 5. Final report

Provide:
- Modified files.
- Actual test and build results.
- Documentation changes.
- Remaining limitations.
- Final submission readiness.

Do not introduce new features, modify the existing Python pipeline, or implement the Backend track.

Do not commit, push, deploy or submit automatically.
`````

### 8.2 Architectural decisions

1. Root `pytest.ini` with `pythonpath = .`, exactly as specified, so a bare `pytest -q` can import `jobfeed`. No code, tests or dataset were changed for this.
2. The README test section was updated and the explanation of the import failure was removed.
3. `NOTES.md` was restructured into bold-labelled bullets within the 10-line limit.
4. This file, `AI_PROMPTS.md`, was created.

### 8.3 Outcome

See the final validation report in the chat for the actual results of this stage.

---

## Notes on completeness

- **Prompt 5:** no typed prompt exists (see above).
- **System-generated message:** one background-task completion notice (about a stopped preview server) was shown to the assistant as a user turn. It was system-generated, not written by the user, so it is not included.
