import React, { useState } from 'react';
import { 
  Terminal, 
  Trash2, 
  Search, 
  AlertTriangle, 
  AlertCircle, 
  Info, 
  ChevronRight, 
  ChevronDown,
  CornerDownLeft,
  Sparkles
} from 'lucide-react';

export default function ConsoleOutput({
  logs,
  onClearLogs,
  onSendTestLog
}) {
  const [filterLevel, setFilterLevel] = useState('all'); // 'all' | 'log' | 'warn' | 'error'
  const [searchQuery, setSearchQuery] = useState('');
  const [customCommand, setCustomCommand] = useState('');

  // Filter logs by level & search query
  const filteredLogs = logs.filter(log => {
    if (filterLevel !== 'all' && log.level !== filterLevel) return false;
    if (searchQuery.trim()) {
      const q = searchQuery.toLowerCase();
      const stringified = JSON.stringify(log.args).toLowerCase();
      return stringified.includes(q);
    }
    return true;
  });

  const handleCommandSubmit = (e) => {
    e.preventDefault();
    if (!customCommand.trim()) return;
    onSendTestLog(customCommand);
    setCustomCommand('');
  };

  return (
    <div className="flex-1 flex flex-col h-full bg-[#12141c] overflow-hidden text-slate-200 font-mono text-xs">
      {/* Console Toolbar */}
      <div className="h-9 bg-slate-900 border-b border-slate-800 px-3 flex items-center justify-between select-none">
        <div className="flex items-center gap-2">
          <Terminal className="w-4 h-4 text-cyan-400" />
          <span className="font-bold text-slate-300 font-sans text-xs">Console Output</span>

          {/* Level Filter Tabs */}
          <div className="flex items-center bg-slate-950 p-0.5 rounded-lg border border-slate-800 ml-2">
            {['all', 'log', 'warn', 'error'].map(lvl => (
              <button
                key={lvl}
                onClick={() => setFilterLevel(lvl)}
                className={`px-2 py-0.5 rounded text-[11px] font-sans font-medium capitalize transition ${
                  filterLevel === lvl 
                    ? 'bg-cyan-500 text-slate-950 shadow font-bold' 
                    : 'text-slate-400 hover:text-slate-200'
                }`}
              >
                {lvl}
              </button>
            ))}
          </div>
        </div>

        <div className="flex items-center gap-2">
          {/* Search Input */}
          <div className="relative hidden sm:block">
            <Search className="w-3 h-3 text-slate-500 absolute left-2 top-2" />
            <input 
              type="text"
              value={searchQuery}
              onChange={(e) => setSearchQuery(e.target.value)}
              placeholder="Filter logs..."
              className="pl-6 pr-2 py-0.5 bg-slate-950 border border-slate-800 rounded-md text-[11px] text-slate-300 placeholder-slate-600 focus:outline-none focus:border-cyan-500 w-28 sm:w-36"
            />
          </div>

          {/* Clear Button */}
          <button
            onClick={onClearLogs}
            className="p-1 text-slate-400 hover:text-slate-200 hover:bg-slate-800 rounded transition"
            title="Clear Console"
          >
            <Trash2 className="w-3.5 h-3.5" />
          </button>
        </div>
      </div>

      {/* Console Messages List */}
      <div className="flex-1 overflow-auto p-2 space-y-1 divide-y divide-slate-800/40">
        {filteredLogs.length === 0 ? (
          <div className="p-8 text-center text-slate-500 font-sans text-xs">
            <Terminal className="w-8 h-8 text-slate-600 mx-auto mb-2 opacity-50" />
            <p>No console messages recorded yet.</p>
            <p className="text-[11px] text-slate-600 mt-1">
              Add <code>console.log(...)</code> in your component to see outputs here!
            </p>
          </div>
        ) : (
          filteredLogs.map((log, idx) => (
            <div 
              key={idx}
              className={`p-2 rounded flex items-start gap-2.5 transition-colors ${
                log.level === 'error' 
                  ? 'bg-rose-950/20 text-rose-300 border-l-2 border-rose-500' 
                  : log.level === 'warn' 
                  ? 'bg-amber-950/20 text-amber-300 border-l-2 border-amber-500' 
                  : 'hover:bg-slate-900/60 text-slate-300'
              }`}
            >
              {/* Level icon */}
              <div className="mt-0.5 shrink-0">
                {log.level === 'error' && <AlertCircle className="w-3.5 h-3.5 text-rose-400" />}
                {log.level === 'warn' && <AlertTriangle className="w-3.5 h-3.5 text-amber-400" />}
                {log.level === 'info' && <Info className="w-3.5 h-3.5 text-blue-400" />}
                {log.level === 'log' && <span className="text-[10px] text-cyan-400 font-bold">›</span>}
              </div>

              {/* Log arguments rendered */}
              <div className="flex-1 flex flex-wrap gap-2 items-baseline overflow-x-auto">
                {log.args.map((arg, i) => (
                  <ConsoleItem key={i} item={arg} />
                ))}
              </div>

              {/* Timestamp */}
              <span className="text-[10px] text-slate-600 shrink-0 select-none">
                {log.timestamp}
              </span>
            </div>
          ))
        )}
      </div>

      {/* Interactive Command Prompt */}
      <form onSubmit={handleCommandSubmit} className="h-8 bg-slate-900 border-t border-slate-800 px-3 flex items-center gap-2">
        <span className="text-cyan-400 font-bold select-none">›</span>
        <input 
          type="text"
          value={customCommand}
          onChange={(e) => setCustomCommand(e.target.value)}
          placeholder="Test an expression (e.g. 2 + 2 or console.log('Testing!'))..."
          className="flex-1 bg-transparent text-slate-200 placeholder-slate-600 focus:outline-none text-[11px]"
        />
        <button
          type="submit"
          className="text-slate-500 hover:text-cyan-400 transition"
          title="Run expression"
        >
          <CornerDownLeft className="w-3.5 h-3.5" />
        </button>
      </form>
    </div>
  );
}

function ConsoleItem({ item }) {
  const [isExpanded, setIsExpanded] = useState(false);

  if (!item) return <span className="text-slate-500">null</span>;

  if (item.type === 'string') {
    return <span className="text-emerald-400">"{item.value}"</span>;
  }
  if (item.type === 'number') {
    return <span className="text-cyan-400">{item.value}</span>;
  }
  if (item.type === 'boolean') {
    return <span className="text-amber-400">{String(item.value)}</span>;
  }
  if (item.type === 'null' || item.type === 'undefined') {
    return <span className="text-slate-500 italic">{item.value}</span>;
  }
  if (item.type === 'function') {
    return <span className="text-purple-400 italic">{item.value}</span>;
  }
  if (item.type === 'array') {
    return (
      <span className="inline-flex items-center gap-1">
        <button 
          onClick={() => setIsExpanded(!isExpanded)}
          className="text-slate-400 hover:text-slate-200 font-bold"
        >
          [{item.length}] {isExpanded ? '▼' : '▶'}
        </button>
        {isExpanded ? (
          <span className="bg-slate-950 p-1.5 rounded border border-slate-800 inline-block space-x-1">
            {item.value.map((v, idx) => (
              <span key={idx}>
                <span className="text-slate-500 text-[10px]">{idx}: </span>
                <ConsoleItem item={v} />
                {idx < item.value.length - 1 && ', '}
              </span>
            ))}
          </span>
        ) : (
          <span className="text-slate-400">Array({item.length})</span>
        )}
      </span>
    );
  }
  if (item.type === 'object') {
    const keys = Object.keys(item.value || {});
    return (
      <span className="inline-flex items-baseline gap-1">
        <button 
          onClick={() => setIsExpanded(!isExpanded)}
          className="text-slate-400 hover:text-slate-200 font-bold"
        >
          {isExpanded ? '▼ {' : '▶ {'}
        </button>
        {isExpanded ? (
          <div className="bg-slate-950 p-2 rounded border border-slate-800 my-1 block space-y-1">
            {keys.map(k => (
              <div key={k} className="flex gap-2 text-[11px]">
                <span className="text-cyan-400">{k}:</span>
                <ConsoleItem item={item.value[k]} />
              </div>
            ))}
            <span className="text-slate-400">{'}'}</span>
          </div>
        ) : (
          <span className="text-slate-400">
            {keys.slice(0, 3).map(k => `${k}: ...`).join(', ')} {'}'}
          </span>
        )}
      </span>
    );
  }

  return <span>{String(item.value || item)}</span>;
}

