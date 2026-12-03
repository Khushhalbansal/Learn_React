import React, { useState, useEffect, useRef, useCallback } from 'react';
import Navbar from './components/Navbar';
import LessonHeader from './components/LessonHeader';
import CodeEditor from './components/CodeEditor';
import LivePreview from './components/LivePreview';
import VisualInspector from './components/VisualInspector';
import ConsoleOutput from './components/ConsoleOutput';
import CheatSheetModal from './components/CheatSheetModal';

import { LESSONS, PLAYGROUND_TEMPLATES } from './lessons/lessonsData';
import { transpileReactCode } from './utils/transpiler';
import { generateSandboxHtml } from './utils/sandboxTemplate';

export default function App() {
  const [currentLessonId, setCurrentLessonId] = useState('1-1-jsx-intro');
  const [code, setCode] = useState(() => LESSONS[0].starterCode);
  const [autoRun, setAutoRun] = useState(true);
  const [compileError, setCompileError] = useState(null);
  const [runtimeError, setRuntimeError] = useState(null);
  const [sandboxHtml, setSandboxHtml] = useState('');
  const [renderCountKey, setRenderCountKey] = useState(1);

  // Inspector & Console states
  const [activeRightTab, setActiveRightTab] = useState('preview'); // 'preview' | 'visuals' | 'console'
  const [visualMeta, setVisualMeta] = useState(null);
  const [logs, setLogs] = useState([]);
  const [renderEvents, setRenderEvents] = useState([]);
  const [stateHistory, setStateHistory] = useState([]);
  const [liveStates, setLiveStates] = useState([]);
  const [networkEvents, setNetworkEvents] = useState([]);

  // Progress & Modal states
  const [completedLessons, setCompletedLessons] = useState(() => {
    try {
      return JSON.parse(localStorage.getItem('react_completed_lessons') || '[]');
    } catch (e) {
      return [];
    }
  });
  const [isCheatSheetOpen, setIsCheatSheetOpen] = useState(false);

  // Current Lesson reference
  const currentLesson = LESSONS.find(l => l.id === currentLessonId) || null;
  const currentTemplate = PLAYGROUND_TEMPLATES.find(p => `pg-${p.id}` === currentLessonId) || null;

  // 1. Core Compilation & Execution function
  const runCode = useCallback((codeToRun) => {
    const targetCode = codeToRun !== undefined ? codeToRun : code;
    setRuntimeError(null);

    const transpileResult = transpileReactCode(targetCode);

    if (!transpileResult.success) {
      setCompileError(transpileResult.error);
      return;
    }

    setCompileError(null);
    setVisualMeta(transpileResult.visualMeta);

    // Generate sandboxed HTML with compiled JS
    const html = generateSandboxHtml(transpileResult.code);
    setSandboxHtml(html);
    setRenderCountKey(prev => prev + 1);
  }, [code]);

  // Initial mount compilation
  useEffect(() => {
    runCode(code);
  }, []);

  // Debounced auto-run when typing
  useEffect(() => {
    if (!autoRun) return;
    const timer = setTimeout(() => {
      runCode(code);
    }, 450);
    return () => clearTimeout(timer);
  }, [code, autoRun, runCode]);

  // 2. PostMessage listener from sandboxed iframe
  useEffect(() => {
    const handleMessage = (event) => {
      const data = event.data;
      if (!data || data.source !== 'REACT_SANDBOX') return;

      if (data.type === 'CONSOLE_MESSAGE') {
        setLogs(prev => [...prev.slice(-100), {
          level: data.level,
          args: data.args,
          timestamp: data.timestamp
        }]);
      } else if (data.type === 'CONSOLE_CLEAR') {
        setLogs([]);
      } else if (data.type === 'RUNTIME_ERROR') {
        setRuntimeError({ message: data.message, stack: data.stack });
      } else if (data.type === 'NETWORK_EVENT') {
        setNetworkEvents(prev => [...prev.slice(-30), data]);
      } else if (data.type === 'STATE_CHANGED') {
        setStateHistory(prev => [...prev.slice(-30), {
          hookIndex: data.hookIndex,
          oldValue: data.oldValue,
          newValue: data.newValue,
          timestamp: data.timestamp
        }]);
      } else if (data.type === 'RENDER_PULSE') {
        setRenderEvents(prev => [...prev.slice(-30), {
          component: data.component,
          renderCount: data.renderCount,
          timestamp: data.timestamp
        }]);
        if (data.activeStates) {
          setLiveStates(data.activeStates);
        }
      }
    };

    window.addEventListener('message', handleMessage);
    return () => window.removeEventListener('message', handleMessage);
  }, []);

  // 3. Switch Lesson or Playground
  const handleSelectLesson = (newId) => {
    setCurrentLessonId(newId);
    let newStarter = '';

    if (newId.startsWith('pg-')) {
      const tmpl = PLAYGROUND_TEMPLATES.find(p => `pg-${p.id}` === newId);
      newStarter = tmpl ? tmpl.code : '';
    } else {
      const lsn = LESSONS.find(l => l.id === newId);
      newStarter = lsn ? lsn.starterCode : '';
    }

    setCode(newStarter);
    setLogs([]);
    setStateHistory([]);
    setRenderEvents([]);
    runCode(newStarter);
  };

  // 4. Reset Code
  const handleResetCode = () => {
    if (window.confirm('Reset this lesson to its original starter code?')) {
      let starter = '';
      if (currentLesson) starter = currentLesson.starterCode;
      else if (currentTemplate) starter = currentTemplate.code;
      setCode(starter);
      runCode(starter);
    }
  };

  // 5. Toggle Lesson Complete
  const handleToggleComplete = () => {
    if (!currentLesson) return;
    setCompletedLessons(prev => {
      let updated;
      if (prev.includes(currentLesson.id)) {
        updated = prev.filter(id => id !== currentLesson.id);
      } else {
        updated = [...prev, currentLesson.id];
      }
      try {
        localStorage.setItem('react_completed_lessons', JSON.stringify(updated));
      } catch (e) {}
      return updated;
    });
  };

  // 6. Peek Solution
  const handleShowSolution = () => {
    if (currentLesson && currentLesson.solution) {
      if (window.confirm('Load recommended solution into the code editor?')) {
        setCode(currentLesson.solution);
        runCode(currentLesson.solution);
      }
    }
  };

  // 7. Test log expression from console
  const handleSendTestLog = (expr) => {
    try {
      const runner = new Function('"use strict"; return (' + expr + ')');
      const result = runner();
      setLogs(prev => [...prev, {
        level: 'log',
        args: [{ type: typeof result, value: result }],
        timestamp: new Date().toLocaleTimeString()
      }]);
    } catch (err) {
      setLogs(prev => [...prev, {
        level: 'error',
        args: [{ type: 'string', value: err.message }],
        timestamp: new Date().toLocaleTimeString()
      }]);
    }
  };

  return (
    <div className="flex flex-col h-screen w-screen overflow-hidden bg-slate-950 font-sans">
      {/* Top Navigation */}
      <Navbar
        currentLessonId={currentLessonId}
        onSelectLesson={handleSelectLesson}
        onRunCode={() => runCode(code)}
        onResetCode={handleResetCode}
        autoRun={autoRun}
        onToggleAutoRun={() => setAutoRun(!autoRun)}
        completedLessons={completedLessons}
        onOpenCheatSheet={() => setIsCheatSheetOpen(true)}
        activeRightTab={activeRightTab}
        setActiveRightTab={setActiveRightTab}
      />

      {/* Lesson Header Guide (if on a curriculum lesson) */}
      {currentLesson && (
        <LessonHeader
          lesson={currentLesson}
          isCompleted={completedLessons.includes(currentLesson.id)}
          onToggleComplete={handleToggleComplete}
          onShowSolution={handleShowSolution}
        />
      )}

      {/* Main Split Layout */}
      <div className="flex-1 flex flex-col md:flex-row overflow-hidden relative">
        {/* Left Side: Code Editor */}
        <div className="flex-1 flex flex-col h-1/2 md:h-full min-h-[250px] relative">
          <CodeEditor
            code={code}
            onChange={(val) => setCode(val)}
            onRun={() => runCode(code)}
            compileError={compileError}
          />
        </div>

        {/* Right Side: Interactive Live Views */}
        <div className="flex-1 flex flex-col h-1/2 md:h-full min-h-[250px] bg-slate-950 border-t md:border-t-0 md:border-l border-slate-800">
          {/* Tab Selector on small screens */}
          <div className="flex md:hidden h-9 bg-slate-900 border-b border-slate-800 px-3 items-center justify-around text-xs">
            <button
              onClick={() => setActiveRightTab('preview')}
              className={`px-3 py-1 rounded font-semibold ${
                activeRightTab === 'preview' ? 'bg-cyan-500 text-slate-950' : 'text-slate-400'
              }`}
            >
              Live UI
            </button>
            <button
              onClick={() => setActiveRightTab('visuals')}
              className={`px-3 py-1 rounded font-semibold ${
                activeRightTab === 'visuals' ? 'bg-cyan-500 text-slate-950' : 'text-slate-400'
              }`}
            >
              Auto Visuals
            </button>
            <button
              onClick={() => setActiveRightTab('console')}
              className={`px-3 py-1 rounded font-semibold ${
                activeRightTab === 'console' ? 'bg-cyan-500 text-slate-950' : 'text-slate-400'
              }`}
            >
              Console ({logs.length})
            </button>
          </div>

          {/* Active Tab View */}
          {activeRightTab === 'preview' && (
            <LivePreview
              sandboxHtml={sandboxHtml}
              compileError={compileError}
              runtimeError={runtimeError}
              onRefresh={() => runCode(code)}
              renderCount={renderCountKey}
            />
          )}

          {activeRightTab === 'visuals' && (
            <VisualInspector
              visualMeta={visualMeta}
              renderEvents={renderEvents}
              stateHistory={stateHistory}
              liveStates={liveStates}
              networkEvents={networkEvents}
            />
          )}

          {activeRightTab === 'console' && (
            <ConsoleOutput
              logs={logs}
              onClearLogs={() => setLogs([])}
              onSendTestLog={handleSendTestLog}
            />
          )}
        </div>
      </div>

      {/* Cheat Sheet & Reference Modal */}
      <CheatSheetModal
        isOpen={isCheatSheetOpen}
        onClose={() => setIsCheatSheetOpen(false)}
      />
    </div>
  );
}
