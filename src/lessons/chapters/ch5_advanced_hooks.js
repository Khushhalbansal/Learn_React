export const CHAPTER_5_ADVANCED_HOOKS = [
  {
    id: '5-1-react-memo',
    chapter: 'Chapter 5: Advanced Hooks & Optimization',
    chapterNumber: 5,
    title: '5.1 React.memo(): Skipping Unnecessary Re-renders',
    badge: 'Optimization',
    summary: 'Prevent child components from re-rendering when parent state changes if their props did not change.',
    concept: `
### What is \`React.memo\`?
In React, when a parent component re-renders, **all of its children re-render by default**, even if none of their props changed!
Wrapping a child component with \`React.memo\`:
\`\`\`jsx
const StudentCard = React.memo(function StudentCard({ name, marks }) { ... });
\`\`\`
tells React:
*"Check the new props against the previous props. If they are shallowly equal (\`prevProps === nextProps\`), skip rendering this component!"*
This is the core optimization required in **Assignment Question 3** for displaying 100+ student rows!
    `,
    challenge: 'Click "Update Parent Ticker". Watch the console: the MemoizedStudentCard does NOT re-render!',
    starterCode: `// Child component wrapped in React.memo
const StudentCard = React.memo(function StudentCard({ name, rollNo, marks }) {
  console.log(\`⚛️ [React.memo] Rendering StudentCard for: \${name}\`);

  return (
    <div className="p-4 bg-slate-800/80 rounded-xl border border-cyan-500/40 shadow-md">
      <div className="flex items-center justify-between">
        <div>
          <span className="text-[10px] font-mono text-cyan-400 bg-slate-900 px-2 py-0.5 rounded">
            {rollNo}
          </span>
          <h4 className="font-bold text-slate-100 text-sm mt-1">{name}</h4>
        </div>
        <span className="text-xl font-black font-mono text-emerald-400">{marks}%</span>
      </div>
      <p className="text-[11px] text-slate-400 mt-2">
        I am wrapped in React.memo. When the parent timer ticks, I skip re-rendering!
      </p>
    </div>
  );
});

function App() {
  const [parentTimer, setParentTimer] = useState(0);
  const [marks, setMarks] = useState(85);

  console.log("Parent App rendered! parentTimer:", parentTimer);

  return (
    <div className="p-6 max-w-md mx-auto bg-slate-900 border border-slate-800 rounded-2xl shadow-xl text-white font-sans">
      <h2 className="text-xl font-bold mb-1">React.memo() Optimization ⚡</h2>
      <p className="text-xs text-slate-400 mb-4">Preventing child re-renders when parent state updates</p>

      {/* Parent State Control */}
      <div className="p-4 bg-slate-950 rounded-xl border border-slate-800 mb-4 text-center">
        <span className="text-xs text-slate-400 block mb-1">Parent Timer State</span>
        <span className="text-3xl font-black font-mono text-cyan-400">{parentTimer}</span>
        <div className="mt-3 flex gap-2 justify-center">
          <button
            onClick={() => setParentTimer(t => t + 1)}
            className="py-2 px-3 bg-slate-800 hover:bg-slate-700 border border-slate-700 rounded-lg text-xs font-bold"
          >
            Update Parent Timer (+1)
          </button>
          <button
            onClick={() => setMarks(m => m + 1)}
            className="py-2 px-3 bg-cyan-500 hover:bg-cyan-400 text-slate-950 rounded-lg text-xs font-bold"
          >
            Change Student Marks (+1)
          </button>
        </div>
      </div>

      {/* Memoized Child Component */}
      <StudentCard 
        name="Aarav Sharma"
        rollNo="CS2026-001"
        marks={marks}
      />
    </div>
  );
}`,
    hint: 'Notice in console: clicking "Update Parent Timer" renders Parent App, but StudentCard is completely skipped by React.memo!',
    solution: `// React.memo shallowly compares props:
// If props (name, rollNo, marks) haven't changed, render is skipped.`
  },
  {
    id: '5-2-usecallback',
    chapter: 'Chapter 5: Advanced Hooks & Optimization',
    chapterNumber: 5,
    title: '5.2 useCallback(): Stabilizing Function References',
    badge: 'Optimization',
    summary: 'Preserve function references across renders so React.memo child components do not break.',
    concept: `
### The React.memo Gotcha with Functions:
In JavaScript, \`() => {}\` always creates a brand new function reference every time code executes.
If a parent passes a function to a \`React.memo\` child:
\`\`\`jsx
<StudentCard onAddMarks={() => setMarks(m + 1)} />
\`\`\`
Every time the parent re-renders, the function reference is *new*, so \`React.memo\` thinks props changed and re-renders the child anyway!

### The Solution: \`useCallback()\`:
\`\`\`jsx
const handleAddMarks = useCallback(() => {
  setMarks(m => m + 1);
}, []); // Stable reference between renders!
\`\`\`
    `,
    challenge: 'Compare passing an inline arrow function vs handleAddMarks wrapped in useCallback and check the console logs!',
    starterCode: `const ActionButton = React.memo(function ActionButton({ onClick, label }) {
  console.log(\`⚛️ [React.memo Child] ActionButton rendered for: \${label}\`);
  return (
    <button
      onClick={onClick}
      className="w-full py-2 px-4 bg-cyan-500 hover:bg-cyan-400 text-slate-950 font-bold rounded-xl text-xs transition"
    >
      {label}
    </button>
  );
});

function App() {
  const [parentCount, setParentCount] = useState(0);
  const [clickCount, setClickCount] = useState(0);

  console.log("Parent App rendered! parentCount:", parentCount);

  // STABLE FUNCTION REFERENCE with useCallback:
  const handleStableClick = useCallback(() => {
    console.log("Stable button clicked!");
    setClickCount(c => c + 1);
  }, []); // Empty dependency array keeps the function identity identical!

  return (
    <div className="p-6 max-w-md mx-auto bg-slate-900 border border-slate-800 rounded-2xl shadow-xl text-white font-sans">
      <h2 className="text-xl font-bold mb-1">useCallback Hook 🎯</h2>
      <p className="text-xs text-slate-400 mb-4">Maintaining stable function identities across re-renders</p>

      <div className="p-4 bg-slate-950 rounded-xl border border-slate-800 mb-4 text-center">
        <span className="text-xs text-slate-400 block mb-1">Parent Re-render Trigger:</span>
        <button
          onClick={() => setParentCount(c => c + 1)}
          className="mt-2 py-2 px-4 bg-slate-800 hover:bg-slate-700 border border-slate-700 rounded-xl text-xs font-bold"
        >
          Re-render Parent (Count: {parentCount})
        </button>
      </div>

      <div className="space-y-3">
        <ActionButton 
          onClick={handleStableClick}
          label="Stable Callback Button"
        />
        <p className="text-[11px] text-slate-400 text-center">
          Total Clicks: <strong className="text-cyan-400">{clickCount}</strong>
        </p>
      </div>
    </div>
  );
}`,
    hint: 'Notice ActionButton does NOT re-render when Parent is updated, because handleStableClick has a stable reference!',
    solution: `// Stable function reference:
const handleClick = useCallback(() => {
  setCount(c => c + 1);
}, []);`
  },
  {
    id: '5-3-usememo',
    chapter: 'Chapter 5: Advanced Hooks & Optimization',
    chapterNumber: 5,
    title: '5.3 useMemo(): Caching Expensive Computations',
    badge: 'Optimization',
    summary: 'Cache the results of expensive operations (like filtering or sorting 100+ records).',
    concept: `
### What is \`useMemo\`?
\`\`\`jsx
const cachedResult = useMemo(() => {
  return calculateExpensiveValue(data);
}, [data]);
\`\`\`
- \`useMemo\` calls the function during render and **remembers the returned result**.
- If \`[data]\` has not changed between renders, React skips executing the calculation and returns the cached result immediately!
- Required in **Assignment Question 3** for searching and filtering through 100+ student records.
    `,
    challenge: 'Type in the unrelated text box to see that the heavy sorting operation is skipped by useMemo!',
    starterCode: `function App() {
  const [dataSize, setDataSize] = useState(500);
  const [unrelatedText, setUnrelatedText] = useState("");

  console.log("App rendered! unrelatedText:", unrelatedText);

  // useMemo caches the expensive statistical calculation!
  const stats = useMemo(() => {
    console.time("⏱️ Heavy Statistics Calculation");
    let total = 0;
    for (let i = 0; i < dataSize * 1000; i++) {
      total += Math.sin(i);
    }
    console.timeEnd("⏱️ Heavy Statistics Calculation");
    return total.toFixed(3);
  }, [dataSize]); // ONLY recomputes when dataSize changes!

  return (
    <div className="p-6 max-w-md mx-auto bg-slate-900 border border-slate-800 rounded-2xl shadow-xl text-white font-sans">
      <h2 className="text-xl font-bold mb-1">useMemo Hook ⚡</h2>
      <p className="text-xs text-slate-400 mb-4">Check console: typing in the text field skips the heavy calculation!</p>

      {/* Heavy Computation Display */}
      <div className="p-4 bg-slate-800/80 rounded-xl border border-slate-700 mb-4">
        <div className="flex justify-between items-center mb-2">
          <span className="text-xs text-slate-400">Dataset Size Factor:</span>
          <span className="font-mono text-cyan-400 font-bold">{dataSize}k items</span>
        </div>
        <div className="flex justify-between items-center text-sm">
          <span className="text-slate-300">Cached Computation:</span>
          <span className="font-mono font-bold text-emerald-400">{stats}</span>
        </div>
        <div className="mt-3 flex gap-2">
          <button
            onClick={() => setDataSize(s => s + 200)}
            className="py-1.5 px-3 bg-cyan-500 hover:bg-cyan-400 text-slate-950 font-bold rounded-lg text-xs"
          >
            Increase Dataset (+200k)
          </button>
        </div>
      </div>

      {/* Unrelated Input */}
      <div className="p-4 bg-slate-950 rounded-xl border border-slate-800">
        <label className="text-xs text-slate-400 block mb-1">Unrelated Input (Triggers re-render):</label>
        <input 
          type="text"
          value={unrelatedText}
          onChange={(e) => setUnrelatedText(e.target.value)}
          placeholder="Type here..."
          className="w-full px-3 py-2 bg-slate-900 border border-slate-700 rounded-lg text-xs text-white"
        />
      </div>
    </div>
  );
}`,
    hint: 'Type in the text input and watch the console: the Heavy Statistics Calculation does NOT log because useMemo returned the cached answer!',
    solution: `// Caching filtered list with useMemo:
const filtered = useMemo(() => {
  return list.filter(item => item.name.includes(query));
}, [list, query]);`
  },
  {
    id: '5-4-useref',
    chapter: 'Chapter 5: Advanced Hooks & Optimization',
    chapterNumber: 5,
    title: '5.4 useRef(): DOM References & Persistent Mutables',
    badge: 'Hook',
    summary: 'Directly access HTML elements and store values across renders without causing re-renders.',
    concept: `
### The 2 Roles of \`useRef\`:
1. **Accessing DOM Elements**:
   \`\`\`jsx
   const inputRef = useRef(null);
   // In JSX:
   <input ref={inputRef} />
   // To focus:
   inputRef.current.focus();
   \`\`\`
2. **Holding Mutable Values without Re-render**:
   - \`useRef\` returns an object: \`{ current: initialValue }\`.
   - Modifying \`myRef.current = 10\` does **NOT** cause a re-render!
   - Useful for storing timer IDs, previous state values, and render counts.
    `,
    challenge: 'Click "Auto-Focus Input" to focus the text field via inputRef.current.focus()!',
    starterCode: `function App() {
  const [text, setText] = useState("");
  const inputRef = useRef(null);
  const renderCountRef = useRef(1);

  // Count every render pass without causing an infinite loop!
  renderCountRef.current++;

  console.log("App rendered! Total renders via useRef:", renderCountRef.current);

  const handleFocus = () => {
    inputRef.current.focus();
    inputRef.current.select();
    console.log("Directly focused real DOM element via useRef!");
  };

  return (
    <div className="p-6 max-w-md mx-auto bg-slate-900 border border-slate-800 rounded-2xl shadow-xl text-white font-sans">
      <h2 className="text-xl font-bold mb-1">useRef Hook 🎯</h2>
      <p className="text-xs text-slate-400 mb-4">DOM element access & render tracking without re-rendering</p>

      <div className="p-4 bg-slate-950 rounded-xl border border-slate-800 mb-4">
        <span className="text-xs text-slate-400 block mb-1">Renders Counted with useRef:</span>
        <span className="text-4xl font-black font-mono text-cyan-400">{renderCountRef.current}</span>
      </div>

      <div className="space-y-3">
        <input 
          ref={inputRef}
          type="text"
          value={text}
          onChange={(e) => setText(e.target.value)}
          placeholder="Click the button to focus me..."
          className="w-full px-4 py-2.5 bg-slate-800 border border-slate-700 rounded-xl text-xs text-white"
        />

        <button
          onClick={handleFocus}
          className="w-full py-2.5 bg-cyan-500 hover:bg-cyan-400 text-slate-950 font-bold rounded-xl text-xs transition"
        >
          🔍 Focus Input (inputRef.current.focus())
        </button>
      </div>
    </div>
  );
}`,
    hint: 'Notice inputRef.current gives direct access to the real HTML input node!',
    solution: `// DOM focus with useRef:
const inputRef = useRef(null);
inputRef.current.focus();`
  },
  {
    id: '5-5-usereducer',
    chapter: 'Chapter 5: Advanced Hooks & Optimization',
    chapterNumber: 5,
    title: '5.5 useReducer(): Complex State Transitions',
    badge: 'Advanced Hook',
    summary: 'Manage complex state logic using actions and a predictable reducer function (Redux style).',
    concept: `
### When to use \`useReducer\` over \`useState\`?
When a component has complex state logic involving multiple sub-values, or when the next state depends on the previous state in different ways:
\`\`\`jsx
const [state, dispatch] = useReducer(reducer, initialState);
\`\`\`
1. **Reducer Function**: \`(state, action) => newState\`.
2. **Dispatch**: \`dispatch({ type: 'ADD_MARKS', payload: 5 })\`.
    `,
    challenge: 'Add a new action type "RESET_MARKS" that resets student marks back to 0!',
    starterCode: `// Reducer function
function studentReducer(state, action) {
  console.log("Reducer executed with action:", action);

  switch (action.type) {
    case 'ADD_MARKS':
      return { ...state, marks: Math.min(100, state.marks + action.payload) };
    case 'DEDUCT_MARKS':
      return { ...state, marks: Math.max(0, state.marks - action.payload) };
    case 'SET_DEPARTMENT':
      return { ...state, department: action.payload };
    default:
      return state;
  }
}

const initialStudent = {
  rollNo: "CS2026-099",
  name: "Kavya Nair",
  department: "Computer Science",
  marks: 80
};

function App() {
  const [student, dispatch] = useReducer(studentReducer, initialStudent);

  console.log("Current state via useReducer:", student);

  return (
    <div className="p-6 max-w-md mx-auto bg-slate-900 border border-slate-800 rounded-2xl shadow-xl text-white font-sans">
      <h2 className="text-xl font-bold mb-1">useReducer Hook ⚙️</h2>
      <p className="text-xs text-slate-400 mb-4">Predictable state transitions via dispatched action objects</p>

      {/* Student Card */}
      <div className="p-4 bg-slate-800/80 rounded-xl border border-slate-700 mb-4">
        <div className="flex justify-between items-start">
          <div>
            <span className="font-mono text-cyan-400 text-xs bg-slate-900 px-2 py-0.5 rounded">{student.rollNo}</span>
            <h3 className="font-bold text-slate-100 text-base mt-1">{student.name}</h3>
            <p className="text-xs text-slate-400">{student.department}</p>
          </div>
          <span className="text-3xl font-black font-mono text-emerald-400">{student.marks}%</span>
        </div>
      </div>

      {/* Actions */}
      <div className="grid grid-cols-2 gap-2 mb-3">
        <button
          onClick={() => dispatch({ type: 'ADD_MARKS', payload: 5 })}
          className="py-2 px-3 bg-emerald-600 hover:bg-emerald-500 rounded-lg text-xs font-bold"
        >
          ➕ Add 5 Marks
        </button>
        <button
          onClick={() => dispatch({ type: 'DEDUCT_MARKS', payload: 5 })}
          className="py-2 px-3 bg-rose-600 hover:bg-rose-500 rounded-lg text-xs font-bold"
        >
          ➖ Deduct 5 Marks
        </button>
      </div>

      <div className="flex gap-1">
        {["Computer Science", "Information Tech", "Electronics"].map(dept => (
          <button
            key={dept}
            onClick={() => dispatch({ type: 'SET_DEPARTMENT', payload: dept })}
            className={\`px-2 py-1 rounded text-[10px] font-semibold flex-1 \${
              student.department === dept ? 'bg-cyan-500 text-slate-950 font-bold' : 'bg-slate-800 text-slate-400'
            }\`}
          >
            {dept.split(' ')[0]}
          </button>
        ))}
      </div>
    </div>
  );
}`,
    hint: 'Add: case "RESET_MARKS": return { ...state, marks: 0 };',
    solution: `// Add reset action:
case 'RESET_MARKS':
  return { ...state, marks: 0 };`
  },
  {
    id: '5-6-usecontext',
    chapter: 'Chapter 5: Advanced Hooks & Optimization',
    chapterNumber: 5,
    title: '5.6 useContext(): Global State without Prop Drilling',
    badge: 'Architecture',
    summary: 'Share authentication, themes, or user records deeply across the component tree without passing props.',
    concept: `
### What is Prop Drilling?
When Component A needs to send data to Component D, passing it down through B and C (who don't even use the data) is called **Prop Drilling**.

### The Context API Solution:
1. Create Context: \`const ThemeContext = createContext("dark");\`
2. Provide Value: \`<ThemeContext.Provider value={{ theme, toggleTheme }}>\`
3. Consume Anywhere: \`const { theme } = useContext(ThemeContext);\`
    `,
    challenge: 'Toggle the theme in the deeply nested grandchild component and watch the whole UI adapt!',
    starterCode: `// 1. Create Theme Context
const ThemeContext = createContext();

// Deeply nested grandchild component
function DeeplyNestedButton() {
  // 3. Consume Context directly without any intermediate props!
  const { theme, toggleTheme } = useContext(ThemeContext);
  console.log("Grandchild consumed theme from Context:", theme);

  return (
    <div className="p-3 bg-slate-950/60 rounded-xl border border-slate-800">
      <span className="text-[10px] text-slate-400 uppercase font-bold block mb-1">Grandchild Component</span>
      <button
        onClick={toggleTheme}
        className="w-full py-2 px-3 bg-cyan-500 hover:bg-cyan-400 text-slate-950 font-bold rounded-lg text-xs"
      >
        Toggle Theme via Context 🌓
      </button>
    </div>
  );
}

// Intermediate child (does NOT receive or forward any theme props!)
function IntermediateCard() {
  return (
    <div className="p-4 bg-slate-800/60 rounded-xl border border-slate-700/60 mb-3">
      <span className="text-xs text-slate-400 block mb-2">Intermediate Parent (No props passed through me!)</span>
      <DeeplyNestedButton />
    </div>
  );
}

// Root Parent Component
function App() {
  const [theme, setTheme] = useState("dark");

  const toggleTheme = () => {
    setTheme(t => t === 'dark' ? 'light' : 'dark');
  };

  return (
    // 2. Wrap tree in Provider
    <ThemeContext.Provider value={{ theme, toggleTheme }}>
      <div className={\`p-6 max-w-md mx-auto rounded-2xl border transition-all \${
        theme === 'dark' ? 'bg-slate-900 border-slate-800 text-white' : 'bg-slate-100 border-slate-300 text-slate-900'
      }\`}>
        <div className="flex justify-between items-center mb-4">
          <h2 className="text-lg font-bold">useContext Hook 🌐</h2>
          <span className="text-xs px-2.5 py-0.5 rounded-full font-bold bg-cyan-500/20 text-cyan-400 border border-cyan-500/30">
            {theme.toUpperCase()} MODE
          </span>
        </div>

        <IntermediateCard />
      </div>
    </ThemeContext.Provider>
  );
}`,
    hint: 'Notice IntermediateCard did not need any props to pass theme down to DeeplyNestedButton!',
    solution: `// useContext usage:
const { theme, toggleTheme } = useContext(ThemeContext);`
  }
];

