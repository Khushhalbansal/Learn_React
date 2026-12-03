# ReactLab ⚛️

An interactive React visual learning platform with live code editing, instant UI preview, under-the-hood re-render visualizations, an interactive virtual console, and a structured multi-chapter curriculum.

## ✨ Features

- **Live Code Editor**: Syntax-highlighted CodeMirror editor (`@uiw/react-codemirror` + VS Code theme) with instant JSX transpilation powered by `sucrase`.
- **Live Preview**: Real-time sandboxed rendering with Tailwind CSS styling and multi-device viewport support.
- **Visual Inspector**:
  - Interactive 5-stage React re-render cycle pipeline.
  - Real-time `useState` inspector tracking live state variables.
  - Component re-render counter and activity pulse.
  - Component hierarchy tree visualization.
- **Virtual Console**: Filterable, expandable DevTools-style console with search and interactive expression evaluation.
- **Structured Curriculum**: Guided lessons organized across 7 chapters:
  1. **Basics** (`ch1_basics.js`) — JSX, components, and props
  2. **State & Events** (`ch2_state_events.js`) — `useState` and event handling
  3. **Lists & Conditionals** (`ch3_lists_conditional.js`) — Rendering lists, keys, and conditional UI
  4. **Effects & Lifecycle** (`ch4_effects_lifecycle.js`) — `useEffect` and component lifecycle
  5. **Advanced Hooks** (`ch5_advanced_hooks.js`) — Deeper hook patterns
  6. **Assignments** (`ch6_assignments.js`) — Hands-on practice challenges
  7. **Capstones** (`ch7_capstones.js`) — End-to-end capstone projects
- **Cheat Sheet Modal**: Searchable quick-reference guide for hooks, props, syntax, and common error fixes.

## 🛠️ Tech Stack

- **Framework**: React 19 + Vite 8
- **Styling**: Tailwind CSS v4 (`@tailwindcss/vite`)
- **Code Editor**: CodeMirror 6 (`@uiw/react-codemirror`, `@codemirror/lang-javascript`, `@uiw/codemirror-theme-vscode`)
- **Transpiler**: Sucrase
- **Icons**: Lucide React
- **Linter**: Oxlint

## 🚀 Getting Started

### Prerequisites

- Node.js (v18+ recommended)
- npm

### Installation & Local Development

```bash
git clone https://github.com/Khushhalbansal/react-visual-learner.git
cd react-visual-learner
npm install
npm run dev
```

Open `http://localhost:5173/` in your browser.

### Available Scripts

| Command | Description |
| --- | --- |
| `npm run dev` | Start the Vite development server |
| `npm run build` | Build the production bundle into `dist/` |
| `npm run lint` | Run `oxlint` across the codebase |
| `npm run preview` | Preview the production build locally |

## 📁 Project Structure

```text
react-visual-learner/
├── index.html
├── package.json
├── vite.config.js
├── public/
└── src/
    ├── App.jsx
    ├── main.jsx
    ├── components/
    │   ├── CheatSheetModal.jsx
    │   ├── CodeEditor.jsx
    │   ├── ConsoleOutput.jsx
    │   ├── LessonHeader.jsx
    │   ├── LivePreview.jsx
    │   ├── Navbar.jsx
    │   └── VisualInspector.jsx
    ├── lessons/
    │   ├── lessonsData.js
    │   └── chapters/
    │       ├── ch1_basics.js
    │       ├── ch2_state_events.js
    │       ├── ch3_lists_conditional.js
    │       ├── ch4_effects_lifecycle.js
    │       ├── ch5_advanced_hooks.js
    │       ├── ch6_assignments.js
    │       └── ch7_capstones.js
    └── utils/
        ├── sandboxTemplate.js
        └── transpiler.js
```

## 📄 License

This project is licensed under the MIT License — see the [LICENSE](LICENSE) file for details.
