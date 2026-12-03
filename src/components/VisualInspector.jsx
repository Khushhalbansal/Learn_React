import React, { useState } from 'react';
import { 
  Activity, 
  Layers, 
  GitCommit, 
  Database, 
  Zap, 
  Sparkles, 
  ArrowRight, 
  CheckCircle,
  HelpCircle,
  Info,
  Clock,
  Globe,
  Radio,
  Cpu,
  RefreshCw,
  CheckCircle2,
  ShieldAlert
} from 'lucide-react';

export default function VisualInspector({
  visualMeta,
  renderEvents,
  stateHistory,
  liveStates,
  networkEvents = []
}) {
  const [activeSubTab, setActiveSubTab] = useState('lifecycle'); // 'lifecycle' | 'hooks' | 'network' | 'state' | 'renders'
  const [selectedLifecycleStage, setSelectedLifecycleStage] = useState('mount');

  const totalRenders = renderEvents.length > 0 ? renderEvents[renderEvents.length - 1].renderCount : 1;

  return (
    <div className="flex-1 flex flex-col h-full bg-slate-950 overflow-hidden text-slate-200">
      {/* Sub-navigation bar */}
      <div className="h-9 bg-slate-900 border-b border-slate-800 px-3 flex items-center justify-between select-none">
        <div className="flex items-center gap-1 bg-slate-950/70 p-0.5 rounded-lg border border-slate-800 overflow-x-auto">
          <button
            onClick={() => setActiveSubTab('lifecycle')}
            className={`px-2.5 py-1 rounded text-xs font-semibold transition whitespace-nowrap ${
              activeSubTab === 'lifecycle' 
                ? 'bg-cyan-500 text-slate-950 shadow' 
                : 'text-slate-400 hover:text-slate-200'
            }`}
          >
            🔄 Lifecycle
          </button>
          <button
            onClick={() => setActiveSubTab('hooks')}
            className={`px-2.5 py-1 rounded text-xs font-semibold transition whitespace-nowrap flex items-center gap-1.5 ${
              activeSubTab === 'hooks' 
                ? 'bg-cyan-500 text-slate-950 shadow' 
                : 'text-slate-400 hover:text-slate-200'
            }`}
          >
            <Cpu className="w-3.5 h-3.5" />
            <span>All Hooks & Memo</span>
          </button>
          <button
            onClick={() => setActiveSubTab('network')}
            className={`px-2.5 py-1 rounded text-xs font-semibold transition whitespace-nowrap flex items-center gap-1.5 ${
              activeSubTab === 'network' 
                ? 'bg-cyan-500 text-slate-950 shadow' 
                : 'text-slate-400 hover:text-slate-200'
            }`}
          >
            <Globe className="w-3.5 h-3.5" />
            <span>API & Network</span>
            {networkEvents.length > 0 && (
              <span className="px-1 py-0.2 bg-emerald-500 text-slate-950 font-bold rounded-full text-[9px]">
                {networkEvents.length}
              </span>
            )}
          </button>
          <button
            onClick={() => setActiveSubTab('state')}
            className={`px-2.5 py-1 rounded text-xs font-semibold transition whitespace-nowrap flex items-center gap-1.5 ${
              activeSubTab === 'state' 
                ? 'bg-cyan-500 text-slate-950 shadow' 
                : 'text-slate-400 hover:text-slate-200'
            }`}
          >
            <span>Live State</span>
            {visualMeta?.hooks?.filter(h => h.type === 'useState').length > 0 && (
              <span className="w-1.5 h-1.5 rounded-full bg-cyan-400" />
            )}
          </button>
          <button
            onClick={() => setActiveSubTab('renders')}
            className={`px-2.5 py-1 rounded text-xs font-semibold transition whitespace-nowrap flex items-center gap-1.5 ${
              activeSubTab === 'renders' 
                ? 'bg-cyan-500 text-slate-950 shadow' 
                : 'text-slate-400 hover:text-slate-200'
            }`}
          >
            <span>Renders</span>
            <span className="px-1.5 py-0.2 bg-slate-800 text-[10px] rounded-full font-mono text-cyan-300">
              {totalRenders}
            </span>
          </button>
        </div>

        <div className="flex items-center gap-1.5 text-xs text-slate-400">
          <span className="relative flex h-2 w-2">
            <span className="animate-ping absolute inline-flex h-full w-full rounded-full bg-emerald-400 opacity-75"></span>
            <span className="relative inline-flex rounded-full h-2 w-2 bg-emerald-500"></span>
          </span>
          <span className="text-[11px] font-mono text-emerald-400 hidden sm:inline">Active</span>
        </div>
      </div>

      {/* Main View Area */}
      <div className="flex-1 overflow-auto p-4 space-y-4">
        {/* TAB 1: COMPONENT LIFECYCLE (MOUNTING, UPDATING, UNMOUNTING) */}
        {activeSubTab === 'lifecycle' && (
          <div className="space-y-4">
            <div className="bg-slate-900 border border-slate-800 rounded-xl p-4">
              <div className="flex items-center justify-between mb-2">
                <h3 className="text-sm font-bold text-slate-100 flex items-center gap-2">
                  <Clock className="w-4 h-4 text-cyan-400" />
                  <span>React Component Lifecycle (Functional Components)</span>
                </h3>
                <span className="text-[11px] text-cyan-400 font-mono">Mount ➔ Update ➔ Unmount</span>
              </div>
              <p className="text-xs text-slate-400 mb-4 leading-relaxed">
                In modern React, the component lifecycle is managed using <strong>Functional Components</strong> and the <strong>useEffect()</strong> hook with its <strong>cleanup function</strong>.
              </p>

              {/* Lifecycle Stage Cards */}
              <div className="grid grid-cols-1 sm:grid-cols-3 gap-3">
                <button
                  onClick={() => setSelectedLifecycleStage('mount')}
                  className={`p-3.5 rounded-xl border text-left transition-all ${
                    selectedLifecycleStage === 'mount'
                      ? 'bg-emerald-500/10 border-emerald-500 text-emerald-200 shadow-lg'
                      : 'bg-slate-800/60 border-slate-700/60 text-slate-400 hover:border-slate-600'
                  }`}
                >
                  <div className="flex items-center justify-between mb-1">
                    <span className="text-xl">🟢</span>
                    <span className="text-[10px] font-mono px-1.5 py-0.5 bg-emerald-500/20 text-emerald-300 rounded font-bold">STAGE 1</span>
                  </div>
                  <h4 className="text-xs font-bold text-slate-100">Mounting Phase</h4>
                  <p className="text-[10px] text-slate-400 mt-1">Component enters the DOM for the very first time.</p>
                </button>

                <button
                  onClick={() => setSelectedLifecycleStage('update')}
                  className={`p-3.5 rounded-xl border text-left transition-all ${
                    selectedLifecycleStage === 'update'
                      ? 'bg-cyan-500/10 border-cyan-500 text-cyan-200 shadow-lg'
                      : 'bg-slate-800/60 border-slate-700/60 text-slate-400 hover:border-slate-600'
                  }`}
                >
                  <div className="flex items-center justify-between mb-1">
                    <span className="text-xl">🔄</span>
                    <span className="text-[10px] font-mono px-1.5 py-0.5 bg-cyan-500/20 text-cyan-300 rounded font-bold">STAGE 2</span>
                  </div>
                  <h4 className="text-xs font-bold text-slate-100">Updating Phase</h4>
                  <p className="text-[10px] text-slate-400 mt-1">Props or State change, triggering re-render & reconciliation.</p>
                </button>

                <button
                  onClick={() => setSelectedLifecycleStage('unmount')}
                  className={`p-3.5 rounded-xl border text-left transition-all ${
                    selectedLifecycleStage === 'unmount'
                      ? 'bg-rose-500/10 border-rose-500 text-rose-200 shadow-lg'
                      : 'bg-slate-800/60 border-slate-700/60 text-slate-400 hover:border-slate-600'
                  }`}
                >
                  <div className="flex items-center justify-between mb-1">
                    <span className="text-xl">🔴</span>
                    <span className="text-[10px] font-mono px-1.5 py-0.5 bg-rose-500/20 text-rose-300 rounded font-bold">STAGE 3</span>
                  </div>
                  <h4 className="text-xs font-bold text-slate-100">Unmounting & Cleanup</h4>
                  <p className="text-[10px] text-slate-400 mt-1">Component leaves DOM; cleanup function destroys timers & listeners.</p>
                </button>
              </div>

              {/* Detailed Stage Breakdown */}
              <div className="mt-4 p-4 bg-slate-950/80 rounded-xl border border-slate-800 text-xs">
                {selectedLifecycleStage === 'mount' && (
                  <div className="space-y-2">
                    <div className="flex items-center gap-2 text-emerald-400 font-bold">
                      <CheckCircle2 className="w-4 h-4" />
                      <span>Mounting Execution Flow</span>
                    </div>
                    <ol className="list-decimal list-inside space-y-1.5 text-slate-300 leading-relaxed font-sans">
                      <li><strong>Function Execution:</strong> React runs <code className="text-cyan-400">App()</code> and evaluates state initializers <code className="text-cyan-400">useState(initial)</code>.</li>
                      <li><strong>Render:</strong> Returns the JSX tree (Virtual DOM).</li>
                      <li><strong>Commit:</strong> React converts JSX into actual real HTML DOM elements and paints them.</li>
                      <li><strong>Side Effects:</strong> <code className="text-emerald-400">useEffect(() =&gt; &#123; /* fetch / timer */ &#125;, [])</code> with empty dependency array runs <strong>once</strong>!</li>
                    </ol>
                  </div>
                )}

                {selectedLifecycleStage === 'update' && (
                  <div className="space-y-2">
                    <div className="flex items-center gap-2 text-cyan-400 font-bold">
                      <RefreshCw className="w-4 h-4" />
                      <span>Updating Execution Flow</span>
                    </div>
                    <ol className="list-decimal list-inside space-y-1.5 text-slate-300 leading-relaxed font-sans">
                      <li><strong>Trigger:</strong> User clicks button or types ➔ <code className="text-cyan-400">setMarks(newVal)</code> is called.</li>
                      <li><strong>Re-render:</strong> React re-executes the component function with the updated state value.</li>
                      <li><strong>Virtual DOM Diffing:</strong> React compares the new Virtual DOM tree against the old one. If child is wrapped in <code className="text-amber-400">React.memo</code> and props haven't changed, child re-render is skipped!</li>
                      <li><strong>Effect Cleanup & Re-run:</strong> Any <code className="text-cyan-400">useEffect</code> whose dependencies in <code className="text-cyan-400">[dep]</code> changed will execute its previous cleanup before running the new effect.</li>
                    </ol>
                  </div>
                )}

                {selectedLifecycleStage === 'unmount' && (
                  <div className="space-y-2">
                    <div className="flex items-center gap-2 text-rose-400 font-bold">
                      <ShieldAlert className="w-4 h-4" />
                      <span>Unmounting & Memory Cleanup</span>
                    </div>
                    <ol className="list-decimal list-inside space-y-1.5 text-slate-300 leading-relaxed font-sans">
                      <li><strong>Trigger:</strong> Component is conditionally removed (e.g. <code className="text-cyan-400">&#123;isMounted &amp;&amp; &lt;LiveTicker /&gt;&#125;</code> toggled to false).</li>
                      <li><strong>Cleanup Function Executed:</strong> React runs the cleanup callback returned by <code className="text-rose-400">useEffect</code>:
                        <pre className="p-2 bg-slate-900 rounded font-mono text-[11px] text-cyan-300 my-1">
return () =&gt; &#123;
  clearInterval(timerId); // Prevents memory leaks!
  window.removeEventListener('resize', handler);
&#125;;
                        </pre>
                      </li>
                      <li><strong>DOM Detach:</strong> The HTML nodes are cleanly removed from the browser.</li>
                    </ol>
                  </div>
                )}
              </div>
            </div>
          </div>
        )}

        {/* TAB 2: ALL HOOKS & PERFORMANCE (React.memo, useMemo, useCallback, useRef) */}
        {activeSubTab === 'hooks' && (
          <div className="space-y-4">
            {/* Optimization Status Summary */}
            <div className="bg-slate-900 border border-slate-800 rounded-xl p-4">
              <h3 className="text-sm font-bold text-slate-100 flex items-center gap-2 mb-2">
                <Zap className="w-4 h-4 text-cyan-400" />
                <span>React Performance & Optimization Suite</span>
              </h3>
              <p className="text-xs text-slate-400 mb-4">
                Assignment Question 3 requires <strong>React.memo()</strong> and <strong>useMemo()</strong>. Here is how they protect performance:
              </p>

              <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
                {/* React.memo Card */}
                <div className="p-3.5 bg-slate-950 rounded-xl border border-cyan-800/50">
                  <div className="flex items-center justify-between mb-1">
                    <span className="font-mono text-cyan-300 font-bold text-xs">React.memo(Component)</span>
                    <span className="px-1.5 py-0.2 bg-cyan-500/20 text-cyan-300 text-[10px] rounded font-bold">HOC</span>
                  </div>
                  <p className="text-[11px] text-slate-300 leading-relaxed mt-1">
                    Prevents child components (like <code>StudentRow</code>) from re-rendering when parent state updates, unless their own props have changed.
                  </p>
                  <div className="mt-2 text-[10px] font-mono text-emerald-400 bg-slate-900 p-1.5 rounded">
                    Status: {visualMeta?.features?.hasMemo ? "✓ Active in code" : "Not detected in current code"}
                  </div>
                </div>

                {/* useMemo Card */}
                <div className="p-3.5 bg-slate-950 rounded-xl border border-blue-800/50">
                  <div className="flex items-center justify-between mb-1">
                    <span className="font-mono text-blue-300 font-bold text-xs">useMemo(() =&gt; val, [deps])</span>
                    <span className="px-1.5 py-0.2 bg-blue-500/20 text-blue-300 text-[10px] rounded font-bold">Hook</span>
                  </div>
                  <p className="text-[11px] text-slate-300 leading-relaxed mt-1">
                    Caches expensive calculations (like filtering or sorting 100+ student records). Only re-runs when dependencies change.
                  </p>
                  <div className="mt-2 text-[10px] font-mono text-emerald-400 bg-slate-900 p-1.5 rounded">
                    Status: {visualMeta?.features?.hasUseMemo ? "✓ Active in code" : "Not detected in current code"}
                  </div>
                </div>

                {/* useCallback Card */}
                <div className="p-3.5 bg-slate-950 rounded-xl border border-purple-800/50">
                  <div className="flex items-center justify-between mb-1">
                    <span className="font-mono text-purple-300 font-bold text-xs">useCallback(fn, [deps])</span>
                    <span className="px-1.5 py-0.2 bg-purple-500/20 text-purple-300 text-[10px] rounded font-bold">Hook</span>
                  </div>
                  <p className="text-[11px] text-slate-300 leading-relaxed mt-1">
                    Maintains a stable function reference so that passing callbacks to <code>React.memo</code> components does not break memoization.
                  </p>
                  <div className="mt-2 text-[10px] font-mono text-emerald-400 bg-slate-900 p-1.5 rounded">
                    Status: {visualMeta?.features?.hasUseCallback ? "✓ Active in code" : "Not detected in current code"}
                  </div>
                </div>

                {/* useRef Card */}
                <div className="p-3.5 bg-slate-950 rounded-xl border border-amber-800/50">
                  <div className="flex items-center justify-between mb-1">
                    <span className="font-mono text-amber-300 font-bold text-xs">useRef(initialValue)</span>
                    <span className="px-1.5 py-0.2 bg-amber-500/20 text-amber-300 text-[10px] rounded font-bold">Hook</span>
                  </div>
                  <p className="text-[11px] text-slate-300 leading-relaxed mt-1">
                    Direct access to DOM nodes (e.g. <code>inputRef.current.focus()</code>) and holding persistent values without triggering re-renders.
                  </p>
                  <div className="mt-2 text-[10px] font-mono text-emerald-400 bg-slate-900 p-1.5 rounded">
                    Status: {visualMeta?.features?.hasUseRef ? "✓ Active in code" : "Not detected in current code"}
                  </div>
                </div>
              </div>
            </div>

            {/* How to Prove Performance Improvements */}
            <div className="bg-slate-900 border border-slate-800 rounded-xl p-4 text-xs">
              <h4 className="font-bold text-cyan-300 uppercase tracking-wider mb-2">
                Assignment Q3 Requirement: Determining Whether Optimizations Actually Improve Performance
              </h4>
              <ul className="space-y-1.5 text-slate-300 list-disc list-inside leading-relaxed">
                <li><strong>Render Count Logging:</strong> Place <code>console.log("Rendered StudentRow")</code> inside child. With <code>React.memo</code>, it logs 1 time instead of 100 times!</li>
                <li><strong>Console Timers:</strong> Wrap filtering logic in <code>console.time("Filter")</code> and <code>console.timeEnd("Filter")</code> to measure milliseconds saved by <code>useMemo</code>.</li>
                <li><strong>React DevTools Profiler:</strong> Measures commit times and visualizes flame graphs showing components marked as "Did not render".</li>
              </ul>
            </div>
          </div>
        )}

        {/* TAB 3: API & NETWORK INSPECTOR (Assignment Question 5 & REST Framework) */}
        {activeSubTab === 'network' && (
          <div className="space-y-4">
            <div className="bg-slate-900 border border-slate-800 rounded-xl p-4">
              <div className="flex items-center justify-between mb-2">
                <h3 className="text-sm font-bold text-slate-100 flex items-center gap-2">
                  <Globe className="w-4 h-4 text-cyan-400" />
                  <span>REST API Network Monitor (/api/students/)</span>
                </h3>
                <span className="text-[10px] text-cyan-400 font-mono">Live HTTP Client</span>
              </div>
              <p className="text-xs text-slate-400 mb-3">
                Simulated Django REST Framework backend handling full CRUD requests with latency and CORS verification:
              </p>

              {networkEvents.length === 0 ? (
                <div className="p-8 text-center bg-slate-950/60 rounded-xl border border-slate-800">
                  <Radio className="w-8 h-8 text-slate-600 mx-auto mb-2 opacity-50" />
                  <p className="text-xs text-slate-400">No API requests recorded yet.</p>
                  <p className="text-[11px] text-slate-500 mt-1">
                    Select <strong>Assignment Q5</strong> from the top lesson dropdown to see live GET, POST, and DELETE requests here!
                  </p>
                </div>
              ) : (
                <div className="space-y-2 max-h-60 overflow-y-auto">
                  {networkEvents.slice().reverse().map((ev, i) => (
                    <div key={i} className="p-3 bg-slate-950 rounded-xl border border-slate-800 flex items-center justify-between text-xs font-mono">
                      <div className="flex items-center gap-2">
                        <span className={`px-2 py-0.5 rounded font-bold text-[10px] ${
                          ev.method === 'GET' ? 'bg-blue-500/20 text-blue-400 border border-blue-500/40' :
                          ev.method === 'POST' ? 'bg-emerald-500/20 text-emerald-400 border border-emerald-500/40' :
                          ev.method === 'DELETE' ? 'bg-rose-500/20 text-rose-400 border border-rose-500/40' :
                          'bg-amber-500/20 text-amber-400'
                        }`}>
                          {ev.method}
                        </span>
                        <span className="text-slate-200">{ev.url}</span>
                        <span className="text-slate-500 text-[10px] hidden sm:inline">({ev.responseSummary})</span>
                      </div>

                      <div className="flex items-center gap-3">
                        <span className="text-slate-400 text-[10px]">{ev.duration}</span>
                        <span className={`px-2 py-0.5 rounded text-[10px] font-bold ${
                          ev.status < 300 ? 'bg-emerald-500/20 text-emerald-300' : 'bg-rose-500/20 text-rose-300'
                        }`}>
                          {ev.status}
                        </span>
                      </div>
                    </div>
                  ))}
                </div>
              )}
            </div>

            {/* CORS Architecture Guide */}
            <div className="bg-slate-900 border border-slate-800 rounded-xl p-4 text-xs">
              <h4 className="font-bold text-cyan-300 uppercase tracking-wider mb-2">
                Assignment Q5 Requirement: How CORS is Configured in Django & React
              </h4>
              <p className="text-slate-300 leading-relaxed mb-2">
                When React runs on port <code>http://localhost:5173</code> and Django runs on port <code>http://localhost:8000</code>, modern browsers block cross-origin HTTP requests due to the Same-Origin Policy.
              </p>
              <div className="p-3 bg-slate-950 rounded-lg font-mono text-[11px] text-slate-300 space-y-1">
                <p className="text-slate-500"># 1. Install Django CORS headers:</p>
                <p className="text-cyan-400">pip install django-cors-headers</p>
                <p className="text-slate-500 mt-2"># 2. In settings.py:</p>
                <p>INSTALLED_APPS = [ ..., 'corsheaders' ]</p>
                <p>MIDDLEWARE = [ 'corsheaders.middleware.CorsMiddleware', ... ]</p>
                <p className="text-emerald-400">CORS_ALLOWED_ORIGINS = [ "http://localhost:5173" ]</p>
              </div>
            </div>
          </div>
        )}

        {/* TAB 4: LIVE STATE INSPECTOR */}
        {activeSubTab === 'state' && (
          <div className="space-y-4">
            <div className="bg-slate-900 border border-slate-800 rounded-xl p-4">
              <h3 className="text-sm font-bold text-slate-100 flex items-center gap-2 mb-1">
                <Database className="w-4 h-4 text-cyan-400" />
                <span>Active State Variables</span>
              </h3>
              <p className="text-xs text-slate-400 mb-4">
                Watch these state values react in real time whenever you interact with the UI:
              </p>

              {visualMeta?.hooks?.filter(h => h.type === 'useState').length === 0 ? (
                <div className="p-6 text-center bg-slate-950/60 rounded-xl border border-slate-800/80">
                  <p className="text-xs text-slate-400">No <code>useState</code> hooks detected in this component.</p>
                </div>
              ) : (
                <div className="space-y-3">
                  {visualMeta.hooks.filter(h => h.type === 'useState').map((hook, idx) => {
                    const liveState = liveStates?.find(s => s.index === idx);
                    const displayValue = liveState ? formatVal(liveState.val) : hook.initialValue;

                    return (
                      <div 
                        key={idx}
                        className="p-3.5 bg-slate-800/80 rounded-xl border border-slate-700/80 flex items-center justify-between"
                      >
                        <div>
                          <div className="flex items-center gap-2">
                            <span className="text-xs font-mono font-bold text-cyan-300">
                              const [{hook.name}, {hook.setter}]
                            </span>
                            <span className="text-[10px] px-1.5 py-0.2 bg-slate-700 text-slate-300 rounded font-mono">
                              Hook #{idx}
                            </span>
                          </div>
                          <p className="text-[11px] text-slate-400 mt-1">
                            Initial: <code className="text-slate-300">{hook.initialValue}</code>
                          </p>
                        </div>

                        <div className="text-right">
                          <span className="text-[10px] uppercase tracking-wider text-slate-400 font-semibold block mb-0.5">
                            Live Value
                          </span>
                          <span className="px-3 py-1 bg-slate-950 text-cyan-400 font-mono font-bold text-sm rounded-lg border border-cyan-800/50 shadow-inner">
                            {displayValue}
                          </span>
                        </div>
                      </div>
                    );
                  })}
                </div>
              )}
            </div>
          </div>
        )}

        {/* TAB 5: RENDERS TRACKER */}
        {activeSubTab === 'renders' && (
          <div className="space-y-4">
            <div className="bg-slate-900 border border-slate-800 rounded-xl p-5 text-center">
              <div className="inline-flex p-4 rounded-full bg-cyan-500/10 border border-cyan-500/30 text-cyan-400 mb-2">
                <Activity className="w-8 h-8 animate-pulse text-cyan-400" />
              </div>
              <h3 className="text-base font-bold text-slate-100">Component Render Tracker</h3>
              <p className="text-xs text-slate-400 max-w-sm mx-auto mt-1 mb-4">
                React components render whenever state updates, props change, or their parent component re-renders.
              </p>

              <div className="inline-block p-4 bg-slate-950 rounded-2xl border border-slate-800 shadow-inner px-8">
                <span className="text-xs text-slate-400 uppercase tracking-widest font-semibold block mb-1">Total Render Count</span>
                <span className="text-5xl font-black font-mono text-transparent bg-clip-text bg-gradient-to-r from-cyan-400 to-blue-500">
                  {totalRenders}
                </span>
              </div>
            </div>
          </div>
        )}
      </div>
    </div>
  );
}

function formatVal(val) {
  if (!val) return '—';
  if (typeof val === 'object' && val.value !== undefined) {
    if (val.type === 'string') return `"${val.value}"`;
    return String(val.value);
  }
  if (typeof val === 'object') return JSON.stringify(val);
  return String(val);
}
