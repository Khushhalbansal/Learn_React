export const CHAPTER_6_ASSIGNMENTS = [
  {
    id: '6-1-assignment-q1',
    chapter: 'Chapter 6: University Assignments',
    chapterNumber: 6,
    title: 'Assignment Q1: Student Marks Manager (Parent-Child Communication)',
    badge: 'Assignment 1',
    summary: 'Implement parent App and child Student component with callback functions, props, and "Add 5 Marks" button.',
    concept: `
### Assignment Question 1 Requirements:
1. **Parent Component (\`App\`)**: Owns state for student marks (\`const [marks, setMarks] = useState(75)\`).
2. **Child Component (\`Student\`)**: Receives \`name\`, \`marks\`, and an \`onUpdateMarks\` callback function via **props**.
3. **Child-to-Parent Communication**:
   - The child component cannot modify parent state directly.
   - When the **"Add 5 Marks"** button is clicked, the child calls: \`onUpdateMarks(marks + 5)\`.
   - The parent receives this event and updates its own state (\`setMarks\`), causing the entire UI to update!
4. **How Props, State & Callbacks Facilitate Communication**:
   - **Props** flow data *downward* (Parent ➔ Child).
   - **State** manages internal component memory.
   - **Callback functions** passed as props allow data to flow *upward* (Child ➔ Parent).
    `,
    challenge: 'Add a "Deduct 2 Marks" button in the Student child component that calls onUpdateMarks(marks - 2)!',
    starterCode: `// Child Component: Student
function Student({ name, marks, rollNo, onUpdateMarks }) {
  console.log("Child [Student] rendered! Marks:", marks);

  const handleAddMarks = () => {
    const newMarks = marks + 5;
    console.log(\`Child calling parent callback: onUpdateMarks(\${newMarks})\`);
    onUpdateMarks(newMarks); // Notify parent!
  };

  return (
    <div className="p-5 bg-slate-800/90 rounded-xl border border-slate-700/80 shadow-lg">
      <div className="flex items-center justify-between mb-3">
        <div>
          <span className="text-[10px] font-mono text-cyan-400 bg-cyan-950/60 px-2 py-0.5 rounded border border-cyan-800">
            {rollNo}
          </span>
          <h3 className="text-lg font-bold text-slate-100 mt-1">{name}</h3>
        </div>
        <div className="text-right">
          <span className="text-xs text-slate-400 block">Child's View</span>
          <span className="text-2xl font-black text-emerald-400 font-mono">{marks}/100</span>
        </div>
      </div>

      <div className="mt-4 pt-3 border-t border-slate-700/60 flex gap-2">
        <button
          onClick={handleAddMarks}
          className="flex-1 py-2 px-4 bg-gradient-to-r from-emerald-500 to-teal-600 hover:from-emerald-400 hover:to-teal-500 text-slate-950 font-bold rounded-lg text-xs transition shadow-md active:scale-95"
        >
          ➕ Add 5 Marks (Child ➔ Parent)
        </button>
      </div>
    </div>
  );
}

// Parent Component: App
function App() {
  const [studentName] = useState("Aarav Sharma");
  const [rollNo] = useState("CS2026-042");
  const [marks, setMarks] = useState(80);
  const [updateHistory, setUpdateHistory] = useState([]);

  console.log("Parent [App] rendered! Current marks:", marks);

  // Callback function provided to child
  const handleMarksChange = (newMarks) => {
    const previous = marks;
    setMarks(newMarks);
    setUpdateHistory(prev => [
      \`Marks changed from \${previous} to \${newMarks} at \${new Date().toLocaleTimeString()}\`,
      ...prev
    ]);
  };

  return (
    <div className="p-6 max-w-lg mx-auto bg-slate-900 border border-slate-800 rounded-2xl shadow-2xl text-white font-sans">
      <div className="mb-5 pb-3 border-b border-slate-800">
        <span className="px-2.5 py-0.5 text-[10px] font-bold uppercase tracking-wider bg-cyan-500/10 text-cyan-400 border border-cyan-500/30 rounded">
          Assignment Question 1
        </span>
        <h2 className="text-xl font-bold text-slate-100 mt-1">Student Marks Management 🎓</h2>
        <p className="text-xs text-slate-400 mt-0.5">Parent-Child bidirectional communication via props & callback</p>
      </div>

      {/* Parent component display of current marks */}
      <div className="mb-4 p-4 bg-slate-950/70 rounded-xl border border-cyan-800/40 flex items-center justify-between">
        <div>
          <span className="text-xs text-slate-400 uppercase tracking-widest font-semibold block">Parent Component State</span>
          <p className="text-xs text-slate-300 mt-0.5">Updated automatically via callback:</p>
        </div>
        <div className="text-right">
          <span className="text-3xl font-black text-cyan-400 font-mono">{marks}</span>
          <span className="text-xs text-slate-400 ml-1">pts</span>
        </div>
      </div>

      {/* Child Component receiving props and callback */}
      <div className="mb-4">
        <label className="text-xs text-slate-400 font-semibold uppercase tracking-wider block mb-2">
          Rendered Child Component &lt;Student /&gt;
        </label>
        <Student 
          name={studentName}
          rollNo={rollNo}
          marks={marks}
          onUpdateMarks={handleMarksChange}
        />
      </div>

      {/* Update Log in Parent */}
      <div className="p-3 bg-slate-950/50 rounded-xl border border-slate-800/80">
        <span className="text-[11px] font-bold text-slate-400 uppercase tracking-wider block mb-1">
          Notification Log (Received in Parent)
        </span>
        {updateHistory.length === 0 ? (
          <p className="text-xs text-slate-500 italic">No updates triggered yet. Click "Add 5 Marks" above!</p>
        ) : (
          <div className="space-y-1 max-h-32 overflow-y-auto">
            {updateHistory.map((item, i) => (
              <p key={i} className="text-[11px] font-mono text-emerald-400">
                ✓ {item}
              </p>
            ))}
          </div>
        )}
      </div>
    </div>
  );
}`,
    hint: 'Add a button in Student that calls onUpdateMarks(marks - 2)!',
    solution: `// In Student component:
<button
  onClick={() => onUpdateMarks(marks - 2)}
  className="py-2 px-4 bg-rose-600 hover:bg-rose-500 text-white font-bold rounded-lg text-xs transition"
>
  ➖ Deduct 2 Marks
</button>`
  },
  {
    id: '6-2-assignment-q2',
    chapter: 'Chapter 6: University Assignments',
    chapterNumber: 6,
    title: 'Assignment Q2: Django MVT Architecture Simulator',
    badge: 'Assignment 2',
    summary: 'Interactive simulation and explanation of Django MVT (Model, View, Template) & ORM.',
    concept: `
### Assignment Question 2 Requirements:
1. **Model (\`models.py\`)**:
   - Fields: \`roll_no\` (CharField), \`name\` (CharField), \`department\` (CharField), \`marks\` (IntegerField).
   - Configured via Django ORM to persist to SQL database.
2. **View (\`views.py\`)**:
   - Queries ORM: \`students = Student.objects.all()\`.
   - Renders template: \`render(request, 'student_list.html', {'students': students})\`.
3. **Template (\`student_list.html\`)**:
   - HTML table displaying student records with Django Template Language: \`{% for s in students %} ... {% endfor %}\`.
4. **URL Routing (\`urls.py\`)**:
   - Maps URL path \`path('students/', views.student_list_view, name='student_list')\`.
    `,
    challenge: 'Switch between the Model, View, and Template tabs below to explore the Django MVT request cycle!',
    starterCode: `function App() {
  const [activeMvtTab, setActiveMvtTab] = useState("model"); // 'model' | 'view' | 'template' | 'output'

  const sampleStudents = [
    { roll_no: "CS101", name: "Aarav Sharma", department: "Computer Science", marks: 88 },
    { roll_no: "CS102", name: "Diya Patel", department: "Computer Science", marks: 94 },
    { roll_no: "IT101", name: "Rohan Gupta", department: "Information Tech", marks: 76 }
  ];

  return (
    <div className="p-6 max-w-lg mx-auto bg-slate-900 border border-slate-800 rounded-2xl shadow-2xl text-white font-sans">
      <div className="mb-4 pb-3 border-b border-slate-800">
        <span className="px-2.5 py-0.5 text-[10px] font-bold uppercase tracking-wider bg-cyan-500/10 text-cyan-400 border border-cyan-500/30 rounded">
          Assignment Question 2
        </span>
        <h2 className="text-xl font-bold text-slate-100 mt-1">Django MVT Architecture 🐍</h2>
        <p className="text-xs text-slate-400 mt-0.5">Model - View - Template request-response processing cycle</p>
      </div>

      {/* MVT Tab Switcher */}
      <div className="flex gap-1 bg-slate-950 p-1 rounded-xl border border-slate-800 mb-4 text-xs font-semibold">
        {['model', 'view', 'template', 'output'].map(tab => (
          <button
            key={tab}
            onClick={() => setActiveMvtTab(tab)}
            className={\`flex-1 py-1.5 rounded-lg capitalize transition \${
              activeMvtTab === tab ? 'bg-cyan-500 text-slate-950 font-bold shadow' : 'text-slate-400 hover:text-slate-200'
            }\`}
          >
            {tab}
          </button>
        ))}
      </div>

      {/* Code Display for each MVT layer */}
      {activeMvtTab === 'model' && (
        <div className="p-4 bg-slate-950 rounded-xl border border-slate-800 font-mono text-xs space-y-1">
          <p className="text-slate-500"># models.py - Django ORM</p>
          <p className="text-blue-400">from django.db import models</p>
          <p className="text-purple-400 mt-2">class Student(models.Model):</p>
          <p className="pl-4">roll_no = models.CharField(max_length=20, unique=True)</p>
          <p className="pl-4">name = models.CharField(max_length=100)</p>
          <p className="pl-4">department = models.CharField(max_length=50)</p>
          <p className="pl-4">marks = models.IntegerField()</p>
        </div>
      )}

      {activeMvtTab === 'view' && (
        <div className="p-4 bg-slate-950 rounded-xl border border-slate-800 font-mono text-xs space-y-1">
          <p className="text-slate-500"># views.py - Request Processing</p>
          <p className="text-blue-400">from django.shortcuts import render</p>
          <p className="text-blue-400">from .models import Student</p>
          <p className="text-purple-400 mt-2">def student_list_view(request):</p>
          <p className="pl-4 text-emerald-400">students = Student.objects.all()</p>
          <p className="pl-4">return render(request, 'student_list.html', {'students': students})</p>
        </div>
      )}

      {activeMvtTab === 'template' && (
        <div className="p-4 bg-slate-950 rounded-xl border border-slate-800 font-mono text-xs space-y-1">
          <p className="text-slate-500">&lt;!-- student_list.html - Django Template --&gt;</p>
          <p className="text-cyan-400">&lt;table class="student-table"&gt;</p>
          <p className="pl-4 text-amber-300">{"{% for student in students %}"}</p>
          <p className="pl-8">&lt;tr&gt;&lt;td&gt;{"{{ student.roll_no }}"}&lt;/td&gt;&lt;td&gt;{"{{ student.name }}"}&lt;/td&gt;&lt;/tr&gt;</p>
          <p className="pl-4 text-amber-300">{"{% endfor %}"}</p>
          <p className="text-cyan-400">&lt;/table&gt;</p>
        </div>
      )}

      {activeMvtTab === 'output' && (
        <div className="p-4 bg-slate-800/80 rounded-xl border border-slate-700">
          <h4 className="text-xs uppercase tracking-wider text-slate-400 font-bold mb-2">Simulated Rendered HTML Table:</h4>
          <table className="w-full text-xs text-left">
            <thead>
              <tr className="border-b border-slate-700 text-slate-400">
                <th className="pb-1">Roll No</th>
                <th className="pb-1">Name</th>
                <th className="pb-1">Department</th>
                <th className="pb-1 text-right">Marks</th>
              </tr>
            </thead>
            <tbody className="divide-y divide-slate-800">
              {sampleStudents.map(s => (
                <tr key={s.roll_no} className="hover:bg-slate-800/40">
                  <td className="py-1.5 font-mono text-cyan-400">{s.roll_no}</td>
                  <td className="py-1.5 font-bold">{s.name}</td>
                  <td className="py-1.5 text-slate-300">{s.department}</td>
                  <td className="py-1.5 text-right font-mono text-emerald-400 font-bold">{s.marks}%</td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      )}
    </div>
  );
}`,
    hint: 'Look through all 4 tabs to see how Django ORM models connect to views, templates, and final HTML output!',
    solution: `// Django MVT cycle:
// 1. Model defines data.
// 2. View fetches data with ORM.
// 3. Template renders HTML.`
  },
  {
    id: '6-3-assignment-q3',
    chapter: 'Chapter 6: University Assignments',
    chapterNumber: 6,
    title: 'Assignment Q3: 100+ Students Dashboard (React.memo, useMemo, Lifecycle)',
    badge: 'Assignment 3',
    summary: 'High-performance dashboard with 100 student records, search, filter, React.memo(), useMemo(), and useEffect() cleanup.',
    concept: `
### Assignment Question 3 Requirements:
1. **100+ Records**: Array of 100 realistic student records with roll numbers, names, departments, and marks.
2. **\`React.memo()\`**:
   - Wraps child component \`StudentRow\`.
   - Prevents the 99 unaffected rows from re-rendering when marks change or when the timer ticks!
3. **\`useMemo()\`**:
   - Caches the filtered and sorted list of 100 students:
   \`const filteredStudents = useMemo(() => { ... }, [students, searchTerm, selectedDept]);\`
   - Skips expensive filtering across 100 records on unrelated re-renders.
4. **Lifecycle & \`useEffect()\` Cleanup**:
   - Starts an attendance session ticker on mount.
   - Cleans it up using \`return () => clearInterval(timerId);\` on unmount to prevent memory leaks.
5. **How to Determine Performance Improvements**:
   - Render count logging in child components.
   - Using \`console.time("Filter")\` and \`console.timeEnd("Filter")\`.
   - React DevTools Profiler flame graphs.
    `,
    challenge: 'Toggle the department filter between "All", "Computer Science", and "Information Tech" to see useMemo re-evaluate only when needed!',
    starterCode: `// Generate 100 student records
const INITIAL_100_STUDENTS = Array.from({ length: 100 }, (_, i) => {
  const depts = ["Computer Science", "Information Tech", "Electronics", "Mechanical"];
  const names = ["Aarav", "Diya", "Rohan", "Sneha", "Vikram", "Ananya", "Kunal", "Pooja", "Arjun", "Ishaan", "Neha", "Rahul", "Priya", "Aditya", "Tanvi"];
  const surnames = ["Sharma", "Patel", "Gupta", "Rao", "Singh", "Iyer", "Verma", "Nair", "Reddy", "Mehta", "Joshi", "Chopra"];
  return {
    id: i + 1,
    roll_no: \`2026-\${String(i + 1).padStart(3, '0')}\`,
    name: \`\${names[i % names.length]} \${surnames[(i * 3) % surnames.length]}\`,
    department: depts[i % depts.length],
    marks: 60 + ((i * 7) % 41)
  };
});

// 1. React.memo optimization: Child component ONLY re-renders if its own props change!
const StudentRow = React.memo(function StudentRow({ student, onAddMarks }) {
  console.log(\`[React.memo] Rendering StudentRow: \${student.roll_no}\`);

  return (
    <div className="p-3 bg-slate-800/70 hover:bg-slate-800 rounded-xl border border-slate-700/60 flex items-center justify-between text-xs transition">
      <div className="flex items-center gap-3">
        <span className="font-mono text-cyan-400 bg-slate-900 px-2 py-0.5 rounded text-[11px] border border-slate-700">
          {student.roll_no}
        </span>
        <div>
          <span className="font-bold text-slate-100 block">{student.name}</span>
          <span className="text-[10px] text-slate-400">{student.department}</span>
        </div>
      </div>

      <div className="flex items-center gap-3">
        <span className="font-mono font-bold text-emerald-400 text-sm">
          {student.marks}%
        </span>
        <button
          onClick={() => onAddMarks(student.id)}
          className="px-2.5 py-1 bg-cyan-500 hover:bg-cyan-400 text-slate-950 font-bold rounded-lg text-[10px] transition active:scale-95"
          title="Add 1 mark"
        >
          +1 Mark
        </button>
      </div>
    </div>
  );
});

function App() {
  const [students, setStudents] = useState(INITIAL_100_STUDENTS);
  const [searchTerm, setSearchTerm] = useState("");
  const [selectedDept, setSelectedDept] = useState("All");
  const [liveSeconds, setLiveSeconds] = useState(0);

  // 2. Lifecycle with useEffect & cleanup function
  useEffect(() => {
    console.log("[MOUNT] Dashboard mounted. Starting live session ticker...");
    const timerId = setInterval(() => {
      setLiveSeconds(s => s + 1);
    }, 1000);

    // CLEANUP FUNCTION: Clears interval on unmount!
    return () => {
      console.log("[CLEANUP] Dashboard unmounting. Clearing interval timer:", timerId);
      clearInterval(timerId);
    };
  }, []);

  // 3. useCallback to maintain stable function reference for React.memo
  const handleAddMarks = useCallback((id) => {
    setStudents(prev => prev.map(s => s.id === id ? { ...s, marks: Math.min(100, s.marks + 1) } : s));
  }, []);

  // 4. useMemo to optimize expensive filtering/searching across 100 records
  const filteredStudents = useMemo(() => {
    console.time("⚡ Filter 100 Students (useMemo)");
    const query = searchTerm.toLowerCase();

    const result = students.filter(s => {
      const matchesSearch = s.name.toLowerCase().includes(query) || s.roll_no.toLowerCase().includes(query);
      const matchesDept = selectedDept === "All" || s.department === selectedDept;
      return matchesSearch && matchesDept;
    });

    console.timeEnd("⚡ Filter 100 Students (useMemo)");
    return result;
  }, [students, searchTerm, selectedDept]);

  return (
    <div className="p-6 max-w-xl mx-auto bg-slate-900 border border-slate-800 rounded-2xl shadow-2xl text-white font-sans">
      <div className="flex items-center justify-between mb-4 pb-3 border-b border-slate-800">
        <div>
          <span className="px-2.5 py-0.5 text-[10px] font-bold uppercase tracking-wider bg-cyan-500/10 text-cyan-400 border border-cyan-500/30 rounded">
            Assignment Question 3
          </span>
          <h2 className="text-xl font-bold text-slate-100 mt-1">100+ Students Dashboard 📊</h2>
          <p className="text-xs text-slate-400">Optimized with React.memo(), useMemo() & useEffect cleanup</p>
        </div>
        <div className="text-right">
          <span className="text-[10px] text-slate-400 block">Session Ticker (useEffect)</span>
          <span className="font-mono text-cyan-300 font-bold text-xs">⏱️ {liveSeconds}s active</span>
        </div>
      </div>

      <div className="grid grid-cols-1 sm:grid-cols-2 gap-2 mb-4">
        <input 
          type="text"
          value={searchTerm}
          onChange={(e) => setSearchTerm(e.target.value)}
          placeholder="Search by name or roll no..."
          className="px-3 py-2 bg-slate-800 border border-slate-700 rounded-xl text-xs text-white placeholder-slate-500 focus:outline-none focus:border-cyan-500"
        />

        <select
          value={selectedDept}
          onChange={(e) => setSelectedDept(e.target.value)}
          className="px-3 py-2 bg-slate-800 border border-slate-700 rounded-xl text-xs text-slate-300 focus:outline-none focus:border-cyan-500"
        >
          <option value="All">All Departments</option>
          <option value="Computer Science">Computer Science</option>
          <option value="Information Tech">Information Tech</option>
          <option value="Electronics">Electronics</option>
          <option value="Mechanical">Mechanical</option>
        </select>
      </div>

      <div className="p-3 bg-slate-950/70 rounded-xl border border-slate-800 flex items-center justify-between mb-4 text-xs">
        <span className="text-slate-400">
          Showing <strong className="text-cyan-400">{filteredStudents.length}</strong> of <strong>100</strong> students
        </span>
        <span className="text-[11px] text-emerald-400 font-mono">
          ✓ useMemo Active
        </span>
      </div>

      <div className="space-y-2 max-h-96 overflow-y-auto pr-1">
        {filteredStudents.length === 0 ? (
          <div className="p-8 text-center text-slate-500 text-xs">
            No student records match your search!
          </div>
        ) : (
          filteredStudents.map(student => (
            <StudentRow 
              key={student.id}
              student={student}
              onAddMarks={handleAddMarks}
            />
          ))
        )}
      </div>
    </div>
  );
}`,
    hint: 'Notice in console: as the session ticker updates every second, StudentRow components DO NOT re-render because of React.memo()!',
    solution: `// Complete Assignment 3 optimization:
// 1. React.memo prevents row re-renders.
// 2. useMemo caches search results across 100 items.
// 3. useEffect cleanup clears interval.`
  },
  {
    id: '6-4-assignment-q5',
    chapter: 'Chapter 6: University Assignments',
    chapterNumber: 6,
    title: 'Assignment Q5: REST API Integration (Full CRUD & CORS)',
    badge: 'Assignment 5',
    summary: 'Full CRUD REST API system with fetch(), loading states, error handling, form validation & CORS.',
    concept: `
### Assignment Question 5 Requirements:
1. **REST API Endpoints**:
   - \`GET /api/students/\`: Retrieve all student records.
   - \`POST /api/students/\`: Create a new student (validates roll_no & name).
   - \`PUT /api/students/:id/\`: Update student marks or department.
   - \`DELETE /api/students/:id/\`: Delete student record.
2. **React API States**:
   - \`isLoading\`: Loading spinner during network requests.
   - \`apiError\`: Catches network/validation errors and displays warning banner.
   - \`formValidation\`: Ensures fields are not empty before firing requests.
3. **CORS (Cross-Origin Resource Sharing)**:
   - When React runs on \`http://localhost:5173\` and Django runs on \`http://localhost:8000\`, browsers block cross-origin requests by default.
   - In Django: install \`django-cors-headers\`, add \`CorsMiddleware\` to \`MIDDLEWARE\`, and set \`CORS_ALLOWED_ORIGINS = ["http://localhost:5173"]\`.
    `,
    challenge: 'Add a new student using the form and observe the simulated POST request in the Network & Console tabs!',
    starterCode: `function App() {
  const [students, setStudents] = useState([]);
  const [isLoading, setIsLoading] = useState(false);
  const [apiError, setApiError] = useState(null);

  // Form State
  const [rollNo, setRollNo] = useState("");
  const [name, setName] = useState("");
  const [department, setDepartment] = useState("Computer Science");
  const [marks, setMarks] = useState(85);
  const [formError, setFormError] = useState("");

  // 1. Fetch Students (GET)
  const fetchStudents = async () => {
    setIsLoading(true);
    setApiError(null);
    try {
      console.log("[FETCH GET] Calling /api/students/...");
      const res = await fetch("/api/students/");
      if (!res.ok) throw new Error(\`HTTP \${res.status}: Failed to fetch student records\`);
      const data = await res.json();
      setStudents(data);
      console.log("[FETCH GET SUCCESS] Received", data.length, "students");
    } catch (err) {
      console.error("[FETCH GET ERROR]", err.message);
      setApiError(err.message);
    } finally {
      setIsLoading(false);
    }
  };

  useEffect(() => {
    fetchStudents();
  }, []);

  // 2. Create Student (POST)
  const handleAddStudent = async (e) => {
    e.preventDefault();
    setFormError("");

    if (!rollNo.trim()) {
      setFormError("Roll number is required!");
      return;
    }
    if (!name.trim()) {
      setFormError("Student name is required!");
      return;
    }

    setIsLoading(true);
    try {
      const payload = { roll_no: rollNo, name, department, marks: Number(marks) };
      console.log("[FETCH POST] Sending payload to /api/students/:", payload);

      const res = await fetch("/api/students/", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify(payload)
      });

      if (!res.ok) {
        const errData = await res.json();
        throw new Error(errData.error || "Failed to create student");
      }

      const created = await res.json();
      console.log("[FETCH POST SUCCESS] Created student ID:", created.id);
      setStudents([created, ...students]);
      setRollNo("");
      setName("");
    } catch (err) {
      setFormError(err.message);
    } finally {
      setIsLoading(false);
    }
  };

  // 3. Delete Student (DELETE)
  const handleDelete = async (id) => {
    if (!window.confirm("Are you sure you want to delete this record?")) return;
    try {
      console.log(\`[FETCH DELETE] Calling /api/students/\${id}/\`);
      const res = await fetch(\`/api/students/\${id}/\`, { method: "DELETE" });
      if (!res.ok) throw new Error("Delete failed");
      setStudents(students.filter(s => s.id !== id));
      console.log("[FETCH DELETE SUCCESS] Deleted ID:", id);
    } catch (err) {
      alert("Error deleting student: " + err.message);
    }
  };

  return (
    <div className="p-6 max-w-lg mx-auto bg-slate-900 border border-slate-800 rounded-2xl shadow-2xl text-white font-sans">
      <div className="flex items-center justify-between mb-4 pb-3 border-b border-slate-800">
        <div>
          <span className="px-2.5 py-0.5 text-[10px] font-bold uppercase tracking-wider bg-cyan-500/10 text-cyan-400 border border-cyan-500/30 rounded">
            Assignment Question 5
          </span>
          <h2 className="text-xl font-bold text-slate-100 mt-1">Student REST API Manager 🌐</h2>
          <p className="text-xs text-slate-400">Full CRUD: GET, POST, PUT, DELETE with fetch() & simulated Django</p>
        </div>
        <button
          onClick={fetchStudents}
          disabled={isLoading}
          className="p-2 bg-slate-800 hover:bg-slate-700 border border-slate-700 rounded-xl text-xs text-slate-300 transition"
        >
          🔄 Refresh
        </button>
      </div>

      {apiError && (
        <div className="mb-4 p-3 bg-rose-950/60 border border-rose-800 rounded-xl text-xs text-rose-300">
          ⚠️ <strong>API Error:</strong> {apiError}
        </div>
      )}

      {/* Add Student Form */}
      <form onSubmit={handleAddStudent} className="mb-5 p-4 bg-slate-950/70 border border-slate-800 rounded-xl space-y-3">
        <h3 className="text-xs font-bold text-slate-300 uppercase tracking-wider">
          Add New Student Record (POST)
        </h3>

        {formError && (
          <p className="text-rose-400 text-xs font-semibold">⚠️ {formError}</p>
        )}

        <div className="grid grid-cols-2 gap-2">
          <input
            type="text"
            value={rollNo}
            onChange={(e) => setRollNo(e.target.value)}
            placeholder="Roll No (e.g. CS105)"
            className="px-3 py-2 bg-slate-800 border border-slate-700 rounded-lg text-xs text-white"
          />
          <input
            type="text"
            value={name}
            onChange={(e) => setName(e.target.value)}
            placeholder="Student Name"
            className="px-3 py-2 bg-slate-800 border border-slate-700 rounded-lg text-xs text-white"
          />
        </div>

        <div className="grid grid-cols-2 gap-2">
          <select
            value={department}
            onChange={(e) => setDepartment(e.target.value)}
            className="px-3 py-2 bg-slate-800 border border-slate-700 rounded-lg text-xs text-slate-300"
          >
            <option value="Computer Science">Computer Science</option>
            <option value="Information Tech">Information Tech</option>
            <option value="Electronics">Electronics</option>
            <option value="Mechanical">Mechanical</option>
          </select>
          <input
            type="number"
            value={marks}
            onChange={(e) => setMarks(e.target.value)}
            min="0"
            max="100"
            placeholder="Marks"
            className="px-3 py-2 bg-slate-800 border border-slate-700 rounded-lg text-xs text-white"
          />
        </div>

        <button
          type="submit"
          disabled={isLoading}
          className="w-full py-2 bg-cyan-500 hover:bg-cyan-400 text-slate-950 font-bold rounded-lg text-xs transition active:scale-95 shadow"
        >
          {isLoading ? "Communicating with REST API..." : "Submit to REST API 🚀"}
        </button>
      </form>

      {/* Student List */}
      <div>
        <div className="flex items-center justify-between mb-2">
          <h3 className="text-xs font-bold text-slate-300 uppercase tracking-wider">
            Live Records ({students.length})
          </h3>
          {isLoading && <span className="text-[10px] text-cyan-400 animate-pulse">Loading data...</span>}
        </div>

        <div className="space-y-2 max-h-56 overflow-y-auto pr-1">
          {students.map(s => (
            <div key={s.id} className="p-3 bg-slate-800/80 rounded-xl border border-slate-700 flex items-center justify-between text-xs">
              <div>
                <div className="flex items-center gap-2">
                  <span className="font-mono text-cyan-400 text-[10px] bg-slate-900 px-1.5 py-0.5 rounded">
                    {s.roll_no}
                  </span>
                  <span className="font-bold text-slate-100">{s.name}</span>
                </div>
                <span className="text-[10px] text-slate-400">{s.department} • Marks: {s.marks}%</span>
              </div>
              <button
                onClick={() => handleDelete(s.id)}
                className="text-xs text-rose-400 hover:text-rose-300 p-1 font-bold"
                title="Delete from database"
              >
                ✕
              </button>
            </div>
          ))}
        </div>
      </div>
    </div>
  );
}`,
    hint: 'Look at the "Auto Visuals" -> "🌐 API & Network" tab to see real-time GET, POST, and DELETE calls captured with status codes!',
    solution: `// Complete REST API solution with:
// 1. GET /api/students/ on mount
// 2. POST /api/students/ with validation
// 3. DELETE /api/students/:id/
// 4. Loading state & error handling`
  }
];

