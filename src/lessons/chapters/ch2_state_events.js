export const CHAPTER_2_STATE_EVENTS = [
  {
    id: '2-1-usestate-intro',
    chapter: 'Chapter 2: State & Events',
    chapterNumber: 2,
    title: '2.1 State with useState Hook',
    badge: 'Core Concept',
    summary: 'Give memory to components so they can react to user clicks and update the screen.',
    concept: `
### What is State?
Ordinary JavaScript variables (like \`let count = 0\`) don't tell React to re-render when changed!
To remember values and update the screen, React provides **Hooks**, starting with \`useState\`:
\`\`\`jsx
const [count, setCount] = useState(0);
\`\`\`
- \`count\`: The current state value.
- \`setCount\`: The setter function. When called, it updates the state AND triggers a **re-render**!
- \`0\`: The initial state value.
- When state changes, React calls your component function again with the fresh value!
    `,
    challenge: 'Add a Decrement button (-1) and a Reset button (0). Watch the State Inspector tab update live!',
    starterCode: `function App() {
  const [count, setCount] = useState(0);
  const [liked, setLiked] = useState(false);

  console.log("App re-rendered! Current count:", count, "Liked:", liked);

  const handleIncrement = () => {
    setCount(prev => prev + 1);
    console.log("Incremented count to:", count + 1);
  };

  return (
    <div className="p-6 max-w-md mx-auto bg-slate-900 border border-slate-800 rounded-2xl shadow-xl text-white font-sans text-center">
      <h2 className="text-xl font-bold mb-1">Interactive Counter 🔢</h2>
      <p className="text-xs text-slate-400 mb-4">Click buttons to trigger state updates and re-renders!</p>

      <div className="p-6 my-4 bg-slate-800/80 rounded-2xl border border-slate-700/60 shadow-inner">
        <span className="text-xs text-slate-400 uppercase tracking-widest font-semibold block mb-1">Current State Value</span>
        <div className="text-6xl font-black text-transparent bg-clip-text bg-gradient-to-r from-cyan-400 to-blue-500 font-mono">
          {count}
        </div>
      </div>

      <div className="flex gap-2 justify-center">
        <button 
          onClick={handleIncrement}
          className="flex-1 py-3 px-4 bg-cyan-500 hover:bg-cyan-400 text-slate-950 font-bold rounded-xl text-xs transition active:scale-95 shadow"
        >
          Increment (+1) 🚀
        </button>
        <button 
          onClick={() => setLiked(!liked)}
          className={\`py-3 px-4 rounded-xl text-xs font-bold border transition active:scale-95 \${
            liked ? 'bg-rose-500/20 text-rose-400 border-rose-500/40' : 'bg-slate-800 text-slate-300 border-slate-700'
          }\`}
        >
          {liked ? "❤️ Liked" : "🤍 Like"}
        </button>
      </div>
    </div>
  );
}`,
    hint: 'Add button: <button onClick={() => setCount(count - 1)} className="py-2 px-3 bg-slate-800 rounded-lg">-1</button>',
    solution: `function App() {
  const [count, setCount] = useState(0);
  return (
    <div className="p-6 max-w-md mx-auto bg-slate-900 text-white text-center">
      <h1 className="text-5xl font-bold">{count}</h1>
      <div className="flex gap-2 justify-center mt-4">
        <button onClick={() => setCount(c => c - 1)} className="p-2 bg-slate-800 rounded">-1</button>
        <button onClick={() => setCount(0)} className="p-2 bg-rose-900 rounded">Reset</button>
        <button onClick={() => setCount(c => c + 1)} className="p-2 bg-cyan-500 text-slate-950 font-bold rounded">+1</button>
      </div>
    </div>
  );
}`
  },
  {
    id: '2-2-usestate-objects-arrays',
    chapter: 'Chapter 2: State & Events',
    chapterNumber: 2,
    title: '2.2 State Immutability: Objects & Arrays',
    badge: 'Core Rule',
    summary: 'Never mutate state directly. Use the spread operator to create fresh copies.',
    concept: `
### The Golden Rule of React State:
**Never mutate state objects or arrays in-place!**
\`\`\`jsx
// ❌ WRONG: React does not detect changes to existing references!
user.age = 25;
setUser(user);

// ✅ CORRECT: Create a new object copy using the spread operator (...)
setUser({ ...user, age: 25 });

// ✅ CORRECT for arrays:
setItems([...items, newItem]);
\`\`\`
- React compares previous state to next state by reference (\`prev === next\`).
- If you mutate the object in place, the reference is identical, and React will **refuse to re-render**!
    `,
    challenge: 'Add a button to update the user\'s role from "Learner" to "Full-Stack Engineer" using the spread operator!',
    starterCode: `function App() {
  const [profile, setProfile] = useState({
    name: "Priya Sharma",
    role: "Learner",
    level: 1,
    skills: ["JavaScript", "HTML/CSS"]
  });

  console.log("Current Profile State:", profile);

  const handleLevelUp = () => {
    // Correct immutability with spread operator (...)
    setProfile(prev => ({
      ...prev,
      level: prev.level + 1
    }));
    console.log("Leveled up profile state!");
  };

  const handleAddSkill = () => {
    const newSkill = prompt("Enter a new skill (e.g. React, Node.js):");
    if (!newSkill) return;
    setProfile(prev => ({
      ...prev,
      skills: [...prev.skills, newSkill] // spread old array and append new
    }));
  };

  return (
    <div className="p-6 max-w-md mx-auto bg-slate-900 border border-slate-800 rounded-2xl shadow-xl text-white font-sans">
      <h2 className="text-xl font-bold mb-1">State Immutability 🛡️</h2>
      <p className="text-xs text-slate-400 mb-4">Always spread objects and arrays when updating state</p>

      {/* Profile Card */}
      <div className="p-4 bg-slate-800/80 rounded-xl border border-slate-700/70 mb-4">
        <div className="flex justify-between items-start">
          <div>
            <h3 className="font-bold text-slate-100 text-base">{profile.name}</h3>
            <span className="text-xs text-cyan-400 font-medium">{profile.role}</span>
          </div>
          <span className="px-2.5 py-1 bg-cyan-500/20 text-cyan-300 rounded-lg text-xs font-mono font-bold">
            Level {profile.level}
          </span>
        </div>

        <div className="mt-3">
          <span className="text-[10px] text-slate-400 uppercase font-semibold block mb-1">Skills Array:</span>
          <div className="flex flex-wrap gap-1.5">
            {profile.skills.map((s, i) => (
              <span key={i} className="px-2 py-0.5 bg-slate-900 border border-slate-700 text-slate-200 text-xs rounded-md">
                {s}
              </span>
            ))}
          </div>
        </div>
      </div>

      <div className="grid grid-cols-2 gap-2">
        <button
          onClick={handleLevelUp}
          className="py-2.5 px-3 bg-cyan-500 hover:bg-cyan-400 text-slate-950 font-bold rounded-xl text-xs transition"
        >
          Level Up (+1) ⚡
        </button>
        <button
          onClick={handleAddSkill}
          className="py-2.5 px-3 bg-slate-800 hover:bg-slate-700 border border-slate-700 text-slate-200 font-bold rounded-xl text-xs transition"
        >
          Add Skill +
        </button>
      </div>
    </div>
  );
}`,
    hint: 'Use setProfile(prev => ({ ...prev, role: "Senior Engineer" }))',
    solution: `// Updating nested object property:
setProfile(prev => ({ ...prev, role: "Senior Engineer" }));`
  },
  {
    id: '2-3-events-and-inputs',
    chapter: 'Chapter 2: State & Events',
    chapterNumber: 2,
    title: '2.3 Handling Events (onClick, onChange, onSubmit)',
    badge: 'Core Concept',
    summary: 'Listen to user interactions with synthetic events and prevent default browser reloads.',
    concept: `
### Event Handling in React:
- Event names are written in **camelCase**: \`onClick\`, \`onChange\`, \`onSubmit\`, \`onKeyDown\`.
- You pass a function reference: \`onClick={handleClick}\` (NOT \`onClick={handleClick()}\` which runs immediately!).
- **SyntheticEvent**: React wraps native events in a cross-browser wrapper.
- **e.preventDefault()**: Prevents default browser behaviors, like form submissions reloading the page!
    `,
    challenge: 'Add an onKeyDown listener to the input that triggers submit when the user presses Enter!',
    starterCode: `function App() {
  const [searchTerm, setSearchTerm] = useState("");
  const [searchHistory, setSearchHistory] = useState([]);

  console.log("Current input value:", JSON.stringify(searchTerm));

  const handleSearch = (e) => {
    e.preventDefault(); // Prevent form from refreshing the web page!
    if (!searchTerm.trim()) return;

    console.log("Submitted search query:", searchTerm);
    setSearchHistory([searchTerm, ...searchHistory]);
    setSearchTerm("");
  };

  return (
    <div className="p-6 max-w-md mx-auto bg-slate-900 border border-slate-800 rounded-2xl shadow-xl text-white font-sans">
      <h2 className="text-xl font-bold mb-1">Handling Events ⚡</h2>
      <p className="text-xs text-slate-400 mb-4">Notice e.preventDefault() stopping page reloads on form submit</p>

      <form onSubmit={handleSearch} className="flex gap-2 mb-4">
        <input 
          type="text"
          value={searchTerm}
          onChange={(e) => {
            console.log("onChange event target value:", e.target.value);
            setSearchTerm(e.target.value);
          }}
          placeholder="Search query..."
          className="flex-1 px-4 py-2.5 bg-slate-800 border border-slate-700 rounded-xl text-xs text-white focus:outline-none focus:border-cyan-500"
        />
        <button 
          type="submit"
          className="px-4 py-2.5 bg-cyan-500 hover:bg-cyan-400 text-slate-950 font-bold rounded-xl text-xs transition"
        >
          Search 🔍
        </button>
      </form>

      {/* History */}
      <div className="border-t border-slate-800 pt-3">
        <span className="text-[11px] font-bold text-slate-400 uppercase tracking-wider block mb-2">
          Recent Searches ({searchHistory.length})
        </span>
        {searchHistory.length === 0 ? (
          <p className="text-xs text-slate-500 italic">No searches performed yet.</p>
        ) : (
          <div className="flex flex-wrap gap-1.5">
            {searchHistory.map((q, i) => (
              <span key={i} className="px-2.5 py-1 bg-slate-800 text-cyan-300 rounded-lg text-xs font-mono">
                {q}
              </span>
            ))}
          </div>
        )}
      </div>
    </div>
  );
}`,
    hint: 'Notice e.preventDefault() inside onSubmit prevents page refresh!',
    solution: `// Standard form submission handler:
const handleSubmit = (e) => {
  e.preventDefault();
  console.log("Form submitted safely!");
};`
  },
  {
    id: '2-4-controlled-inputs',
    chapter: 'Chapter 2: State & Events',
    chapterNumber: 2,
    title: '2.4 Controlled Inputs & Form State',
    badge: 'Core Pattern',
    summary: 'Make React the single source of truth for input values through two-way binding.',
    concept: `
### What is a Controlled Component?
An input whose value is controlled by React state:
\`\`\`jsx
<input 
  value={text} 
  onChange={(e) => setText(e.target.value)} 
/>
\`\`\`
1. The input's current value always mirrors state (\`value={text}\`).
2. Typing fires \`onChange\`, which updates state.
3. State update triggers re-render, displaying the new value.
This gives you instant validation, transformation (like uppercase), and character counters!
    `,
    challenge: 'Add validation: if the student marks are greater than 100 or less than 0, display an error message in red!',
    starterCode: `function App() {
  const [formData, setFormData] = useState({
    rollNo: "CS101",
    name: "Aditya Verma",
    marks: 85,
    agreeTerms: true
  });

  console.log("Controlled Form State:", formData);

  // Generic change handler for multiple inputs
  const handleChange = (e) => {
    const { name, value, type, checked } = e.target;
    setFormData(prev => ({
      ...prev,
      [name]: type === 'checkbox' ? checked : value
    }));
  };

  return (
    <div className="p-6 max-w-md mx-auto bg-slate-900 border border-slate-800 rounded-2xl shadow-xl text-white font-sans">
      <h2 className="text-xl font-bold mb-1">Controlled Form Inputs 📝</h2>
      <p className="text-xs text-slate-400 mb-4">React state is the single source of truth for all form controls</p>

      <form className="space-y-3 bg-slate-800/60 p-4 rounded-xl border border-slate-700/60">
        <div>
          <label className="text-xs text-slate-400 font-semibold block mb-1">Roll Number</label>
          <input 
            type="text"
            name="rollNo"
            value={formData.rollNo}
            onChange={handleChange}
            className="w-full px-3 py-2 bg-slate-900 border border-slate-700 rounded-lg text-xs text-white"
          />
        </div>

        <div>
          <label className="text-xs text-slate-400 font-semibold block mb-1">Student Name</label>
          <input 
            type="text"
            name="name"
            value={formData.name}
            onChange={handleChange}
            className="w-full px-3 py-2 bg-slate-900 border border-slate-700 rounded-lg text-xs text-white"
          />
        </div>

        <div>
          <label className="text-xs text-slate-400 font-semibold block mb-1">Marks (0 - 100)</label>
          <input 
            type="number"
            name="marks"
            value={formData.marks}
            onChange={handleChange}
            className="w-full px-3 py-2 bg-slate-900 border border-slate-700 rounded-lg text-xs text-white"
          />
        </div>

        <div className="flex items-center gap-2 pt-1">
          <input 
            type="checkbox"
            name="agreeTerms"
            checked={formData.agreeTerms}
            onChange={handleChange}
            id="terms"
            className="accent-cyan-500 rounded"
          />
          <label htmlFor="terms" className="text-xs text-slate-300">Verified by department</label>
        </div>
      </form>

      {/* Live Preview of Form Data */}
      <div className="mt-4 p-3 bg-slate-950 rounded-xl border border-slate-800 font-mono text-[11px] text-cyan-300">
        <pre>{JSON.stringify(formData, null, 2)}</pre>
      </div>
    </div>
  );
}`,
    hint: 'Add: {(formData.marks > 100 || formData.marks < 0) && <p className="text-rose-400 text-xs">Invalid marks!</p>}',
    solution: `// Validation check:
const isInvalid = formData.marks < 0 || formData.marks > 100;
// Render error:
{isInvalid && <p className="text-rose-400 text-xs font-bold">Marks must be between 0 and 100</p>}`
  }
];

