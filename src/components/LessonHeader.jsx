import React, { useState } from 'react';
import { 
  ChevronDown, 
  ChevronUp, 
  Lightbulb, 
  Target, 
  HelpCircle, 
  Check, 
  CheckCircle,
  Eye,
  Sparkles,
  BookMarked
} from 'lucide-react';

export default function LessonHeader({
  lesson,
  isCompleted,
  onToggleComplete,
  onShowSolution
}) {
  const [isExpanded, setIsExpanded] = useState(false);
  const [showHint, setShowHint] = useState(false);

  if (!lesson) return null;

  return (
    <div className="bg-slate-900/95 border-b border-slate-800 transition-all">
      {/* Primary compact summary row */}
      <div className="px-4 py-2.5 flex items-center justify-between gap-3">
        <div className="flex items-center gap-2 min-w-0">
          {lesson.chapter && (
            <span className="hidden sm:inline px-2 py-0.5 rounded text-[10px] font-bold bg-slate-800 text-slate-300 border border-slate-700 whitespace-nowrap">
              {lesson.chapter.split(':')[0]}
            </span>
          )}
          <span className="px-2 py-0.5 rounded text-[10px] font-bold uppercase tracking-wider bg-cyan-500/10 text-cyan-400 border border-cyan-500/30 whitespace-nowrap">
            {lesson.badge || 'Lesson'}
          </span>
          <h2 className="text-xs sm:text-sm font-bold text-slate-100 truncate">
            {lesson.title}
          </h2>
          <span className="hidden lg:inline text-xs text-slate-400 truncate">
            — {lesson.summary}
          </span>
        </div>

        <div className="flex items-center gap-2 shrink-0">
          {/* Mark Complete Checkbox */}
          <button
            onClick={onToggleComplete}
            className={`flex items-center gap-1.5 px-2.5 py-1 rounded-lg text-xs font-semibold border transition ${
              isCompleted
                ? 'bg-emerald-500/20 text-emerald-300 border-emerald-500/40'
                : 'bg-slate-800 text-slate-400 border-slate-700 hover:text-slate-200'
            }`}
          >
            {isCompleted ? <Check className="w-3.5 h-3.5" /> : null}
            <span>{isCompleted ? 'Completed' : 'Mark Done'}</span>
          </button>

          {/* Toggle Deep Dive details */}
          <button
            onClick={() => setIsExpanded(!isExpanded)}
            className="flex items-center gap-1 px-2 py-1 text-xs text-slate-400 hover:text-slate-200 hover:bg-slate-800 rounded-lg transition"
          >
            <span>{isExpanded ? 'Hide Guide' : 'Read Guide'}</span>
            {isExpanded ? <ChevronUp className="w-3.5 h-3.5" /> : <ChevronDown className="w-3.5 h-3.5" />}
          </button>
        </div>
      </div>

      {/* Expanded Lesson Guide / Challenge Tray */}
      {isExpanded && (
        <div className="px-4 pb-4 pt-1 border-t border-slate-800/80 bg-slate-950/70 text-xs space-y-3 animate-fadeIn">
          {/* Concept Explanation */}
          <div className="p-3 bg-slate-900 rounded-xl border border-slate-800 text-slate-300 leading-relaxed">
            <div className="flex items-center gap-1.5 text-cyan-400 font-bold mb-1.5">
              <BookMarked className="w-4 h-4" />
              <span>Core Concept Breakdown</span>
            </div>
            <div className="whitespace-pre-line text-xs text-slate-300 font-sans">
              {lesson.concept}
            </div>
          </div>

          {/* Challenge & Hints */}
          <div className="grid grid-cols-1 md:grid-cols-2 gap-3">
            {/* Challenge Card */}
            <div className="p-3 bg-gradient-to-r from-cyan-950/40 to-blue-950/40 border border-cyan-800/40 rounded-xl">
              <div className="flex items-center gap-1.5 text-cyan-300 font-bold mb-1">
                <Target className="w-4 h-4 text-cyan-400" />
                <span>Your Challenge</span>
              </div>
              <p className="text-slate-200 font-medium">
                {lesson.challenge}
              </p>
            </div>

            {/* Hint & Solution Actions */}
            <div className="p-3 bg-slate-900 border border-slate-800 rounded-xl flex flex-col justify-between">
              <div>
                <div className="flex items-center justify-between mb-1">
                  <span className="text-slate-400 font-semibold flex items-center gap-1">
                    <Lightbulb className="w-3.5 h-3.5 text-amber-400" />
                    <span>Need Help?</span>
                  </span>
                  <div className="flex gap-2">
                    <button
                      onClick={() => setShowHint(!showHint)}
                      className="text-[11px] text-amber-400 hover:text-amber-300 font-medium underline"
                    >
                      {showHint ? 'Hide Hint' : 'Show Hint'}
                    </button>
                    {lesson.solution && (
                      <button
                        onClick={onShowSolution}
                        className="text-[11px] text-cyan-400 hover:text-cyan-300 font-medium underline"
                      >
                        Peek Solution
                      </button>
                    )}
                  </div>
                </div>
                {showHint && (
                  <p className="text-slate-300 text-xs italic bg-slate-950/60 p-2 rounded-lg border border-slate-800 mt-1">
                    💡 {lesson.hint}
                  </p>
                )}
              </div>
            </div>
          </div>
        </div>
      )}
    </div>
  );
}

