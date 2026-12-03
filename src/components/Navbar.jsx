import React from 'react';
import { 
  Play, 
  RotateCcw, 
  BookOpen, 
  CheckCircle2, 
  Sparkles, 
  Layers, 
  Terminal, 
  Eye, 
  ChevronLeft,
  ChevronRight,
  Zap
} from 'lucide-react';
import { CHAPTERS, LESSONS, PLAYGROUND_TEMPLATES } from '../lessons/lessonsData';

export default function Navbar({
  currentLessonId,
  onSelectLesson,
  onRunCode,
  onResetCode,
  autoRun,
  onToggleAutoRun,
  completedLessons,
  onOpenCheatSheet,
  activeRightTab,
  setActiveRightTab
}) {
  const isPlayground = currentLessonId.startsWith('pg-');
  const currentLessonIndex = LESSONS.findIndex(l => l.id === currentLessonId);

  const hasPrev = currentLessonIndex > 0;
  const hasNext = currentLessonIndex < LESSONS.length - 1;

  const handlePrev = () => {
    if (hasPrev) {
      onSelectLesson(LESSONS[currentLessonIndex - 1].id);
    }
  };

  const handleNext = () => {
    if (hasNext) {
      onSelectLesson(LESSONS[currentLessonIndex + 1].id);
    }
  };

  return (
    <header className="h-14 bg-slate-900 border-b border-slate-800 px-3 sm:px-4 flex items-center justify-between select-none z-20">
      {/* Brand & Mode */}
      <div className="flex items-center gap-2.5">
        <div className="flex items-center gap-2">
          <div className="w-8 h-8 rounded-lg bg-gradient-to-tr from-cyan-500 to-blue-600 flex items-center justify-center text-white shadow-lg shadow-cyan-500/20">
            <span className="text-lg">⚛️</span>
          </div>
          <div className="hidden xl:block">
            <div className="flex items-center gap-1.5">
              <span className="font-black text-sm tracking-tight text-white">React<span className="text-cyan-400">Lab</span></span>
              <span className="px-1.5 py-0.2 bg-cyan-500/10 text-cyan-400 border border-cyan-500/20 text-[10px] font-bold rounded">
                Zero ➔ Hero
              </span>
            </div>
            <p className="text-[10px] text-slate-400">Step-by-Step Interactive Curriculum</p>
          </div>
        </div>

        <div className="h-5 w-px bg-slate-800 mx-1 hidden sm:block" />

        {/* Previous / Next Sequential Stepper Buttons */}
        <div className="flex items-center gap-1">
          <button
            onClick={handlePrev}
            disabled={!hasPrev}
            className={`p-1.5 rounded-lg border transition ${
              hasPrev 
                ? 'bg-slate-800 border-slate-700 text-slate-200 hover:bg-slate-700 active:scale-95' 
                : 'bg-slate-900 border-slate-800 text-slate-600 cursor-not-allowed'
            }`}
            title="Previous Chapter/Lesson"
          >
            <ChevronLeft className="w-3.5 h-3.5" />
          </button>

          {/* Chapter / Topic Grouped Selector */}
          <select
            value={currentLessonId}
            onChange={(e) => onSelectLesson(e.target.value)}
            className="bg-slate-800 hover:bg-slate-700/80 text-slate-200 border border-slate-700 rounded-lg px-2.5 py-1.5 text-xs font-semibold focus:outline-none focus:border-cyan-500 transition cursor-pointer max-w-[200px] sm:max-w-[280px] md:max-w-[340px] truncate"
          >
            {CHAPTERS.map(chapter => (
              <optgroup key={chapter.id} label={chapter.name}>
                {chapter.lessons.map(lesson => (
                  <option key={lesson.id} value={lesson.id}>
                    {completedLessons.includes(lesson.id) ? '✓ ' : ''}{lesson.title}
                  </option>
                ))}
              </optgroup>
            ))}
            <optgroup label="🎨 Playgrounds & Sandbox">
              {PLAYGROUND_TEMPLATES.map(pg => (
                <option key={`pg-${pg.id}`} value={`pg-${pg.id}`}>
                  🎨 {pg.name}
                </option>
              ))}
            </optgroup>
          </select>

          <button
            onClick={handleNext}
            disabled={!hasNext}
            className={`p-1.5 rounded-lg border transition ${
              hasNext 
                ? 'bg-slate-800 border-slate-700 text-slate-200 hover:bg-slate-700 active:scale-95' 
                : 'bg-slate-900 border-slate-800 text-slate-600 cursor-not-allowed'
            }`}
            title="Next Chapter/Lesson"
          >
            <ChevronRight className="w-3.5 h-3.5" />
          </button>
        </div>

        {/* Curriculum Progress pill */}
        {!isPlayground && (
          <div className="hidden lg:flex items-center gap-1.5 px-2.5 py-1 bg-slate-800/80 rounded-full border border-slate-700 text-[11px] text-slate-300">
            <CheckCircle2 className="w-3.5 h-3.5 text-emerald-400" />
            <span>Progress: <strong className="text-cyan-400">{completedLessons.length}</strong>/{LESSONS.length}</span>
          </div>
        )}
      </div>

      {/* Center Tabs: Output, Visuals, Console */}
      <div className="hidden md:flex items-center bg-slate-950/60 p-1 rounded-xl border border-slate-800">
        <button
          onClick={() => setActiveRightTab('preview')}
          className={`flex items-center gap-1.5 px-3 py-1 rounded-lg text-xs font-semibold transition ${
            activeRightTab === 'preview' 
              ? 'bg-cyan-500 text-slate-950 shadow-md' 
              : 'text-slate-400 hover:text-slate-200'
          }`}
        >
          <Eye className="w-3.5 h-3.5" />
          <span>Live UI</span>
        </button>
        <button
          onClick={() => setActiveRightTab('visuals')}
          className={`flex items-center gap-1.5 px-3 py-1 rounded-lg text-xs font-semibold transition ${
            activeRightTab === 'visuals' 
              ? 'bg-cyan-500 text-slate-950 shadow-md' 
              : 'text-slate-400 hover:text-slate-200'
          }`}
        >
          <Layers className="w-3.5 h-3.5 text-current" />
          <span>Auto Visuals</span>
          <span className="w-1.5 h-1.5 rounded-full bg-emerald-400 animate-pulse" />
        </button>
        <button
          onClick={() => setActiveRightTab('console')}
          className={`flex items-center gap-1.5 px-3 py-1 rounded-lg text-xs font-semibold transition ${
            activeRightTab === 'console' 
              ? 'bg-cyan-500 text-slate-950 shadow-md' 
              : 'text-slate-400 hover:text-slate-200'
          }`}
        >
          <Terminal className="w-3.5 h-3.5" />
          <span>Console</span>
        </button>
      </div>

      {/* Right Actions: Run, Auto-run, Reset, Cheat Sheet */}
      <div className="flex items-center gap-2">
        <button
          onClick={onToggleAutoRun}
          title={autoRun ? 'Auto-run enabled (updates as you type)' : 'Click to enable live auto-run'}
          className={`flex items-center gap-1 px-2.5 py-1.5 rounded-lg text-xs font-medium border transition ${
            autoRun 
              ? 'bg-emerald-500/10 border-emerald-500/30 text-emerald-400' 
              : 'bg-slate-800 border-slate-700 text-slate-400 hover:text-slate-200'
          }`}
        >
          <Zap className="w-3 h-3 text-current" />
          <span className="hidden sm:inline">Live</span>
        </button>

        <button
          onClick={onRunCode}
          className="flex items-center gap-1.5 px-3.5 py-1.5 bg-gradient-to-r from-cyan-500 to-blue-600 hover:from-cyan-400 hover:to-blue-500 text-white font-bold rounded-lg text-xs transition shadow-md shadow-cyan-500/10 active:scale-95"
          title="Run code (Ctrl + Enter)"
        >
          <Play className="w-3.5 h-3.5 fill-current" />
          <span>Run</span>
        </button>

        <button
          onClick={onResetCode}
          className="p-1.5 text-slate-400 hover:text-slate-100 hover:bg-slate-800 rounded-lg transition"
          title="Reset to starter code"
        >
          <RotateCcw className="w-4 h-4" />
        </button>

        <button
          onClick={onOpenCheatSheet}
          className="flex items-center gap-1 px-2.5 py-1.5 bg-slate-800 hover:bg-slate-700 border border-slate-700 rounded-lg text-xs font-medium text-slate-300 transition"
          title="React Cheat Sheet & Reference"
        >
          <BookOpen className="w-3.5 h-3.5 text-cyan-400" />
          <span className="hidden sm:inline">Guide</span>
        </button>
      </div>
    </header>
  );
}
