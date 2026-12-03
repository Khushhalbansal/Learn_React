/**
 * Generates the complete HTML string for the sandboxed iframe.
 * Handles console interception, state instrumentation, mock REST API for student records,
 * and lifecycle/performance event dispatching.
 */
export function generateSandboxHtml(compiledJs) {
  return `<!DOCTYPE html>
<html lang="en">
<head>
  <meta charset="UTF-8">
  <meta name="viewport" content="width=device-width, initial-scale=1.0">
  <title>React Sandbox Preview</title>
  
  <!-- Tailwind CSS CDN for instant styling -->
  <script src="https://cdn.tailwindcss.com"></script>
  <script>
    tailwind.config = {
      darkMode: 'class',
      theme: {
        extend: {
          colors: {
            brand: '#06b6d4'
          }
        }
      }
    }
  </script>

  <!-- React 18 Development builds -->
  <script src="https://unpkg.com/react@18.3.1/umd/react.development.js"></script>
  <script src="https://unpkg.com/react-dom@18.3.1/umd/react-dom.development.js"></script>

  <style>
    body {
      margin: 0;
      padding: 16px;
      background-color: #0b0f19;
      color: #f1f5f9;
      font-family: -apple-system, BlinkMacSystemFont, "Segoe UI", Roboto, sans-serif;
      overflow-x: hidden;
      min-height: 100vh;
      box-sizing: border-box;
    }
    
    #sandbox-error {
      display: none;
      background: rgba(225, 29, 72, 0.15);
      border: 1px solid rgba(225, 29, 72, 0.5);
      color: #fecdd3;
      padding: 16px;
      border-radius: 12px;
      margin: 12px 0;
      font-size: 13px;
      line-height: 1.5;
    }
    #sandbox-error pre {
      margin-top: 8px;
      font-family: ui-monospace, SFMono-Regular, Menlo, Monaco, Consolas, monospace;
      font-size: 11px;
      background: rgba(0, 0, 0, 0.4);
      padding: 8px;
      border-radius: 6px;
      overflow-x: auto;
    }
  </style>
</head>
<body>
  <div id="sandbox-error"></div>
  <div id="root"></div>

  <script>
    // 1. Serialization helper for sending objects to parent console
    function serializeValue(val, depth = 0) {
      if (depth > 3) return '[Nested Object]';
      if (val === null) return { type: 'null', value: 'null' };
      if (val === undefined) return { type: 'undefined', value: 'undefined' };
      if (typeof val === 'function') return { type: 'function', value: val.name ? 'ƒ ' + val.name + '()' : 'ƒ ()' };
      if (typeof val === 'symbol') return { type: 'symbol', value: val.toString() };
      if (typeof val === 'number') return { type: 'number', value: val };
      if (typeof val === 'boolean') return { type: 'boolean', value: val };
      if (typeof val === 'string') return { type: 'string', value: val };
      if (Array.isArray(val)) {
        return {
          type: 'array',
          value: val.slice(0, 20).map(v => serializeValue(v, depth + 1)),
          length: val.length
        };
      }
      if (val instanceof Error) {
        return { type: 'error', message: val.message, stack: val.stack };
      }
      if (typeof val === 'object') {
        const entries = {};
        const keys = Object.keys(val).slice(0, 15);
        for (const k of keys) {
          try {
            entries[k] = serializeValue(val[k], depth + 1);
          } catch(e) {
            entries[k] = { type: 'string', value: '[Unserializable]' };
          }
        }
        return { type: 'object', value: entries };
      }
      return { type: 'unknown', value: String(val) };
    }

    // 2. Intercept Console API
    const origConsole = {
      log: console.log,
      warn: console.warn,
      error: console.error,
      info: console.info,
      table: console.table,
      clear: console.clear,
      time: console.time,
      timeEnd: console.timeEnd
    };

    const timers = {};

    ['log', 'warn', 'error', 'info', 'table'].forEach(method => {
      console[method] = function(...args) {
        origConsole[method].apply(console, args);
        try {
          window.parent.postMessage({
            source: 'REACT_SANDBOX',
            type: 'CONSOLE_MESSAGE',
            level: method,
            args: args.map(a => serializeValue(a)),
            timestamp: new Date().toLocaleTimeString()
          }, '*');
        } catch(e) {}
      };
    });

    console.time = function(label) {
      timers[label] = performance.now();
      origConsole.time(label);
    };

    console.timeEnd = function(label) {
      const start = timers[label];
      const elapsed = start ? (performance.now() - start).toFixed(2) : 0;
      delete timers[label];
      console.log(label + ': ' + elapsed + 'ms');
      origConsole.timeEnd(label);
    };

    console.clear = function() {
      origConsole.clear();
      window.parent.postMessage({
        source: 'REACT_SANDBOX',
        type: 'CONSOLE_CLEAR'
      }, '*');
    };

    // 3. Error Reporting
    function reportError(msg, stack) {
      const errBox = document.getElementById('sandbox-error');
      if (errBox) {
        errBox.style.display = 'block';
        errBox.innerHTML = '<strong>Runtime Error:</strong> ' + msg + (stack ? '<pre>' + stack + '</pre>' : '');
      }
      window.parent.postMessage({
        source: 'REACT_SANDBOX',
        type: 'RUNTIME_ERROR',
        message: msg,
        stack: stack
      }, '*');
    }

    window.addEventListener('error', function(event) {
      reportError(event.message, event.error ? event.error.stack : '');
    });

    window.addEventListener('unhandledrejection', function(event) {
      reportError(event.reason ? (event.reason.message || String(event.reason)) : 'Unhandled Promise Rejection');
    });

    // 4. Mock REST API for Student Management System (/api/students/)
    // Simulates full Django REST Framework backend with CORS, CRUD, validation & latency!
    let mockStudentsDb = [
      { id: 1, roll_no: "CS101", name: "Aarav Sharma", department: "Computer Science", marks: 88 },
      { id: 2, roll_no: "CS102", name: "Diya Patel", department: "Computer Science", marks: 94 },
      { id: 3, roll_no: "IT101", name: "Rohan Gupta", department: "Information Tech", marks: 76 },
      { id: 4, roll_no: "EC101", name: "Sneha Rao", department: "Electronics", marks: 82 },
      { id: 5, roll_no: "ME101", name: "Vikram Singh", department: "Mechanical", marks: 71 },
      { id: 6, roll_no: "CS103", name: "Ananya Iyer", department: "Computer Science", marks: 91 },
      { id: 7, roll_no: "IT102", name: "Kunal Verma", department: "Information Tech", marks: 85 },
      { id: 8, roll_no: "EC102", name: "Pooja Nair", department: "Electronics", marks: 79 },
      { id: 9, roll_no: "ME102", name: "Arjun Reddy", department: "Mechanical", marks: 68 },
      { id: 10, roll_no: "CS104", name: "Ishaan Mehta", department: "Computer Science", marks: 95 }
    ];

    const originalFetch = window.fetch;
    window.fetch = async function(url, options = {}) {
      const urlStr = String(url);
      const method = (options.method || 'GET').toUpperCase();
      const startTime = performance.now();

      // Check if this request is targeting our mock /api/students endpoint
      if (urlStr.includes('/api/students')) {
        await new Promise(res => setTimeout(res, 250)); // simulate 250ms network latency

        let status = 200;
        let responseData = null;

        try {
          if (method === 'GET') {
            const matchId = urlStr.match(/\\/api\\/students\\/(\\d+)\\/?/);
            if (matchId) {
              const student = mockStudentsDb.find(s => s.id === parseInt(matchId[1]));
              if (student) {
                responseData = student;
              } else {
                status = 404;
                responseData = { detail: "Not found." };
              }
            } else {
              responseData = [...mockStudentsDb];
            }
          } else if (method === 'POST') {
            const body = typeof options.body === 'string' ? JSON.parse(options.body) : (options.body || {});
            if (!body.name || !body.roll_no) {
              status = 400;
              responseData = { error: "Roll number and student name are required." };
            } else {
              const newStudent = {
                id: Date.now(),
                roll_no: body.roll_no,
                name: body.name,
                department: body.department || "General",
                marks: parseInt(body.marks) || 0
              };
              mockStudentsDb.unshift(newStudent);
              status = 201;
              responseData = newStudent;
            }
          } else if (method === 'PUT' || method === 'PATCH') {
            const matchId = urlStr.match(/\\/api\\/students\\/(\\d+)\\/?/);
            const body = typeof options.body === 'string' ? JSON.parse(options.body) : (options.body || {});
            const studentId = matchId ? parseInt(matchId[1]) : (body.id || (mockStudentsDb[0] && mockStudentsDb[0].id));
            const idx = mockStudentsDb.findIndex(s => s.id === studentId);
            if (idx !== -1) {
              mockStudentsDb[idx] = { ...mockStudentsDb[idx], ...body };
              status = 200;
              responseData = mockStudentsDb[idx];
            } else {
              status = 404;
              responseData = { detail: "Student not found." };
            }
          } else if (method === 'DELETE') {
            const matchId = urlStr.match(/\\/api\\/students\\/(\\d+)\\/?/);
            if (matchId) {
              const deleteId = parseInt(matchId[1]);
              mockStudentsDb = mockStudentsDb.filter(s => s.id !== deleteId);
              status = 204;
              responseData = null;
            } else {
              status = 400;
              responseData = { detail: "Provide student ID to delete." };
            }
          }
        } catch(err) {
          status = 500;
          responseData = { error: err.message };
        }

        const duration = (performance.now() - startTime).toFixed(1);

        // Notify parent Network Activity Inspector
        window.parent.postMessage({
          source: 'REACT_SANDBOX',
          type: 'NETWORK_EVENT',
          method: method,
          url: urlStr,
          status: status,
          duration: duration + 'ms',
          timestamp: new Date().toLocaleTimeString(),
          responseSummary: responseData ? (Array.isArray(responseData) ? responseData.length + ' records' : JSON.stringify(responseData).slice(0, 60)) : 'No Content'
        }, '*');

        return new Response(status === 204 ? null : JSON.stringify(responseData), {
          status: status,
          headers: { 'Content-Type': 'application/json' }
        });
      }

      // Fallback to real fetch for external URLs
      return originalFetch.apply(window, arguments);
    };

    // 5. Instrument React for Visual State & Re-render Tracking
    if (window.React) {
      const { useState: originalUseState, useEffect: originalUseEffect } = React;
      let renderCount = 0;
      let hookTracker = [];

      React.useState = function(initialState) {
        const hookIdx = hookTracker.length;
        const [state, originalSetState] = originalUseState(initialState);
        
        hookTracker.push({ index: hookIdx, val: state });

        const trackedSetState = function(update) {
          const nextVal = typeof update === 'function' ? update(state) : update;
          window.parent.postMessage({
            source: 'REACT_SANDBOX',
            type: 'STATE_CHANGED',
            hookIndex: hookIdx,
            oldValue: serializeValue(state),
            newValue: serializeValue(nextVal),
            timestamp: Date.now()
          }, '*');
          return originalSetState(update);
        };

        return [state, trackedSetState];
      };

      window.__notifyRender = function(componentName) {
        renderCount++;
        window.parent.postMessage({
          source: 'REACT_SANDBOX',
          type: 'RENDER_PULSE',
          component: componentName || 'App',
          renderCount: renderCount,
          activeStates: hookTracker.map(h => ({ index: h.index, val: serializeValue(h.val) })),
          timestamp: Date.now()
        }, '*');
        hookTracker = [];
      };

      // Lifecycle notification probe
      window.__notifyLifecycle = function(stage, details) {
        window.parent.postMessage({
          source: 'REACT_SANDBOX',
          type: 'LIFECYCLE_EVENT',
          stage: stage, // 'MOUNT' | 'UPDATE' | 'CLEANUP' | 'UNMOUNT'
          details: details,
          timestamp: Date.now()
        }, '*');
      };
    }
  </script>

  <script>
    // Expose all React APIs and Hooks in local sandbox scope
    const { 
      useState, 
      useEffect, 
      useRef, 
      useMemo, 
      useCallback, 
      useReducer, 
      createContext, 
      useContext,
      Fragment,
      memo
    } = React;

    try {
      // Execute the user's compiled React code
      ${compiledJs}

      // Determine which component to mount
      let ComponentToRender = null;
      if (typeof App !== 'undefined') {
        ComponentToRender = App;
      } else if (typeof __defaultExport !== 'undefined') {
        ComponentToRender = __defaultExport;
      }

      if (ComponentToRender) {
        function TrackedRoot() {
          if (window.__notifyRender) {
            window.__notifyRender(ComponentToRender.name || 'App');
          }
          return React.createElement(ComponentToRender);
        }

        const rootEl = document.getElementById('root');
        const reactRoot = ReactDOM.createRoot(rootEl);
        reactRoot.render(React.createElement(TrackedRoot));
      } else {
        document.getElementById('root').innerHTML = 
          '<div style="padding: 24px; text-align: center; color: #94a3b8; font-size: 14px;">' +
          '💡 Define a component named <code>function App() { return &lt;h1&gt;...&lt;/h1&gt; }</code> to render it here!' +
          '</div>';
      }
    } catch(err) {
      reportError(err.message, err.stack);
    }
  </script>
</body>
</html>`;
}
