import { transform } from 'sucrase';

/**
 * Transpiles JSX and modern JS syntax using Sucrase in real-time.
 * Extracts deep metadata for lifecycle, hooks, and assignment requirements.
 */
export function transpileReactCode(userCode) {
  if (!userCode || !userCode.trim()) {
    return {
      success: false,
      error: {
        message: 'Editor is empty. Write a component function like function App() { return <h1>Hello</h1>; }',
        line: 1,
        column: 0
      }
    };
  }

  try {
    let cleanedCode = userCode
      .replace(/^\s*import\s+.*?;?\s*$/gm, '// [handled globally] $&')
      .replace(/^\s*export\s+default\s+/gm, 'const __defaultExport = ');

    const result = transform(cleanedCode, {
      transforms: ['jsx'],
      production: true
    });

    const visualMeta = extractVisualMetadata(userCode);

    return {
      success: true,
      code: result.code,
      visualMeta
    };
  } catch (err) {
    const parsedError = formatCompilationError(err, userCode);
    return {
      success: false,
      error: parsedError
    };
  }
}

function extractVisualMetadata(code) {
  const components = [];
  const hooks = [];
  const features = {
    hasMemo: /React\.memo|memo\s*\(/.test(code),
    hasUseMemo: /useMemo\s*\(/.test(code),
    hasUseCallback: /useCallback\s*\(/.test(code),
    hasUseRef: /useRef\s*\(/.test(code),
    hasUseReducer: /useReducer\s*\(/.test(code),
    hasUseContext: /useContext\s*\(/.test(code),
    hasFetch: /fetch\s*\(/.test(code),
    hasCleanup: /return\s*\(\s*\)\s*=>\s*\{[^}]*(?:clearInterval|removeEventListener|cleanup)/.test(code) || /return\s*\(\s*\)\s*=>/.test(code)
  };

  // Find component definitions
  const funcRegex = /(?:function\s+([A-Z][a-zA-Z0-9_]*)|(?:const|let|var)\s+([A-Z][a-zA-Z0-9_]*)\s*=\s*(?:React\.memo\(|memo\()?(?:\([^)]*\)|[a-zA-Z0-9_]+)\s*=>)/g;
  let match;
  while ((match = funcRegex.exec(code)) !== null) {
    const compName = match[1] || match[2];
    if (compName && !components.includes(compName)) {
      components.push(compName);
    }
  }

  // Find useState declarations
  const stateRegex = /const\s+\[\s*([a-zA-Z0-9_]+)\s*,\s*([a-zA-Z0-9_]+)\s*\]\s*=\s*useState\(([^)]*)\)/g;
  while ((match = stateRegex.exec(code)) !== null) {
    hooks.push({
      type: 'useState',
      name: match[1],
      setter: match[2],
      initialValue: match[3]?.trim() || 'undefined'
    });
  }

  // Find useMemo declarations
  const memoRegex = /const\s+([a-zA-Z0-9_]+)\s*=\s*useMemo\s*\(/g;
  while ((match = memoRegex.exec(code)) !== null) {
    hooks.push({
      type: 'useMemo',
      name: match[1],
      initialValue: 'Cached computation'
    });
  }

  // Find useCallback declarations
  const cbRegex = /const\s+([a-zA-Z0-9_]+)\s*=\s*useCallback\s*\(/g;
  while ((match = cbRegex.exec(code)) !== null) {
    hooks.push({
      type: 'useCallback',
      name: match[1],
      initialValue: 'Memoized callback'
    });
  }

  // Find useRef declarations
  const refRegex = /const\s+([a-zA-Z0-9_]+)\s*=\s*useRef\s*\(([^)]*)\)/g;
  while ((match = refRegex.exec(code)) !== null) {
    hooks.push({
      type: 'useRef',
      name: match[1],
      initialValue: match[2]?.trim() || 'undefined'
    });
  }

  // Find useEffect declarations
  const effectRegex = /useEffect\s*\(\s*(?:function|\([^)]*\)\s*=>|\(\)\s*=>)/g;
  let effectCount = 0;
  while ((match = effectRegex.exec(code)) !== null) {
    effectCount++;
    hooks.push({
      type: 'useEffect',
      name: `Effect #${effectCount}`,
      initialValue: 'Side-effect listener'
    });
  }

  return {
    components: components.length > 0 ? components : ['App'],
    hooks,
    features,
    hasApp: components.includes('App') || code.includes('function App') || code.includes('const App')
  };
}

function formatCompilationError(err, originalCode) {
  let line = 1;
  let column = 0;
  let message = err.message || 'Syntax error in React code';

  if (err.loc) {
    line = err.loc.line;
    column = err.loc.column;
  } else {
    const match = message.match(/\((\d+):(\d+)\)/);
    if (match) {
      line = parseInt(match[1], 10);
      column = parseInt(match[2], 10);
    }
  }

  let suggestion = 'Check your syntax near line ' + line + '.';
  if (message.includes('Unexpected token') || message.includes('Expected')) {
    suggestion = 'Check for an unclosed JSX tag like <div> or missing closing bracket `}` or `)`.';
  } else if (message.includes('Adjacent JSX elements')) {
    suggestion = 'Adjacent JSX elements must be wrapped in a single enclosing tag or empty Fragment (<> ... </>).';
  } else if (message.includes('Unterminated')) {
    suggestion = 'You might have an unclosed string quotation mark or JSX expression.';
  }

  return {
    message,
    line,
    column,
    suggestion
  };
}
