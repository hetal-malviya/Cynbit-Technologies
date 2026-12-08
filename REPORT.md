# Technical report: Cynbit role finder
Hetal Malviya

## Problem
The careers page (cynbit.in/careers, checked 8 December 2026) lists 20 openings, 12 internships and 8 full-time, as one long page. I found no search or filter in its page content. A candidate has to scroll to find relevant roles and cannot share a filtered view.

## Solution
Keyword search, type and team filters, a shareable filtered URL, and saved roles. Each role links to its existing Cynbit page, so the application process is unchanged.

## Stack choices
- HTML, CSS and JavaScript without a framework: one small screen does not need one.
- A Node serverless function on Vercel for filtering.
- A JSON file for data: 20 read-only records do not need a database.
- Node's built-in test runner. No third-party packages.

## Implementation
`lib/filter.js` holds the filtering rules, shared by the API and tests. The page stores filters in the URL, ignores out-of-order responses, keeps saved roles in localStorage, and builds the list with `textContent`.

## Results
Five automated tests cover the filtering logic. No user testing or performance or conversion measurements have been done.

## Limitations and next steps
- Data is a manual snapshot; production should read the same source as the careers page.
- Teams are simplified to three groups (Core Engineering is under Tech; Growth Team under Marketing & Growth).
- Filtering 20 roles could run in the browser; the API is there so the data source can change later.
- Next: measure how often visitors who search go on to open a role.
