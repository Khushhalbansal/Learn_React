import React from 'react';
import CodeMirror from '@uiw/react-codemirror';
import { javascript } from '@codemirror/lang-javascript';
import { vscodeDark } from '@uiw/codemirror-theme-vscode';
import { Copy, Check, AlertCircle, Sparkles, CheckCircle2 } from 'lucide-react';

export default function CodeEditor({
  code,
  onChange,
  onRun,
  compileError,
  fontSize = 14
}) {
  const [copied, setCopied] = React.useState(false);

  const handleCopy = () => {
    navigator.clipboard.writeText(code);
    setCopied(true);
    setTimeout(() => setCopied(false), 2000);
  };

  const lineCount = (code.match(/\n/g) || []).length + 1;

  return (
    <div className="flex-1 flex flex-col h-full bg-[#1e1e1e] overflow-hidden border-r border-slate-800">
      {/* Editor Header Bar */}
      <div className="h-9 bg-[#181818] border-b border-slate-800 px-3 flex items-center justify-between select-none">
        <div className="flex items-center gap-2">
          <span className="w-2.5 h-2.5 rounded-full bg-cyan-500/80 inline-block" />
          <span className="text-xs font-mono font-medium text-slate-300">App.jsx</span>
          <span className="text-[10px] text-slate-500 font-mono hidden sm:inline">(React 18 + JSX)</span>
        </div>

        <div className="flex items-center gap-2">
          {compileError ? (
            <span className="flex items-center gap-1 text-[11px] text-rose-400 font-medium bg-rose-500/10 px-2 py-0.5 rounded border border-rose-500/20">
              <AlertCircle className="w-3 h-3" />
              <span>Line {compileError.line}: Syntax Error</span>
            </span>
          ) : (
            <span className="flex items-center gap-1 text-[11px] text-emerald-400 font-medium bg-emerald-500/10 px-2 py-0.5 rounded border border-emerald-500/20 hidden sm:flex">
              <CheckCircle2 className="w-3 h-3" />
              <span>Syntax Valid</span>
            </span>
          )}

          <button
            onClick={handleCopy}
            className="flex items-center gap-1 text-[11px] text-slate-400 hover:text-slate-200 px-2 py-0.5 rounded hover:bg-slate-800 transition"
            title="Copy code to clipboard"
          >
            {copied ? <Check className="w-3 h-3 text-emerald-400" /> : <Copy className="w-3 h-3" />}
            <span>{copied ? 'Copied' : 'Copy'}</span>
          </button>
        </div>
      </div>

      {/* CodeMirror Surface */}
      <div className="flex-1 overflow-auto relative font-mono text-sm">
        <CodeMirror
          value={code}
          height="100%"
          theme={vscodeDark}
          extensions={[javascript({ jsx: true })]}
          onChange={onChange}
          onKeyDown={(e) => {
            if ((e.ctrlKey || e.metaKey) && e.key === 'Enter') {
              e.preventDefault();
              onRun();
            }
          }}
          basicSetup={{
            lineNumbers: true,
            highlightActiveLineGutter: true,
            highlightSpecialChars: true,
            history: true,
            foldGutter: true,
            drawSelection: true,
            dropCursor: true,
            allowMultipleSelections: true,
            indentOnInput: true,
            syntaxHighlighting: true,
            bracketMatching: true,
            closeBrackets: true,
            autocompletion: true,
            rectangularSelection: true,
            crosshairCursor: true,
            highlightActiveLine: true,
            highlightSelectionMatches: true,
            closeBracketsKeymap: true,
            defaultKeymap: true,
            searchKeymap: true,
            historyKeymap: true,
            foldKeymap: true,
            completionKeymap: true,
            lintKeymap: true,
          }}
          style={{ height: '100%', fontSize: `${fontSize}px` }}
        />
      </div>

      {/* Editor Status Bar */}
      <div className="h-6 bg-[#181818] border-t border-slate-800 px-3 flex items-center justify-between text-[11px] text-slate-500 font-mono select-none">
        <div className="flex items-center gap-3">
          <span>{lineCount} lines</span>
          <span>{code.length} characters</span>
        </div>
        <div className="flex items-center gap-3">
          <span className="hidden sm:inline">Press <kbd className="px-1 py-0.2 bg-slate-800 rounded text-slate-300">Ctrl+Enter</kbd> to Run</span>
          <span className="text-cyan-500/80">UTF-8</span>
        </div>
      </div>
    </div>
  );
}

