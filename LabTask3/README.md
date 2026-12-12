# Lab Task 3: Global State with Context & Form Validation

Extends Lab Task 2 with the Context API (theme + students), a validated Add Student form, notifications, remove, and localStorage persistence.

## Run

```bash
npm install
npm run dev
```

## New / changed files (src/)

| File | Change |
|------|--------|
| `ThemeContext.tsx` | **New**: `createContext` + `ThemeProvider` (light/dark). Sets `<html data-theme>` and saves the choice |
| `StudentContext.tsx` | **New**: `StudentProvider` holds students, loading, query, sort and favorites, plus add/remove/toggle actions. Simulated fetch, rehydrate from and persist to localStorage |
| `studentData.ts` | **New**: shared types + sample data (moved out of App) |
| `AddStudentForm.tsx` | **New**: validated form (name, ID, major, GPA, courses) with inline errors |
| `Notification.tsx` | **New**: success toast |
| `main.tsx` | Wraps `<App>` in `<ThemeProvider>` and `<StudentProvider>` |
| `App.tsx` | No state of its own any more; reads everything with `useContext(StudentContext)` |
| `DashboardHeader.tsx` | Theme toggle via `useContext(ThemeContext)`; favorites count from StudentContext |
| `SearchBar.tsx`, `SortControls.tsx`, `StudentCard.tsx` | Use `useContext(StudentContext)` instead of props (no prop drilling). The card gets a Remove button |
| `index.css` | Dark variables moved to `:root[data-theme="dark"]` |

## Task checklist

1. **ThemeContext**: `createContext` and a `ThemeProvider` wrap the whole app. The 🌙/☀️ button in DashboardHeader calls `toggleTheme` from `useContext(ThemeContext)`. Every component uses CSS variables, so they all switch.
2. **StudentContext & Refactoring**: students, query, sort preference and favorites moved from App into the context. SearchBar, SortControls and StudentCard consume it with `useContext`.
3. **AddStudentForm with Validation**: name required; ID required, numeric (digits/dashes, e.g. `23-53492-3`) and unique; major required; GPA between 0 and 4.0. Errors appear inline under each field and update live after the first submit.
4. **Submission & Notification**: `addStudent()` updates the context, so the new card appears immediately. The form resets, and a toast auto-dismisses after 3 s (a `useEffect` with `setTimeout` and cleanup).
5. **Remove & localStorage**: a Remove button on each card. A `useEffect` saves the list to `localStorage` on every change and rehydrates it on load. "Restore sample data" appears if the list becomes empty.
