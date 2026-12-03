export const CHAPTER_4_EFFECTS_LIFECYCLE = [
  {
    id: '4-1-useeffect-basics',
    chapter: 'Chapter 4: Side Effects & Lifecycle',
    chapterNumber: 4,
    title: '4.1 Side Effects with useEffect',
    badge: 'Essential Hook',
    summary: 'Coordinate external systems like timers, API calls, and browser title updates.',
    concept: `
### What is a Side Effect?
A side effect is anything outside of rendering JSX (e.g. fetching data, setting timers, mutating document.title, subscriptions).
\`\`\`jsx
useEffect(() => {
  document.title = \`Count: \${count}\`;
}, [count]);
\`\`\`
### Dependency Array Rules:
1. **Empty array \`[]\`**: Runs **only once** when the component first mounts.
2. **With dependencies \`[count]\`**: Runs on mount AND whenever \`count\` changes.
3. **No array**: Runs after **every single render** (Caution: can trigger infinite loops!).
    `,
    challenge: 'Update document.title inside useEffect whenever count changes: document.title = `Count: ${count}`!',
    starterCode: `function App() {
  const [count, setCount] = useState(0);
  const [multiplier, setMultiplier] = useState(1);

  // useEffect triggers when count or multiplier changes
  useEffect(() => {
    console.log("[EFFECT FIRED] count:", count, "multiplier:", multiplier);
    document.title = \`Count: \${count * multiplier}\`;
  }, [count, multiplier]); // Dependency array

  return (
    <div className="p-6 max-w-md mx-auto bg-slate-900 border border-slate-800 rounded-2xl shadow-xl text-white font-sans text-center">
      <h2 className="text-xl font-bold mb-1">useEffect Hook ⚡</h2>
      <p className="text-xs text-slate-400 mb-4">Check console to see when the effect executes</p>

      <div className="p-4 bg-slate-800/80 rounded-2xl border border-slate-700/60 mb-4">
        <span className="text-xs text-slate-400 block mb-1">Calculated Total</span>
        <div className="text-5xl font-black font-mono text-cyan-400">{count * multiplier}</div>
      </div>

      <div className="flex gap-2 justify-center mb-3">
        <button
          onClick={() => setCount(c => c + 1)}
          className="py-2.5 px-4 bg-cyan-500 hover:bg-cyan-400 text-slate-950 font-bold rounded-xl text-xs transition"
        >
          Count (+1)
        </button>
        <button
          onClick={() => setMultiplier(m => m + 1)}
          className="py-2.5 px-4 bg-slate-800 hover:bg-slate-700 border border-slate-700 font-bold rounded-xl text-xs transition"
        >
          Multiplier ({multiplier}x)
        </button>
      </div>
    </div>
  );
}`,
    hint: 'Look at the browser tab title or console log to see useEffect running!',
    solution: `// useEffect with dependencies:
useEffect(() => {
  console.log("Updated count:", count);
}, [count]);`
  },
  {
    id: '4-2-lifecycle-phases',
    chapter: 'Chapter 4: Side Effects & Lifecycle',
    chapterNumber: 4,
    title: '4.2 Lifecycle Masterclass: Mount, Update & Unmount',
    badge: 'Lifecycle',
    summary: 'Master component mounting, updating, and unmounting with an interactive toggle.',
    concept: `
### The 3 Lifecycle Phases:
1. **Mounting**: Component is created and inserted into the DOM.
   - \`useEffect(() => {}, [])\` fires once.
2. **Updating**: State or props change ➔ Component re-executes ➔ Virtual DOM diffed ➔ DOM repainted.
   - \`useEffect(() => {}, [dep])\` cleans up old effect and runs new effect.
3. **Unmounting**: Component is removed from the DOM.
   - Cleanup function \`return () => { ... }\` runs!
    `,
    challenge: 'Click "Unmount Component" and check the console to see the cleanup message fire immediately!',
    starterCode: `function LiveClock() {
  const [time, setTime] = useState(new Date().toLocaleTimeString());

  useEffect(() => {
    console.log("🟢 [MOUNT] LiveClock component mounted to DOM!");

    const interval = setInterval(() => {
      setTime(new Date().toLocaleTimeString());
      console.log("⏱️ Clock tick:", new Date().toLocaleTimeString());
    }, 1000);

    // CLEANUP FUNCTION: Strictly runs when unmounting!
    return () => {
      console.log("🔴 [UNMOUNT & CLEANUP] LiveClock unmounted! Destroyed timer interval:", interval);
      clearInterval(interval);
    };
  }, []);

  return (
    <div className="p-4 bg-emerald-950/30 border border-emerald-500/40 rounded-xl text-center">
      <span className="text-[10px] uppercase font-bold text-emerald-400 tracking-wider">Mounted Component</span>
      <div className="text-3xl font-black font-mono text-emerald-300 my-1">{time}</div>
      <p className="text-xs text-slate-400">Timer interval running inside useEffect</p>
    </div>
  );
}

function App() {
  const [isMounted, setIsMounted] = useState(true);

  return (
    <div className="p-6 max-w-md mx-auto bg-slate-900 border border-slate-800 rounded-2xl shadow-xl text-white font-sans text-center">
      <h2 className="text-xl font-bold mb-1">Mounting & Unmounting Demo 🔄</h2>
      <p className="text-xs text-slate-400 mb-4">Toggle mount to observe constructor, render, and cleanup cycles</p>

      <button
        onClick={() => setIsMounted(!isMounted)}
        className={\`mb-4 py-2 px-4 rounded-xl text-xs font-bold transition shadow active:scale-95 \${
          isMounted ? 'bg-rose-600 hover:bg-rose-500 text-white' : 'bg-emerald-500 hover:bg-emerald-400 text-slate-950'
        }\`}
      >
        {isMounted ? "❌ Unmount Component" : "✅ Mount Component"}
      </button>

      {isMounted ? (
        <LiveClock />
      ) : (
        <div className="p-6 bg-slate-800/40 rounded-xl border border-slate-800 text-slate-500 text-xs">
          Component is unmounted. Timer interval was safely destroyed from memory!
        </div>
      )}
    </div>
  );
}`,
    hint: 'Open the Console tab to see the [MOUNT] and [UNMOUNT & CLEANUP] log messages.',
    solution: `// useEffect cleanup function pattern:
return () => {
  clearInterval(timer);
};`
  },
  {
    id: '4-3-useeffect-cleanup',
    chapter: 'Chapter 4: Side Effects & Lifecycle',
    chapterNumber: 4,
    title: '4.3 Preventing Memory Leaks with Cleanup Functions',
    badge: 'Critical Rule',
    summary: 'Clear intervals, remove global event listeners, and cancel pending subscriptions.',
    concept: `
### Why is Cleanup Essential?
If you add an event listener like \`window.addEventListener('resize', handler)\` or start a \`setInterval\`, and do NOT remove it:
1. It keeps running even after the user leaves the page!
2. It holds onto variables in memory (Memory Leak).
3. It causes **"ghost updates"** and crashes your app.
Always return a cleanup function from \`useEffect\`:
\`\`\`jsx
useEffect(() => {
  window.addEventListener('keydown', onKey);
  return () => window.removeEventListener('keydown', onKey);
}, []);
\`\`\`
    `,
    challenge: 'Add a window resize event listener inside useEffect with its corresponding window.removeEventListener in the cleanup function!',
    starterCode: `function WindowTracker() {
  const [windowWidth, setWindowWidth] = useState(window.innerWidth);

  useEffect(() => {
    console.log("Adding window resize event listener...");

    const handleResize = () => {
      setWindowWidth(window.innerWidth);
      console.log("Window resized to:", window.innerWidth);
    };

    window.addEventListener('resize', handleResize);

    // CLEANUP FUNCTION: Detach event listener on unmount
    return () => {
      console.log("Cleaning up window resize listener!");
      window.removeEventListener('resize', handleResize);
    };
  }, []);

  return (
    <div className="p-4 bg-slate-800/80 rounded-xl border border-slate-700 text-center">
      <span className="text-xs text-slate-400 block mb-1">Window Width:</span>
      <span className="text-3xl font-black font-mono text-cyan-400">{windowWidth}px</span>
    </div>
  );
}

function App() {
  const [showTracker, setShowTracker] = useState(true);

  return (
    <div className="p-6 max-w-md mx-auto bg-slate-900 border border-slate-800 rounded-2xl shadow-xl text-white font-sans text-center">
      <h2 className="text-xl font-bold mb-1">EventListener Cleanup 🧹</h2>
      <p className="text-xs text-slate-400 mb-4">Toggling off detaches the event listener to prevent memory leaks</p>

      <button
        onClick={() => setShowTracker(!showTracker)}
        className="mb-4 px-4 py-2 bg-slate-800 hover:bg-slate-700 border border-slate-700 rounded-xl text-xs font-bold"
      >
        {showTracker ? "Hide Tracker (Triggers Cleanup)" : "Show Tracker"}
      </button>

      {showTracker && <WindowTracker />}
    </div>
  );
}`,
    hint: 'Resize the browser or toggle the tracker to see the cleanup message in the console!',
    solution: `// Event listener cleanup:
return () => window.removeEventListener('resize', handleResize);`
  },
  {
    id: '4-4-fetch-data-api',
    chapter: 'Chapter 4: Side Effects & Lifecycle',
    chapterNumber: 4,
    title: '4.4 Data Fetching & Handling Loading/Error States',
    badge: 'Full Stack',
    summary: 'Fetch data from REST APIs using async/await, handle loading spinners, and catch network errors.',
    concept: `
### The 3 States of Data Fetching:
1. **Loading State (\`isLoading\`)**: Show a spinner or skeleton screen while the network request is in-flight.
2. **Success State (\`data\`)**: Render the received JSON data.
3. **Error State (\`error\`)**: Display a user-friendly message if the server fails or returns 404/500.
\`\`\`jsx
useEffect(() => {
  async function loadData() {
    setIsLoading(true);
    try {
      const res = await fetch('/api/data');
      const json = await res.json();
      setData(json);
    } catch (err) {
      setError(err.message);
    } finally {
      setIsLoading(false);
    }
  }
  loadData();
}, []);
\`\`\`
    `,
    challenge: 'Add a "Reload Data" button that triggers fetch again, and inspect the simulated 250ms latency!',
    starterCode: `function App() {
  const [students, setStudents] = useState([]);
  const [isLoading, setIsLoading] = useState(true);
  const [error, setError] = useState(null);

  const loadStudents = async () => {
    setIsLoading(true);
    setError(null);
    try {
      console.log("[FETCH] Calling /api/students/ endpoint...");
      const res = await fetch("/api/students/");
      if (!res.ok) throw new Error(\`HTTP \${res.status}: Server error\`);
      const data = await res.json();
      setStudents(data);
      console.log("[FETCH SUCCESS] Received", data.length, "student records");
    } catch (err) {
      console.error("[FETCH ERROR]", err.message);
      setError(err.message);
    } finally {
      setIsLoading(false);
    }
  };

  useEffect(() => {
    loadStudents();
  }, []);

  return (
    <div className="p-6 max-w-md mx-auto bg-slate-900 border border-slate-800 rounded-2xl shadow-xl text-white font-sans">
      <div className="flex items-center justify-between mb-4">
        <div>
          <h2 className="text-lg font-bold text-slate-100">API Data Fetching 🌐</h2>
          <p className="text-xs text-slate-400">Loading, Error, and Success states</p>
        </div>
        <button
          onClick={loadStudents}
          disabled={isLoading}
          className="px-3 py-1.5 bg-slate-800 hover:bg-slate-700 border border-slate-700 rounded-lg text-xs"
        >
          {isLoading ? "Fetching..." : "Reload 🔄"}
        </button>
      </div>

      {/* Loading state */}
      {isLoading && (
        <div className="p-8 text-center text-cyan-400 text-xs">
          <span className="inline-block animate-spin mr-2">⏳</span> Loading student records from API...
        </div>
      )}

      {/* Error state */}
      {!isLoading && error && (
        <div className="p-4 bg-rose-950/60 border border-rose-800 rounded-xl text-xs text-rose-300">
          ⚠️ {error}
        </div>
      )}

      {/* Success state */}
      {!isLoading && !error && (
        <div className="space-y-2 max-h-60 overflow-y-auto">
          {students.map(s => (
            <div key={s.id} className="p-2.5 bg-slate-800/80 rounded-lg border border-slate-700 flex justify-between text-xs">
              <div>
                <span className="font-mono text-cyan-400 text-[10px] bg-slate-900 px-1.5 py-0.5 rounded mr-1.5">{s.roll_no}</span>
                <span className="font-bold text-slate-100">{s.name}</span>
              </div>
              <span className="text-emerald-400 font-bold font-mono">{s.marks}%</span>
            </div>
          ))}
        </div>
      )}
    </div>
  );
}`,
    hint: 'Look at the "Auto Visuals" -> "🌐 API & Network" tab to see the HTTP GET request captured in real time!',
    solution: `// Standard async/await fetch pattern:
const res = await fetch("/api/students/");
const data = await res.json();
setStudents(data);`
  }
];

