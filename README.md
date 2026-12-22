# CodeNest — Learn Coding From Zero

CodeNest is a modern, beginner-friendly coding learning platform built with **React**, **Vite**, and pure modular **CSS**. It features a dark navy interface accented with purple and blue gradients, zero images or external image dependencies, interactive code execution, quizzes, mini projects, and local progress persistence.

## Features

- **Modern Zero-Image UI**: Crisp dark navy aesthetic with CSS gradients, subtle grid textures, smooth animations, colored language symbol badges, and responsive layouts for mobile, tablet, and desktop.
- **7 Complete Beginner Courses (42 Modules)**:
  - **HTML5** (`</>`) — Structure, lists, links, forms, semantic tags, Study Hub mini project
  - **CSS3** (`{}`) — Selectors, box model, Flexbox, hover transitions, Dark Neon Badge Card mini project
  - **JavaScript** (`JS`) — Variables, conditionals, functions, arrays, loops, Tip & Bill Splitter mini project
  - **Python** (`Py`) — Variables, f-strings, loops, lists, functions, Grade Analyzer mini project
  - **Java** (`Jv`) — Static types, loops, conditionals, OOP concepts, XP & Rank Calculator mini project
  - **C** (`C`) — `printf()`, specifiers, loops, pointer basics, Celsius-to-Fahrenheit mini project
  - **C++** (`C++`) — `cout` streams, loops, `std::vector`, Study Pace Estimator mini project
- **Interactive Learning Workspace**:
  - Collapsible lesson sidebar with live progress bar and completion checkmarks
  - Beginner-friendly explanations, syntax boxes with Copy buttons, hints, and sample solutions
  - Code editor with line numbers, Tab indentation, Reset button, and `Ctrl+Enter` / `Cmd+Enter` run shortcut
  - **Run Code & Output Panel**:
    - HTML & CSS: Live preview inside a sandboxed `<iframe>`
    - JavaScript: Real in-browser console execution
    - Python, Java, C, and C++: Lightweight client-side beginner simulators that evaluate variables, arithmetic, loops, conditionals, and print statements directly in the browser
  - Automated **Check Solution** feedback panel for every practice exercise and mini project
  - Multi-question quizzes with instant explanations, retry support, and XP tracking
- **Interactive Beginner Roadmap**: 4-stage learning sequence plus a quick goal recommender for students unsure where to start.
- **Practice Hub**: Filterable grid of all coding challenges, quizzes, and mini projects across all 7 languages.
- **Student Dashboard**: Completed lesson stats, XP, quizzes passed, course progress bars, recent activity timeline, Continue Learning shortcut, and two-step progress reset.
- **Automatic Local Persistence**: All completed lessons, quiz scores, recent activity, last visited lesson, and code drafts save automatically in `localStorage`.

## Project Structure

```text
codenest/
├── index.html
├── package.json
├── vercel.json                 # SPA rewrite config for clean client-side routes on Vercel
├── vite.config.js
└── src/
    ├── main.jsx
    ├── App.jsx
    ├── context/
    │   └── ProgressContext.jsx # localStorage-backed state & progress helpers
    ├── data/
    │   ├── roadmap.js
    │   └── courses/
    │       ├── index.js
    │       ├── html.js
    │       ├── css.js
    │       ├── javascript.js
    │       ├── python.js
    │       ├── java.js
    │       ├── c.js
    │       └── cpp.js
    ├── utils/
    │   └── codeRunner.js       # Live preview, JS runner, Python/Java/C/C++ simulators & checker
    ├── components/
    │   ├── Navbar.jsx
    │   ├── Footer.jsx
    │   ├── LanguageBadge.jsx
    │   ├── CourseCard.jsx
    │   ├── HeroCodePreview.jsx
    │   ├── RoadmapSection.jsx
    │   └── QuizPanel.jsx
    ├── pages/
    │   ├── HomePage.jsx
    │   ├── CoursesPage.jsx
    │   ├── CourseDetailPage.jsx
    │   ├── RoadmapPage.jsx
    │   ├── PracticePage.jsx
    │   ├── DashboardPage.jsx
    │   └── WorkspacePage.jsx
    └── styles/
        ├── global.css
        ├── components.css
        └── workspace.css
```

## Local Setup

1. Make sure you have **Node.js 18+** installed.
2. Install dependencies:
   ```bash
   npm install
   ```
3. Start the development server:
   ```bash
   npm run dev
   ```
4. Open the local URL shown in your terminal (by default `http://localhost:5173`).

## Production Build

```bash
npm run build
npm run preview
```

The production bundle outputs to the `dist/` folder.

## Deploying to Vercel

This project includes a `vercel.json` file that handles SPA routing rewrites so refreshing nested routes like `/courses/python` or `/learn/python/py-1` works without 404 errors.

### Option 1: Deploy via GitHub (Recommended)
1. Push the `codenest` folder to a GitHub repository.
2. Sign in to [Vercel](https://vercel.com) and click **Add New → Project**.
3. Import your repository.
4. Vercel automatically detects **Vite** with:
   - Build Command: `npm run build`
   - Output Directory: `dist`
5. Click **Deploy**.

### Option 2: Deploy via Vercel CLI
```bash
npm install -g vercel
vercel
vercel --prod
```

## Browser Runner Notes

- **HTML**, **CSS**, and **JavaScript** run natively inside the browser.
- **Python**, **Java**, **C**, and **C++** use lightweight client-side simulators tailored for beginner syntax (variables, arithmetic, `if`/`else`, `for` loops, basic lists/functions, `print`/`printf`/`cout`/`System.out.println`). Because there is no backend compiler server, advanced language features (such as importing external packages, pointers to heap memory, or full compilation) are outside the simulator's scope.
