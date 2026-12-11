# Lab Task 1: React Components, Props & Custom Styling

A static Student Dashboard built with React + TypeScript (Vite `react-ts`).

## Run

```bash
npm install
npm run dev
```

## Files (src/)

| File | What it is |
|------|------------|
| `App.tsx` | Types (`Student`, `Course`, `NavLink`), student data, and the composition of every component |
| `DashboardHeader.tsx` | Title, tagline, navigation bar |
| `StudentCard.tsx` | Props: `name`, `id`, `avatar`, `gpa`, `major` (+ `credits`, `courses`) |
| `CourseTag.tsx` | Props: `courseName`, `color`; renders a pill badge, used inside StudentCard |
| `StatBadge.tsx` | Props: `label`, `value`; reused in StudentCard (GPA/Credits) and the summary bar |
| `Footer.tsx` | Footer |
| `index.css` | CSS variables: colors, font sizes, spacing (light + dark) |
| `App.css` | Component styles (`myHeader`, `myStudentCard`, `myCourseTag`, ...) |

## Task checklist

1. **StudentCard**: 6 cards rendered from `stuArr`.
2. **CourseTag**: a styled pill used inside StudentCard.
3. **StatBadge**: reused in two places, the summary bar and each card.
4. **DashboardHeader & Styling**: title, tagline and nav; 25+ CSS custom properties in `index.css`.
5. **App Composition & PropTypes**: parent → child props from `App`. Each component has a TypeScript `interface` (compile-time checks) **and** `propTypes` (runtime checks).

> React 18 is used on purpose: React 19 removed runtime PropTypes checking.
