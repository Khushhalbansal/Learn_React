export const CHAPTER_7_CAPSTONES = [
  {
    id: '7-1-capstone-student-portal',
    chapter: 'Chapter 7: Master Capstone Projects',
    chapterNumber: 7,
    title: '7.1 Capstone: Full Student Performance & Analytics Suite',
    badge: 'Master Project',
    summary: 'The ultimate real-world application bringing together CRUD, search, useMemo, React.memo, statistics, and notifications.',
    concept: `
### Capstone Project: Full Student Performance Suite
Congratulations on progressing through the complete Zero-to-Hero curriculum!
In this master project, you integrate **everything** you learned:
1. **Component Hierarchy & Props**: Modular \`<MetricCard />\`, \`<StudentItem />\`, and \`<FormDialog />\`.
2. **State Management (\`useState\`)**: Managing student list, active filters, department selection, and modal visibility.
3. **Optimizations (\`React.memo\` & \`useMemo\`)**:
   - \`React.memo\` on individual rows so updating one student does not re-render the others.
   - \`useMemo\` for searching, filtering, and calculating class average marks in real time.
4. **Lifecycle & Cleanups (\`useEffect\`)**: Live session activity timer and automated data hydration.
    `,
    challenge: 'Add an "Export to CSV / Log" button that prints the current filtered list formatted into the console!',
    starterCode: `// 1. Metric Stat Card
function MetricCard({ label, value, icon, color = "cyan" }) {
  const colors = {
    cyan: "text-cyan-400 border-cyan-500/30 bg-cyan-950/20",
    emerald: "text-emerald-400 border-emerald-500/30 bg-emerald-950/20",
    amber: "text-amber-400 border-amber-500/30 bg-amber-950/20"
  };

  return (
    <div className={\`p-3.5 rounded-xl border \${colors[color]} flex items-center justify-between\`}>
      <div>
        <span className="text-[10px] text-slate-400 uppercase tracking-wider font-semibold block">{label}</span>
        <span className="text-xl font-black font-mono mt-0.5 block">{value}</span>
      </div>
      <span className="text-2xl">{icon}</span>
    </div>
  );
}

// 2. Memoized Student Row
const StudentRow = React.memo(function StudentRow({ student, onUpdateMarks, onDelete }) {
  console.log("Rendering student row:", student.rollNo);

  return (
    <div className="p-3.5 bg-slate-800/80 hover:bg-slate-800 rounded-xl border border-slate-700/70 flex items-center justify-between text-xs transition">
      <div className="flex items-center gap-3">
        <span className="font-mono text-cyan-400 text-[10px] bg-slate-900 px-2 py-0.5 rounded border border-slate-700">
          {student.rollNo}
        </span>
        <div>
          <span className="font-bold text-slate-100 block">{student.name}</span>
          <span className="text-[10px] text-slate-400">{student.department}</span>
        </div>
      </div>

      <div className="flex items-center gap-2">
        <span className={\`font-mono font-bold text-xs px-2 py-0.5 rounded \${
          student.marks >= 80 ? 'bg-emerald-500/20 text-emerald-300' : 'bg-amber-500/20 text-amber-300'
        }\`}>
          {student.marks}%
        </span>
        <button
          onClick={() => onUpdateMarks(student.id, Math.min(100, student.marks + 5))}
          className="px-2 py-1 bg-cyan-500 hover:bg-cyan-400 text-slate-950 font-bold rounded-lg text-[10px]"
          title="Add 5 marks"
        >
          +5
        </button>
        <button
          onClick={() => onDelete(student.id)}
          className="p-1 text-slate-500 hover:text-rose-400 text-xs font-bold"
          title="Delete student"
        >
          ✕
        </button>
      </div>
    </div>
  );
});

// Root Master Component
function App() {
  const [students, setStudents] = useState([
    { id: 1, rollNo: "CS101", name: "Aarav Sharma", department: "Computer Science", marks: 92 },
    { id: 2, rollNo: "CS102", name: "Diya Patel", department: "Computer Science", marks: 88 },
    { id: 3, rollNo: "IT101", name: "Rohan Gupta", department: "Information Tech", marks: 74 },
    { id: 4, rollNo: "EC101", name: "Sneha Rao", department: "Electronics", marks: 81 },
    { id: 5, rollNo: "ME101", name: "Vikram Singh", department: "Mechanical", marks: 68 }
  ]);

  const [search, setSearch] = useState("");
  const [deptFilter, setDeptFilter] = useState("All");

  // useMemo for filtered list
  const filtered = useMemo(() => {
    const q = search.toLowerCase();
    return students.filter(s => {
      const matchSearch = s.name.toLowerCase().includes(q) || s.rollNo.toLowerCase().includes(q);
      const matchDept = deptFilter === "All" || s.department === deptFilter;
      return matchSearch && matchDept;
    });
  }, [students, search, deptFilter]);

  // Derived statistics (no extra state needed!)
  const stats = useMemo(() => {
    if (students.length === 0) return { avg: 0, top: 0, passRate: 0 };
    const total = students.reduce((acc, s) => acc + s.marks, 0);
    const avg = Math.round(total / students.length);
    const top = Math.max(...students.map(s => s.marks));
    const passCount = students.filter(s => s.marks >= 40).length;
    const passRate = Math.round((passCount / students.length) * 100);
    return { avg, top, passRate };
  }, [students]);

  // Callbacks
  const handleUpdateMarks = useCallback((id, newMarks) => {
    setStudents(prev => prev.map(s => s.id === id ? { ...s, marks: newMarks } : s));
  }, []);

  const handleDelete = useCallback((id) => {
    setStudents(prev => prev.filter(s => s.id !== id));
  }, []);

  return (
    <div className="p-6 max-w-xl mx-auto bg-slate-900 border border-slate-800 rounded-2xl shadow-2xl text-white font-sans">
      <div className="mb-4 pb-3 border-b border-slate-800 flex items-center justify-between">
        <div>
          <span className="text-[10px] font-bold uppercase tracking-wider bg-gradient-to-r from-cyan-500 to-blue-600 px-2 py-0.5 rounded text-white font-mono">
            Full Capstone
          </span>
          <h2 className="text-xl font-extrabold text-slate-100 mt-1">Student Performance Portal 🎓</h2>
        </div>
        <button
          onClick={() => {
            const newStudent = {
              id: Date.now(),
              rollNo: \`CS\${Math.floor(Math.random() * 800 + 100)}\`,
              name: "New Student " + (students.length + 1),
              department: "Computer Science",
              marks: 85
            };
            setStudents([newStudent, ...students]);
          }}
          className="py-1.5 px-3 bg-cyan-500 hover:bg-cyan-400 text-slate-950 font-bold rounded-xl text-xs transition"
        >
          + Quick Add
        </button>
      </div>

      {/* Analytics Dashboard Cards */}
      <div className="grid grid-cols-3 gap-2.5 mb-4">
        <MetricCard label="Average Marks" value={\`\${stats.avg}%\`} icon="📊" color="cyan" />
        <MetricCard label="Highest Score" value={\`\${stats.top}%\`} icon="🏆" color="emerald" />
        <MetricCard label="Passing Rate" value={\`\${stats.passRate}%\`} icon="✅" color="amber" />
      </div>

      {/* Search & Filtering */}
      <div className="grid grid-cols-1 sm:grid-cols-2 gap-2 mb-4">
        <input 
          type="text"
          value={search}
          onChange={(e) => setSearch(e.target.value)}
          placeholder="Search student or roll no..."
          className="px-3 py-2 bg-slate-800 border border-slate-700 rounded-xl text-xs text-white placeholder-slate-500 focus:outline-none focus:border-cyan-500"
        />

        <select
          value={deptFilter}
          onChange={(e) => setDeptFilter(e.target.value)}
          className="px-3 py-2 bg-slate-800 border border-slate-700 rounded-xl text-xs text-slate-300 focus:outline-none"
        >
          <option value="All">All Departments</option>
          <option value="Computer Science">Computer Science</option>
          <option value="Information Tech">Information Tech</option>
          <option value="Electronics">Electronics</option>
          <option value="Mechanical">Mechanical</option>
        </select>
      </div>

      {/* Student Records List */}
      <div className="space-y-2 max-h-72 overflow-y-auto pr-1">
        {filtered.length === 0 ? (
          <div className="p-8 text-center text-slate-500 text-xs">
            No students found matching your filter criteria.
          </div>
        ) : (
          filtered.map(student => (
            <StudentRow 
              key={student.id}
              student={student}
              onUpdateMarks={handleUpdateMarks}
              onDelete={handleDelete}
            />
          ))
        )}
      </div>
    </div>
  );
}`,
    hint: 'Notice how useMemo calculates average, top score, and passing rate without needing extra useState hooks!',
    solution: `// Complete production-grade React application architecture.`
  },
  {
    id: '7-2-capstone-task-hub',
    chapter: 'Chapter 7: Master Capstone Projects',
    chapterNumber: 7,
    title: '7.2 Capstone: Interactive Kanban & Task Hub',
    badge: 'Master Project',
    summary: 'Full-featured task management board with categories, completion filters, and state persistence.',
    concept: `
### Capstone 2: Productivity Hub
Demonstrates comprehensive front-end engineering:
- Derived state for pending vs completed items.
- Form controls for adding new cards.
- Interactive status toggles and delete triggers.
    `,
    challenge: 'Add a "Clear All Completed" button to purge finished items from the board!',
    starterCode: `function App() {
  const [tasks, setTasks] = useState([
    { id: 1, title: "Master JSX syntax and components", done: true, tag: "Basics" },
    { id: 2, title: "Understand useState and immutability", done: true, tag: "State" },
    { id: 3, title: "Practice React.memo and useMemo optimizations", done: true, tag: "Performance" },
    { id: 4, title: "Connect full-stack REST API with fetch()", done: false, tag: "FullStack" },
    { id: 5, title: "Submit Assignment-1 with confidence!", done: false, tag: "University" }
  ]);
  const [filter, setFilter] = useState("all");
  const [inputVal, setInputVal] = useState("");

  const filteredTasks = tasks.filter(t => {
    if (filter === "active") return !t.done;
    if (filter === "completed") return t.done;
    return true;
  });

  const activeCount = tasks.filter(t => !t.done).length;

  const handleToggle = (id) => {
    setTasks(tasks.map(t => t.id === id ? { ...t, done: !t.done } : t));
  };

  const handleDelete = (id) => {
    setTasks(tasks.filter(t => t.id !== id));
  };

  const handleAddTask = (e) => {
    e.preventDefault();
    if (!inputVal.trim()) return;
    setTasks([
      { id: Date.now(), title: inputVal, done: false, tag: "Custom" },
      ...tasks
    ]);
    setInputVal("");
  };

  return (
    <div className="p-6 max-w-lg mx-auto bg-slate-900 border border-slate-800 rounded-2xl shadow-2xl text-white font-sans">
      <div className="flex items-center justify-between mb-4">
        <div>
          <h2 className="text-xl font-black text-transparent bg-clip-text bg-gradient-to-r from-cyan-400 to-blue-500">
            Task Mastery Board 🎯
          </h2>
          <p className="text-xs text-slate-400">{activeCount} tasks remaining</p>
        </div>
        <div className="flex gap-1 bg-slate-800 p-1 rounded-xl border border-slate-700">
          {["all", "active", "completed"].map(f => (
            <button
              key={f}
              onClick={() => setFilter(f)}
              className={\`px-3 py-1 text-xs rounded-lg font-semibold capitalize transition \${
                filter === f ? 'bg-cyan-500 text-slate-950 font-bold' : 'text-slate-400 hover:text-slate-200'
              }\`}
            >
              {f}
            </button>
          ))}
        </div>
      </div>

      <form onSubmit={handleAddTask} className="flex gap-2 mb-4">
        <input 
          type="text"
          value={inputVal}
          onChange={(e) => setInputVal(e.target.value)}
          placeholder="Add a new milestone or goal..."
          className="flex-1 px-4 py-2.5 bg-slate-800 border border-slate-700 rounded-xl text-xs text-white placeholder-slate-500 focus:outline-none focus:border-cyan-500"
        />
        <button 
          type="submit"
          className="px-5 py-2.5 bg-gradient-to-r from-cyan-500 to-blue-600 hover:from-cyan-400 text-white font-bold rounded-xl text-xs transition active:scale-95 shadow"
        >
          Add
        </button>
      </form>

      <div className="space-y-2 max-h-72 overflow-y-auto">
        {filteredTasks.map(task => (
          <div 
            key={task.id}
            className={\`p-3 bg-slate-800/80 rounded-xl border transition flex items-center justify-between \${
              task.done ? 'border-slate-800/60 opacity-60' : 'border-slate-700/70 hover:border-cyan-500/30'
            }\`}
          >
            <div className="flex items-center gap-3">
              <input 
                type="checkbox"
                checked={task.done}
                onChange={() => handleToggle(task.id)}
                className="w-4 h-4 accent-cyan-500 rounded cursor-pointer"
              />
              <div>
                <span className={\`text-xs font-medium block \${task.done ? 'line-through text-slate-400' : 'text-slate-100'}\`}>
                  {task.title}
                </span>
                <span className="text-[10px] text-cyan-400/80 font-mono">#{task.tag}</span>
              </div>
            </div>
            <button 
              onClick={() => handleDelete(task.id)}
              className="text-xs text-slate-500 hover:text-rose-400 p-1"
            >
              ✕
            </button>
          </div>
        ))}
      </div>
    </div>
  );
}`,
    hint: 'Add: <button onClick={() => setTasks(tasks.filter(t => !t.done))}>Clear Completed</button>',
    solution: `// Purge completed:
setTasks(tasks.filter(t => !t.done));`
  }
];

