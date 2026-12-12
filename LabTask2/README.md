# Lab Task 2: State Management, Side Effects & Interactivity

Extends Lab Task 1 (same components) with `useState` and `useEffect`.

## Run

```bash
npm install
npm run dev
```

## New / changed files (src/)

| File | Change |
|------|--------|
| `App.tsx` | Student data is now in `useState`, loaded by a simulated API. Holds the query, sort and favorites state, and the derived filter/sort logic |
| `Spinner.tsx` | **New**: loading spinner shown during the fetch |
| `SearchBar.tsx` | **New**: reusable controlled search input (`query`, `onQueryChange`) |
| `SortControls.tsx` | **New**: reusable sort buttons (`sortBy`, `onSortChange`) |
| `StudentCard.tsx` | Favorite ★ button with local `useState`; reports changes up through `onToggleFavorite` |
| `DashboardHeader.tsx` | Shows the total favorites count (`favoriteCount` prop) |
| `App.css` | Styles for the spinner, search bar, sort buttons and favorites |

## Task checklist

1. **Simulated API Fetch**: `useState<Student[]>([])`, plus a `useEffect` with `setTimeout(1500)` that calls `setStudents(apiData)`. Cleanup calls `clearTimeout`. A `<Spinner>` shows while `loading` is true.
2. **Live Search**: `query` state in App. `<SearchBar>` updates it, and `filteredStudents` is derived on each render (name or major, case-insensitive).
3. **Favorite Toggle & State Lifting**: each card has `useState<boolean>` (☆/★ icon and color change). It calls `onToggleFavorite(id, value)`, App keeps `favoriteIds`, and `DashboardHeader` shows `favoriteIds.length`.
4. **Dynamic Document Title**: `useEffect` sets `document.title = "Dashboard — N Students"` whenever the visible count changes.
5. **Sort Controls**: `sortBy` state (`default` / `name` / `gpa`). App sorts a copy of the filtered list before rendering.
