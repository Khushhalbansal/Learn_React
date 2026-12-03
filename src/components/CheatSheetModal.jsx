import React, { useState } from 'react';
import { X, Search, BookOpen, Sparkles, Check, Copy, GraduationCap } from 'lucide-react';

const TOPICS = [
  // ==========================================
  // ASSIGNMENT SPECIFIC THEORETICAL GUIDES
  // ==========================================
  {
    id: 'assignment-q1-theory',
    title: 'Assignment Q1: Props, State & Callback Communication',
    category: 'Assignment Q&A',
    content: [
      {
        rule: 'How Props Facilitate Communication (Parent ➔ Child)',
        detail: 'Props (properties) are read-only inputs passed from a parent component down to a child component. In Q1, the parent App passes name, rollNo, and current marks down to Student. The child reads these props to render the student information.'
      },
      {
        rule: 'How State Manages Component Memory',
        detail: 'State is local, mutable data owned by a component (e.g. const [marks, setMarks] = useState(80) in App). When state changes via setMarks, React automatically re-executes the component and updates the DOM.'
      },
      {
        rule: 'How Callback Functions Enable Child-to-Parent Communication',
        detail: 'React enforces unidirectional (downward) data flow; a child cannot directly modify parent state. To communicate changes back up, the parent passes a callback function (onUpdateMarks) as a prop. When the child\'s "Add 5 Marks" button is clicked, it invokes onUpdateMarks(marks + 5), notifying the parent to update its state!'
      }
    ]
  },
  {
    id: 'assignment-q2-theory',
    title: 'Assignment Q2: Django MVT Architecture & Request Processing',
    category: 'Assignment Q&A',
    content: [
      {
        rule: 'Model (M in MVT)',
        detail: 'Defines the database schema and business logic using Django ORM. For Q2: Student model has fields roll_no (CharField), name (CharField), department (CharField), and marks (IntegerField). Migrations map these to SQL database tables.'
      },
      {
        rule: 'View (V in MVT)',
        detail: 'Contains the request handling logic. It fetches data via Django ORM (Student.objects.all()), processes any parameters, and renders an HTML template or returns a JSON response.'
      },
      {
        rule: 'Template (T in MVT)',
        detail: 'The presentation layer (HTML file with Django Template Language syntax e.g. {% for s in students %}). In modern full-stack architectures (like Q5), React replaces Django templates as the frontend client!'
      },
      {
        rule: 'How a Request is Processed in Django',
        detail: '1. User sends HTTP request ➔ 2. urls.py matches URL pattern ➔ 3. Corresponding view function/class is executed ➔ 4. View queries the Model via ORM ➔ 5. Template is rendered with context data ➔ 6. HTTP response returned to browser.'
      }
    ]
  },
  {
    id: 'assignment-q3-theory',
    title: 'Assignment Q3: Verifying Performance Optimizations',
    category: 'Assignment Q&A',
    content: [
      {
        rule: 'Determining if React.memo() Improves Performance',
        detail: '1. Render Count Logging: Add console.log("StudentRow rendered", student.id). Without React.memo, updating 1 student causes all 100 rows to re-render. With React.memo, only the 1 modified row re-renders (99 skipped!).\n2. React DevTools Profiler: Records render cycles and highlights components with gray hatching labeled "Did not render".'
      },
      {
        rule: 'Determining if useMemo() Improves Performance',
        detail: 'Wrap the search/filter operation with console.time("filter") and console.timeEnd("filter"). When unrelated states update (like an active session timer), useMemo immediately returns the cached array in ~0.02ms instead of recalculating across 100+ items.'
      },
      {
        rule: 'Why useEffect Cleanup is Essential',
        detail: 'When components unmount or re-render, uncleaned intervals (setInterval) or event listeners continue running in memory. The cleanup function (return () => clearInterval(id)) cleanly tears down subscriptions and prevents memory leaks.'
      }
    ]
  },
  {
    id: 'assignment-q5-theory',
    title: 'Assignment Q5: REST APIs & CORS Configuration',
    category: 'Assignment Q&A',
    content: [
      {
        rule: 'REST Endpoints for Student Management',
        detail: 'GET /api/students/ (List all), POST /api/students/ (Create new), GET /api/students/:id/ (Detail), PUT/PATCH /api/students/:id/ (Update marks/dept), DELETE /api/students/:id/ (Delete).'
      },
      {
        rule: 'Handling Loading, Error & Validation States in React',
        detail: 'Maintain three dedicated state variables: const [isLoading, setIsLoading] = useState(false); const [error, setError] = useState(null); and formValidation state. Use try/catch/finally with fetch() to update these states gracefully.'
      },
      {
        rule: 'Why CORS Happens (Cross-Origin Resource Sharing)',
        detail: 'Browsers block requests when the frontend origin (http://localhost:5173) differs from backend origin (http://localhost:8000) in protocol, domain, or port. The browser sends an HTTP OPTIONS preflight request to verify if cross-origin access is permitted.'
      },
      {
        rule: 'Configuring CORS in Django REST Framework',
        detail: '1. pip install django-cors-headers\n2. In settings.py:\nINSTALLED_APPS = [ ..., "corsheaders" ]\nMIDDLEWARE = [ "corsheaders.middleware.CorsMiddleware", ... ]\nCORS_ALLOWED_ORIGINS = [ "http://localhost:5173", "http://localhost:3000" ]'
      }
    ]
  },

  // ==========================================
  // ALL HOOKS & LIFECYCLE REFERENCE
  // ==========================================
  {
    id: 'hooks-complete',
    title: 'Complete Hooks Reference (React 18 / 19)',
    category: 'Hooks',
    content: [
      { rule: 'useState(init)', detail: 'Component state memory. const [count, setCount] = useState(0). Triggers re-render when setter is called.' },
      { rule: 'useEffect(fn, [deps])', detail: 'Side effects (API fetch, timers, subscriptions). Runs after render. Optional return cleanup function destroys timers on unmount.' },
      { rule: 'React.memo(Component)', detail: 'Higher-Order Component. Prevents child re-renders if incoming props have shallow equality.' },
      { rule: 'useMemo(fn, [deps])', detail: 'Memoizes/caches the calculated result of expensive operations (filtering/sorting 100+ items).' },
      { rule: 'useCallback(fn, [deps])', detail: 'Memoizes the function reference itself. Prevents breaking React.memo when passing functions to children.' },
      { rule: 'useRef(initialValue)', detail: 'Holds mutable values across renders without re-rendering (.current) and references DOM nodes (e.g. input focus).' },
      { rule: 'useContext(Context)', detail: 'Consumes values from React.createContext() without prop-drilling through intermediate components.' },
      { rule: 'useReducer(reducer, init)', detail: 'Alternative to useState for complex state logic involving multiple sub-values or actions (dispatch({ type, payload })).' }
    ]
  },
  {
    id: 'lifecycle-phases',
    title: 'Component Lifecycle Phases',
    category: 'Lifecycle',
    content: [
      { rule: '1. Mounting Phase', detail: 'Component is instantiated and placed in the DOM. Functional component runs ➔ JSX converted to DOM ➔ useEffect(..., []) fires once.' },
      { rule: '2. Updating Phase', detail: 'State setter called or new props received ➔ Component re-executes ➔ Virtual DOM diffed ➔ Minimal DOM patches committed ➔ useEffect dependencies re-evaluated.' },
      { rule: '3. Unmounting Phase', detail: 'Component is removed from DOM ➔ useEffect cleanup function runs (return () => { clearInterval(...) }) ➔ Event listeners detached.' }
    ]
  }
];

export default function CheatSheetModal({ isOpen, onClose }) {
  const [searchTerm, setSearchTerm] = useState('');
  const [activeCategory, setActiveCategory] = useState('All');

  if (!isOpen) return null;

  const categories = ['All', 'Assignment Q&A', 'Hooks', 'Lifecycle'];

  const filteredTopics = TOPICS.filter(t => {
    if (activeCategory !== 'All' && t.category !== activeCategory) return false;
    if (searchTerm.trim()) {
      const q = searchTerm.toLowerCase();
      const titleMatch = t.title.toLowerCase().includes(q);
      const ruleMatch = t.content.some(c => c.rule.toLowerCase().includes(q) || c.detail.toLowerCase().includes(q));
      return titleMatch || ruleMatch;
    }
    return true;
  });

  return (
    <div className="fixed inset-0 z-50 bg-slate-950/80 backdrop-blur-sm flex items-center justify-center p-4">
      <div className="bg-slate-900 border border-slate-800 rounded-2xl w-full max-w-3xl max-h-[90vh] flex flex-col shadow-2xl overflow-hidden animate-fadeIn">
        {/* Header */}
        <div className="p-4 border-b border-slate-800 flex items-center justify-between">
          <div className="flex items-center gap-2">
            <GraduationCap className="w-5 h-5 text-cyan-400" />
            <div>
              <h3 className="font-bold text-slate-100 text-sm sm:text-base">
                Assignment Guide & React Reference Hub
              </h3>
              <p className="text-[11px] text-slate-400">Questions 1, 2, 3, 5 • All Hooks • Lifecycle • Django MVT & CORS</p>
            </div>
          </div>
          <button 
            onClick={onClose}
            className="p-1 text-slate-400 hover:text-slate-100 hover:bg-slate-800 rounded-lg transition"
          >
            <X className="w-5 h-5" />
          </button>
        </div>

        {/* Search & Categories Bar */}
        <div className="p-3 bg-slate-950/60 border-b border-slate-800 flex flex-col sm:flex-row gap-2 justify-between">
          <div className="relative flex-1">
            <Search className="w-4 h-4 text-slate-500 absolute left-3 top-2.5" />
            <input 
              type="text"
              value={searchTerm}
              onChange={(e) => setSearchTerm(e.target.value)}
              placeholder="Search assignment requirements, hooks, Django MVT, CORS..."
              className="w-full pl-9 pr-3 py-1.5 bg-slate-900 border border-slate-800 rounded-xl text-xs text-slate-200 placeholder-slate-500 focus:outline-none focus:border-cyan-500"
            />
          </div>

          <div className="flex gap-1 overflow-x-auto pb-1 sm:pb-0">
            {categories.map(cat => (
              <button
                key={cat}
                onClick={() => setActiveCategory(cat)}
                className={`px-3 py-1 text-xs rounded-lg font-medium transition whitespace-nowrap ${
                  activeCategory === cat 
                    ? 'bg-cyan-500 text-slate-950 font-bold' 
                    : 'bg-slate-800 text-slate-400 hover:text-slate-200'
                }`}
              >
                {cat}
              </button>
            ))}
          </div>
        </div>

        {/* Content Body */}
        <div className="flex-1 overflow-y-auto p-4 space-y-4">
          {filteredTopics.map(topic => (
            <div key={topic.id} className="p-4 bg-slate-950/50 rounded-xl border border-slate-800">
              <div className="flex items-center justify-between mb-3">
                <h4 className="font-bold text-xs sm:text-sm text-cyan-300">{topic.title}</h4>
                <span className="text-[10px] uppercase font-bold text-slate-400 px-2 py-0.5 rounded bg-slate-800 border border-slate-700">
                  {topic.category}
                </span>
              </div>
              <div className="space-y-2.5">
                {topic.content.map((item, idx) => (
                  <div key={idx} className="p-3 bg-slate-900/90 rounded-lg border border-slate-800/80 text-xs">
                    <p className="font-mono font-bold text-slate-100 text-[11px] mb-1">{item.rule}</p>
                    <p className="text-slate-300 font-sans leading-relaxed text-[11px] whitespace-pre-line">{item.detail}</p>
                  </div>
                ))}
              </div>
            </div>
          ))}
        </div>
      </div>
    </div>
  );
}
