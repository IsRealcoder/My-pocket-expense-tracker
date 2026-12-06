# Project memory

## Product intent & audience

- Pocket Expense Tracker: beginner personal expense-tracking app built step by step to meet assignment requirements.
- Features now: add expense (title, amount, category Food/Transport/Bills/Other), category filter, list with delete, summary (total via `reduce()`, expense count), localStorage persistence.
- Seeds two sample expenses on first load (Bread ₦1,500 Food; Bus fare ₦800 Transport) only when no saved data exists.
- Vite + React (JavaScript).

## Brand personality & voice

- Friendly, encouraging, beginner-oriented; avoid jargon and complexity.

## Visual design & UX direction

- Green-and-white palette retained per user preference.
- Rounded cards with soft shadows; summary cards at top; filter dropdown above the list; list heading reflects active category.
- Red inline error message for validation failures (empty title or amount ≤ 0).
- Naira (₦) formatting with thousands separators used throughout.
- Responsive for mobile and desktop; form clears after adding; friendly empty-state message.

## Decisions, constraints & rationale

- Component structure: `App.jsx`, `ExpenseForm.jsx`, `ExpenseList.jsx`, `ExpenseItem.jsx`, `Summary.jsx`, `index.css` — all four child components kept separate per requirement.
- localStorage persistence replaces plain in-memory state (was previously deferred; now confirmed by user).
- State updates use immutable patterns: `filter()` for filtering, `map()` with keys for list items, no direct state mutation.
- Assignment requires React `useState`, props, `map` with keys, `filter`, and `reduce()` — implemented accordingly.

## Open questions & assumptions

- Edit functionality and dates still absent; not requested.
- Whether categories later need custom values or more options is unknown.
- Once samples are deleted, they don't return (localStorage holds the list); user informed, may want a reset option.