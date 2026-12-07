# pylearn

Duolingo-style Python learning prototype. Architecture follows ludolang at commit 1a6c449 (before the asset overhaul).

    npm install
    npm run dev          # http://localhost:5173

- `src/components/Layout.tsx`: left sidebar, page, right sidebar (stats + daily quests), footer nav below 1024px
- `src/features/Learn`: sticky unit banner, zig-zag path, lesson popover, scroll-to-current button
- `src/features/Lesson`: hearts, re-queued mistakes, SFX and Lottie effects
- `src/features/Social`: Leaderboard, Quests (daily + monthly), Profile, Avatar, Courses
- `src/store/store.ts`: local persisted store (XP, gems, streak, quests) standing in for ludolang's backend
- Hosted single-file build: `VITE_MEMORY=1 npm run build`, then inline dist/ into one HTML file

Icons, sounds and the DIN font come from the old ludolang repo and are Duolingo's. Replace them before any public launch.
