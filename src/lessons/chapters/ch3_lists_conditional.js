export const CHAPTER_3_LISTS_CONDITIONAL = [
  {
    id: '3-1-conditional-rendering',
    chapter: 'Chapter 3: Rendering Logic & Lists',
    chapterNumber: 3,
    title: '3.1 Conditional Rendering (Ternary, &&, Early Returns)',
    badge: 'Core Pattern',
    summary: 'Show or hide elements dynamically based on user state, login status, or data availability.',
    concept: `
### 3 Ways to Conditionally Render in React:
1. **Logical AND (\`&&\`)**: \`{isLoggedIn && <Dashboard />}\`
   - If condition is true, renders the element; if false, renders nothing.
2. **Ternary Operator (\`? :\`)**: \`{status === "active" ? <GreenDot /> : <GreyDot />}\`
   - Good for choosing between two alternative elements.
3. **Early Return**:
   \`\`\`jsx
   if (isLoading) return <LoadingSpinner />;
   return <MainContent />;
   \`\`\`
    `,
    challenge: 'Add a 3rd role option: "Guest". If guest, show a banner saying "Please sign in to edit records!"',
    starterCode: `function App() {
  const [isLoggedIn, setIsLoggedIn] = useState(true);
  const [role, setRole] = useState("admin"); // 'admin' | 'student'
  const [notification, setNotification] = useState("Midterm results are now published!");

  console.log("Rendering Conditional UI with role:", role, "isLoggedIn:", isLoggedIn);

  return (
    <div className="p-6 max-w-md mx-auto bg-slate-900 border border-slate-800 rounded-2xl shadow-xl text-white font-sans">
      <div className="flex items-center justify-between pb-3 border-b border-slate-800 mb-4">
        <h2 className="text-lg font-bold text-slate-100">Conditional UI 🔀</h2>
        <button 
          onClick={() => setIsLoggedIn(!isLoggedIn)}
          className="text-xs px-3 py-1 bg-slate-800 hover:bg-slate-700 rounded-lg text-slate-300 border border-slate-700"
        >
          {isLoggedIn ? "Log Out" : "Log In"}
        </button>
      </div>

      {/* 1. Logical && Short-circuit */}
      {notification && (
        <div className="mb-4 p-3 bg-cyan-950/40 border border-cyan-800/60 rounded-xl flex items-center justify-between text-xs text-cyan-200">
          <span>📢 {notification}</span>
          <button onClick={() => setNotification("")} className="text-cyan-400 font-bold ml-2">✕</button>
        </div>
      )}

      {/* 2. Ternary Operator */}
      {!isLoggedIn ? (
        <div className="p-8 text-center bg-slate-800/40 rounded-xl border border-slate-800">
          <p className="text-3xl mb-2">🔒</p>
          <h3 className="font-bold text-slate-200">Please Sign In</h3>
          <p className="text-xs text-slate-400 mt-1 mb-4">You must be authenticated to view marks.</p>
          <button 
            onClick={() => setIsLoggedIn(true)}
            className="px-4 py-2 bg-cyan-500 text-slate-950 font-bold rounded-lg text-xs"
          >
            Sign In Now
          </button>
        </div>
      ) : (
        <div className="space-y-4">
          <div className="p-4 bg-slate-800/80 rounded-xl border border-slate-700/60">
            <div className="flex items-center justify-between mb-3">
              <span className="text-xs text-slate-400">Current Role:</span>
              <div className="flex gap-1">
                <button 
                  onClick={() => setRole("admin")}
                  className={\`px-2.5 py-1 text-xs rounded-lg font-medium transition \${role === 'admin' ? 'bg-cyan-500 text-slate-950 font-bold' : 'bg-slate-700 text-slate-300'}\`}
                >
                  Admin
                </button>
                <button 
                  onClick={() => setRole("student")}
                  className={\`px-2.5 py-1 text-xs rounded-lg font-medium transition \${role === 'student' ? 'bg-cyan-500 text-slate-950 font-bold' : 'bg-slate-700 text-slate-300'}\`}
                >
                  Student
                </button>
              </div>
            </div>

            {/* Role-based conditional view */}
            {role === "admin" ? (
              <div className="p-3 bg-amber-500/10 border border-amber-500/30 rounded-lg text-xs text-amber-300">
                ⚡ <strong>Admin View:</strong> You have full permission to add marks, modify student records, and export reports.
              </div>
            ) : (
              <div className="p-3 bg-blue-500/10 border border-blue-500/30 rounded-lg text-xs text-blue-300">
                🎓 <strong>Student View:</strong> Read-only access. You can view your grades and attendance history.
              </div>
            )}
          </div>
        </div>
      )}
    </div>
  );
}`,
    hint: 'Add a third role button for "guest", and use a ternary or helper function to render the guest banner!',
    solution: `// In your role checker:
{role === 'guest' ? (
  <div className="p-3 bg-purple-500/10 border border-purple-500/30 rounded-lg text-xs text-purple-300">
    👋 Guest view. Please register!
  </div>
) : role === 'admin' ? (
  <div>Admin content</div>
) : (
  <div>Member content</div>
)}`
  },
  {
    id: '3-2-lists-and-keys',
    chapter: 'Chapter 3: Rendering Logic & Lists',
    chapterNumber: 3,
    title: '3.2 Rendering Lists & The "key" Prop',
    badge: 'Critical Rule',
    summary: 'Transform arrays of data into UI elements using .map(), and understand why stable keys matter.',
    concept: `
### Rendering Arrays with \`.map()\`:
\`\`\`jsx
{students.map(student => (
  <StudentCard key={student.id} student={student} />
))}
\`\`\`
### Why is the \`key\` Prop Required?
React uses keys to identify which items have changed, been added, or been removed.
- Keys must be **unique** among sibling elements.
- **Why NOT array indexes?**: Using \`index\` as a key causes visual bugs, input value corruption, and poor performance when items are sorted, deleted, or inserted at the top. Always use stable IDs!
    `,
    challenge: 'Add a "Delete Student" button (✕) next to each item that filters the list: students.filter(s => s.id !== student.id)!',
    starterCode: `function App() {
  const [students, setStudents] = useState([
    { id: 101, rollNo: "CS101", name: "Aarav Sharma", department: "Computer Science", marks: 88 },
    { id: 102, rollNo: "CS102", name: "Diya Patel", department: "Computer Science", marks: 94 },
    { id: 103, rollNo: "IT101", name: "Rohan Gupta", department: "Information Tech", marks: 76 },
    { id: 104, rollNo: "EC101", name: "Sneha Rao", department: "Electronics", marks: 82 }
  ]);

  const [newRoll, setNewRoll] = useState("");
  const [newName, setNewName] = useState("");

  const handleAddStudent = (e) => {
    e.preventDefault();
    if (!newName.trim() || !newRoll.trim()) return;

    const newStudent = {
      id: Date.now(), // Stable unique ID
      rollNo: newRoll,
      name: newName,
      department: "Computer Science",
      marks: 75
    };

    console.log("Added student with stable key ID:", newStudent.id);
    setStudents([newStudent, ...students]);
    setNewRoll("");
    setNewName("");
  };

  return (
    <div className="p-6 max-w-md mx-auto bg-slate-900 border border-slate-800 rounded-2xl shadow-xl text-white font-sans">
      <div className="flex items-center justify-between mb-4">
        <h2 className="text-xl font-bold text-slate-100">Student List (.map) 📋</h2>
        <span className="text-xs px-2.5 py-1 bg-cyan-500/20 text-cyan-300 rounded-full font-bold">
          {students.length} Students
        </span>
      </div>

      <form onSubmit={handleAddStudent} className="flex gap-2 mb-4">
        <input 
          type="text"
          value={newRoll}
          onChange={(e) => setNewRoll(e.target.value)}
          placeholder="Roll No"
          className="w-24 px-3 py-2 bg-slate-800 border border-slate-700 rounded-xl text-xs text-white"
        />
        <input 
          type="text"
          value={newName}
          onChange={(e) => setNewName(e.target.value)}
          placeholder="Student Name"
          className="flex-1 px-3 py-2 bg-slate-800 border border-slate-700 rounded-xl text-xs text-white"
        />
        <button 
          type="submit"
          className="px-4 py-2 bg-cyan-500 hover:bg-cyan-400 text-slate-950 font-bold rounded-xl text-xs transition"
        >
          Add +
        </button>
      </form>

      {/* Rendering list with unique key */}
      <div className="space-y-2">
        {students.map((student) => (
          <div 
            key={student.id} 
            className="p-3 bg-slate-800/80 rounded-xl border border-slate-700/80 flex items-center justify-between text-xs"
          >
            <div>
              <span className="font-mono text-cyan-400 text-[10px] bg-slate-900 px-1.5 py-0.5 rounded">
                {student.rollNo}
              </span>
              <span className="font-bold text-slate-200 ml-2">{student.name}</span>
              <p className="text-[10px] text-slate-400 mt-0.5">{student.department}</p>
            </div>
            <div className="text-right">
              <span className="font-mono font-bold text-emerald-400">{student.marks}%</span>
            </div>
          </div>
        ))}
      </div>
    </div>
  );
}`,
    hint: 'Add button: <button onClick={() => setStudents(students.filter(s => s.id !== student.id))} className="text-rose-400 ml-2">✕</button>',
    solution: `// In each student row:
<button 
  onClick={() => setStudents(students.filter(s => s.id !== student.id))}
  className="text-xs text-rose-400 hover:text-rose-300 ml-2"
>
  ✕
</button>`
  },
  {
    id: '3-3-lifting-state-up',
    chapter: 'Chapter 3: Rendering Logic & Lists',
    chapterNumber: 3,
    title: '3.3 Lifting State Up (Sibling Communication)',
    badge: 'Architecture',
    summary: 'Coordinate state between two sibling components by lifting it to their closest common parent.',
    concept: `
### What is Lifting State Up?
In React, sibling components cannot pass data directly to each other sideways.
Instead:
1. Lift the shared state up into their **closest common parent component**.
2. Pass the state value down as a **prop** to both children.
3. Pass a **callback function** down to the child that needs to trigger updates!
This pattern directly powers Question 1 of your assignment!
    `,
    challenge: 'Add a display card below showing whether the temperature is "Cold (< 10°C)", "Pleasant (10-25°C)", or "Hot (> 25°C)"!',
    starterCode: `// Sibling 1: Celsius Input
function CelsiusInput({ value, onChange }) {
  return (
    <div className="p-3 bg-slate-800/70 rounded-xl border border-slate-700/60">
      <label className="text-xs text-slate-400 font-semibold block mb-1">Celsius (°C)</label>
      <input 
        type="number"
        value={value}
        onChange={(e) => onChange(Number(e.target.value))}
        className="w-full text-xl font-bold font-mono bg-slate-900 border border-slate-700 rounded-lg p-2 text-cyan-400"
      />
    </div>
  );
}

// Sibling 2: Fahrenheit Input
function FahrenheitInput({ value, onChange }) {
  const handleChange = (e) => {
    const f = Number(e.target.value);
    const c = Math.round(((f - 32) * 5) / 9);
    onChange(c);
  };

  const fahrenheitValue = Math.round((value * 9) / 5 + 32);

  return (
    <div className="p-3 bg-slate-800/70 rounded-xl border border-slate-700/60">
      <label className="text-xs text-slate-400 font-semibold block mb-1">Fahrenheit (°F)</label>
      <input 
        type="number"
        value={fahrenheitValue}
        onChange={handleChange}
        className="w-full text-xl font-bold font-mono bg-slate-900 border border-slate-700 rounded-lg p-2 text-amber-400"
      />
    </div>
  );
}

// Common Parent: Owns the single source of truth
function App() {
  const [celsius, setCelsius] = useState(25);

  console.log("Shared State in Parent App:", celsius);

  return (
    <div className="p-6 max-w-md mx-auto bg-slate-900 border border-slate-800 rounded-2xl shadow-xl text-white font-sans">
      <h2 className="text-xl font-bold mb-1">Lifting State Up 🌡️</h2>
      <p className="text-xs text-slate-400 mb-4">Edit either box: both stay synchronized through the common parent!</p>

      <div className="grid grid-cols-2 gap-3 mb-4">
        <CelsiusInput value={celsius} onChange={setCelsius} />
        <FahrenheitInput value={celsius} onChange={setCelsius} />
      </div>

      <div className="p-3 bg-slate-800/50 rounded-xl border border-slate-700/50 flex items-center justify-between text-xs">
        <span className="text-slate-400">Water State at {celsius}°C:</span>
        <span className="font-bold px-3 py-1 rounded-full bg-cyan-500/20 text-cyan-300">
          {celsius <= 0 ? "🧊 Ice (Solid)" : celsius >= 100 ? "💨 Steam (Gas)" : "💧 Liquid Water"}
        </span>
      </div>
    </div>
  );
}`,
    hint: 'Use a ternary: {celsius < 10 ? "Cold" : celsius <= 25 ? "Pleasant" : "Hot"}',
    solution: `// Comfort indicator:
<div className="mt-2 text-xs text-amber-300">
  {celsius < 10 ? "🥶 Cold" : celsius <= 25 ? "🌤️ Pleasant" : "🔥 Hot"}
</div>`
  }
];

