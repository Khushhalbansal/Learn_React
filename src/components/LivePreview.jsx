import React, { useState } from 'react';
import { 
  Monitor, 
  Tablet, 
  Smartphone, 
  RotateCw, 
  AlertTriangle, 
  ExternalLink,
  CheckCircle2,
  Maximize2
} from 'lucide-react';

export default function LivePreview({
  sandboxHtml,
  compileError,
  runtimeError,
  onRefresh,
  renderCount
}) {
  const [viewport, setViewport] = useState('desktop'); // 'desktop' | 'tablet' | 'mobile'

  const viewportWidths = {
    desktop: '100%',
    tablet: '768px',
    mobile: '375px'
  };

  return (
    <div className="flex-1 flex flex-col h-full bg-slate-950 overflow-hidden">
      {/* Browser Bar Controls */}
      <div className="h-9 bg-slate-900 border-b border-slate-800 px-3 flex items-center justify-between select-none">
        <div className="flex items-center gap-2">
          {/* Simulated browser dots */}
          <div className="flex items-center gap-1.5 mr-1">
            <span className="w-2.5 h-2.5 rounded-full bg-rose-500/80 inline-block" />
            <span className="w-2.5 h-2.5 rounded-full bg-amber-500/80 inline-block" />
            <span className="w-2.5 h-2.5 rounded-full bg-emerald-500/80 inline-block" />
          </div>

          <div className="hidden sm:flex items-center bg-slate-950 px-2.5 py-0.5 rounded-md border border-slate-800 text-[11px] text-slate-400 font-mono">
            <span>localhost:3000</span>
          </div>
        </div>

        {/* Viewport switchers & refresh */}
        <div className="flex items-center gap-1.5">
          <div className="flex items-center bg-slate-800/80 p-0.5 rounded-lg border border-slate-700">
            <button
              onClick={() => setViewport('desktop')}
              className={`p-1 rounded text-xs transition ${
                viewport === 'desktop' ? 'bg-cyan-500 text-slate-950 shadow' : 'text-slate-400 hover:text-slate-200'
              }`}
              title="Desktop View (100%)"
            >
              <Monitor className="w-3.5 h-3.5" />
            </button>
            <button
              onClick={() => setViewport('tablet')}
              className={`p-1 rounded text-xs transition ${
                viewport === 'tablet' ? 'bg-cyan-500 text-slate-950 shadow' : 'text-slate-400 hover:text-slate-200'
              }`}
              title="Tablet View (768px)"
            >
              <Tablet className="w-3.5 h-3.5" />
            </button>
            <button
              onClick={() => setViewport('mobile')}
              className={`p-1 rounded text-xs transition ${
                viewport === 'mobile' ? 'bg-cyan-500 text-slate-950 shadow' : 'text-slate-400 hover:text-slate-200'
              }`}
              title="Mobile View (375px)"
            >
              <Smartphone className="w-3.5 h-3.5" />
            </button>
          </div>

          <button
            onClick={onRefresh}
            className="p-1.5 text-slate-400 hover:text-slate-200 hover:bg-slate-800 rounded-lg transition"
            title="Reload Preview"
          >
            <RotateCw className="w-3.5 h-3.5" />
          </button>
        </div>
      </div>

      {/* Error Banner if compilation error */}
      {compileError && (
        <div className="p-3 bg-rose-950/80 border-b border-rose-800/80 text-rose-200 text-xs flex items-start gap-2.5">
          <AlertTriangle className="w-4 h-4 text-rose-400 shrink-0 mt-0.5" />
          <div className="flex-1">
            <p className="font-bold text-rose-300">
              Syntax Error on Line {compileError.line}:
            </p>
            <p className="font-mono text-[11px] text-rose-200 mt-0.5">
              {compileError.message}
            </p>
            {compileError.suggestion && (
              <p className="text-amber-300 text-[11px] mt-1 font-sans">
                💡 <strong>Hint:</strong> {compileError.suggestion}
              </p>
            )}
          </div>
        </div>
      )}

      {/* Runtime Error Banner */}
      {!compileError && runtimeError && (
        <div className="p-3 bg-amber-950/80 border-b border-amber-800/80 text-amber-200 text-xs flex items-start gap-2.5">
          <AlertTriangle className="w-4 h-4 text-amber-400 shrink-0 mt-0.5" />
          <div className="flex-1">
            <p className="font-bold text-amber-300">Runtime Error:</p>
            <p className="font-mono text-[11px] text-amber-100 mt-0.5">
              {runtimeError.message}
            </p>
          </div>
        </div>
      )}

      {/* Preview Viewport Container */}
      <div className="flex-1 overflow-auto bg-slate-950 flex items-start justify-center p-2 sm:p-4">
        <div 
          className="h-full bg-[#0b0f19] rounded-xl shadow-2xl border border-slate-800/80 overflow-hidden transition-all duration-300 flex flex-col"
          style={{ width: viewportWidths[viewport], maxWidth: '100%' }}
        >
          <iframe
            key={renderCount}
            title="Live Output"
            srcDoc={sandboxHtml}
            sandbox="allow-scripts allow-modals"
            className="w-full flex-1 border-0"
          />
        </div>
      </div>
    </div>
  );
}

