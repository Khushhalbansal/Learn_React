export const CHAPTER_1_BASICS = [
  {
    id: '1-1-jsx-intro',
    chapter: 'Chapter 1: The Basics',
    chapterNumber: 1,
    title: '1.1 What is JSX & Returning Elements',
    badge: 'Beginner',
    summary: 'Learn how React uses JSX to combine JavaScript and HTML syntax into UI elements.',
    concept: `
### What is JSX?
JSX stands for **JavaScript XML**. It allows you to write HTML-like elements inside JavaScript!
Under the hood, JSX compiles to plain JavaScript calls:
\`<h1>Hello</h1>\` becomes \`React.createElement('h1', null, 'Hello')\`.

### Core Rules of JSX:
1. **Single Root Element**: Every component must return a single parent element (like a \`<div>\` or Fragment \`<>\`).
2. **JavaScript Expressions**: Wrap any JavaScript variable or calculation inside curly braces: \`{expression}\`.
3. **Attribute Names**: Use \`className\` instead of \`class\`, and \`htmlFor\` instead of \`for\`.
4. **Self-closing tags**: Tags with no children must close with \`/>\` (e.g. \`<img />\`, \`<input />\`).
    `,
    challenge: 'Change the userName, calculate an updated score in JSX {score * 10}, and click the button to inspect the console!',
    starterCode: `function App() {
  const userName = "Alex Rivers";
  const role = "React Beginner";
  const score = 15;
  const isOnline = true;

  console.log("JSX rendered! userName:", userName, "Score:", score);

  return (
    <div className="p-6 max-w-md mx-auto bg-slate-900 border border-slate-800 rounded-2xl shadow-xl text-white font-sans">
      <div className="flex items-center gap-4">
        <div className="w-14 h-14 rounded-full bg-gradient-to-tr from-cyan-500 to-blue-600 flex items-center justify-center text-xl font-bold text-white shadow-lg">
          {userName.charAt(0)}
        </div>
        <div>
          <h2 className="text-xl font-bold text-slate-100">{userName}</h2>
          <p className="text-sm text-cyan-400 font-medium">{role}</p>
        </div>
        <span className={\`ml-auto px-2.5 py-1 text-xs rounded-full font-semibold \${
          isOnline ? 'bg-emerald-500/20 text-emerald-400 border border-emerald-500/30' : 'bg-slate-700 text-slate-400'
        }\`}>
          {isOnline ? "• Online" : "Offline"}
        </span>
      </div>

      <div className="mt-5 p-4 bg-slate-800/60 rounded-xl border border-slate-700/50 space-y-2">
        <div className="flex justify-between text-sm">
          <span className="text-slate-400">Score Multiplier (15 * 10):</span>
          <span className="font-mono font-bold text-emerald-400">{score * 10} XP</span>
        </div>
        <div className="flex justify-between text-sm">
          <span className="text-slate-400">String Manipulation:</span>
          <span className="font-mono text-cyan-300">{userName.toUpperCase()}</span>
        </div>
      </div>

      <button 
        onClick={() => console.log("Button clicked inside JSX! Expressions evaluated cleanly.")}
        className="mt-6 w-full py-2.5 bg-gradient-to-r from-cyan-500 to-blue-600 hover:from-cyan-400 hover:to-blue-500 text-white font-semibold rounded-xl text-sm transition shadow-md active:scale-95"
      >
        Click Me & Inspect Console! 🚀
      </button>
    </div>
  );
}`,
    hint: 'Look at how {score * 10} and {userName.toUpperCase()} are embedded inside the JSX.',
    solution: `function App() {
  const userName = "Jordan Lee";
  const score = 25;
  return (
    <div className="p-6 max-w-md mx-auto bg-slate-900 text-white rounded-2xl">
      <h1 className="text-xl font-bold">{userName}</h1>
      <p className="text-cyan-400">Total XP: {score * 10}</p>
    </div>
  );
}`
  },
  {
    id: '1-2-components-and-nesting',
    title: '1.2 Functional Components & Composition',
    badge: 'Beginner',
    chapter: 'Chapter 1: The Basics',
    chapterNumber: 1,
    summary: 'Build modular, reusable Lego-like pieces called Components and compose them together.',
    concept: `
### What is a Component?
A React component is simply a JavaScript function that returns JSX markup!
- Always start component function names with a **Capital Letter** (e.g. \`Header\`, \`UserProfile\`, \`Badge\`).
- Lowercase tags like \`<div>\` or \`<p>\` are standard HTML elements.
- Capitalized tags tell React: *"Execute this custom component function and render what it returns!"*
- Complex UIs are made by nesting simple components inside each other.
    `,
    challenge: 'Notice the reusable <TopicCard /> component. Add a 4th card for "React Router" with its own icon and description!',
    starterCode: `// Reusable Sub-Component 1: Badge
function Badge({ text, color = "cyan" }) {
  const colors = {
    cyan: "bg-cyan-500/10 text-cyan-400 border-cyan-500/30",
    emerald: "bg-emerald-500/10 text-emerald-400 border-emerald-500/30",
    amber: "bg-amber-500/10 text-amber-400 border-amber-500/30",
  };

  return (
    <span className={\`px-2.5 py-0.5 rounded-full text-xs font-semibold border \${colors[color] || colors.cyan}\`}>
      {text}
    </span>
  );
}

// Reusable Sub-Component 2: TopicCard
function TopicCard({ icon, title, description, badgeText, badgeColor }) {
  console.log("TopicCard rendering for:", title);
  return (
    <div className="p-4 bg-slate-800/80 hover:bg-slate-800 rounded-xl border border-slate-700/60 transition-all hover:border-cyan-500/40">
      <div className="flex items-start justify-between">
        <span className="text-2xl">{icon}</span>
        <Badge text={badgeText} color={badgeColor} />
      </div>
      <h3 className="mt-2 text-base font-bold text-slate-100">{title}</h3>
      <p className="mt-1 text-xs text-slate-400 leading-relaxed">{description}</p>
    </div>
  );
}

// Parent Root Component: App
function App() {
  console.log("App component rendering reusable child components!");

  return (
    <div className="p-6 max-w-lg mx-auto bg-slate-900 border border-slate-800 rounded-2xl shadow-xl text-white font-sans">
      <div className="border-b border-slate-800 pb-4 mb-4">
        <h2 className="text-xl font-extrabold text-transparent bg-clip-text bg-gradient-to-r from-cyan-400 to-blue-500">
          Component Lego Blocks 🧱
        </h2>
        <p className="text-xs text-slate-400 mt-1">
          Each card below is the same TopicCard component reused with different props!
        </p>
      </div>

      <div className="space-y-3">
        <TopicCard 
          icon="🧩" 
          title="Components" 
          description="Independent and reusable bits of code that return UI elements."
          badgeText="Foundation"
          badgeColor="cyan"
        />
        <TopicCard 
          icon="📦" 
          title="Props" 
          description="Read-only inputs passed from parent components down to children."
          badgeText="Data Flow"
          badgeColor="emerald"
        />
        <TopicCard 
          icon="⚡" 
          title="State" 
          description="Component-level memory that triggers re-renders when modified."
          badgeText="Dynamic"
          badgeColor="amber"
        />
      </div>
    </div>
  );
}`,
    hint: 'Add: <TopicCard icon="🌐" title="Router" description="Client-side navigation" badgeText="Navigation" badgeColor="cyan" />',
    solution: `// Add inside App:
<TopicCard 
  icon="🌐" 
  title="React Router" 
  description="Client-side navigation between pages without refreshing."
  badgeText="Navigation"
  badgeColor="cyan"
/>`
  },
  {
    id: '1-3-props-basics',
    title: '1.3 Props: Passing Data Downwards',
    badge: 'Beginner',
    chapter: 'Chapter 1: The Basics',
    chapterNumber: 1,
    summary: 'Pass data and configuration from parent components to child components via props.',
    concept: `
### What are Props?
Props (short for properties) are how components receive data from their parent:
- **Unidirectional Data Flow**: Data flows strictly in one direction: **Parent ➔ Child**.
- **Read-Only**: A child component must never modify its own props!
- **Destructuring**: Destructure props directly in function parameters: \`function UserCard({ name, age, role }) { ... }\`.
- **Default Values**: Provide fallbacks: \`function UserCard({ role = "Member" }) { ... }\`.
    `,
    challenge: 'Add a new prop called discount (number) to ProductCard. If discount > 0, display a badge saying "Save X%!"',
    starterCode: `function ProductCard({ title, price, inStock, rating, category, onBuy }) {
  console.log("ProductCard rendered:", title, "Price:", price);

  return (
    <div className="p-4 bg-slate-800/90 rounded-xl border border-slate-700 hover:border-slate-600 transition flex flex-col justify-between">
      <div>
        <div className="flex items-center justify-between text-xs mb-2">
          <span className="text-slate-400 uppercase tracking-wider font-semibold">{category}</span>
          <span className="text-amber-400 font-bold">★ {rating}</span>
        </div>
        <h4 className="font-bold text-slate-100 text-base">{title}</h4>
        <div className="mt-2 flex items-baseline gap-2">
          <span className="text-lg font-black text-cyan-400">\${price}</span>
          <span className={\`text-xs \${inStock ? 'text-emerald-400' : 'text-rose-400'}\`}>
            {inStock ? "In Stock" : "Out of Stock"}
          </span>
        </div>
      </div>

      <button 
        disabled={!inStock}
        onClick={() => onBuy(title, price)}
        className={\`mt-4 w-full py-2 rounded-lg text-xs font-bold transition-all \${
          inStock 
            ? 'bg-cyan-500 hover:bg-cyan-400 text-slate-950 active:scale-95' 
            : 'bg-slate-700 text-slate-500 cursor-not-allowed'
        }\`}
      >
        {inStock ? "Add to Cart 🛒" : "Sold Out"}
      </button>
    </div>
  );
}

function App() {
  const handlePurchase = (name, price) => {
    console.log(\`[PURCHASE EVENT] Bought \${name} for \$\${price}!\`);
    alert(\`Added \${name} (\$\${price}) to your cart!\`);
  };

  return (
    <div className="p-6 max-w-lg mx-auto bg-slate-900 border border-slate-800 rounded-2xl shadow-xl text-white font-sans">
      <div className="mb-4">
        <h2 className="text-xl font-bold text-slate-100">Gear Shop 💻</h2>
        <p className="text-xs text-slate-400">Notice how props change the look and behavior of each card!</p>
      </div>

      <div className="grid grid-cols-2 gap-3">
        <ProductCard 
          title="Mechanical Keyboard" 
          price={89} 
          inStock={true} 
          rating={4.8} 
          category="Hardware"
          onBuy={handlePurchase}
        />
        <ProductCard 
          title="Wireless Gaming Mouse" 
          price={59} 
          inStock={false} 
          rating={4.5} 
          category="Hardware"
          onBuy={handlePurchase}
        />
      </div>
    </div>
  );
}`,
    hint: 'Add discount prop: function ProductCard({ title, price, discount = 0, ... }) and show {discount > 0 && <span>{discount}% OFF</span>}',
    solution: `function ProductCard({ title, price, inStock, rating, category, discount = 0, onBuy }) {
  return (
    <div className="p-4 bg-slate-800 rounded-xl">
      {discount > 0 && <span className="text-xs text-emerald-400 font-bold">{discount}% OFF</span>}
      <h4>{title} - \${price}</h4>
    </div>
  );
}`
  },
  {
    id: '1-4-props-children',
    title: '1.4 Component Composition with props.children',
    badge: 'Beginner',
    chapter: 'Chapter 1: The Basics',
    chapterNumber: 1,
    summary: 'Create flexible container components that wrap and display any nested JSX content.',
    concept: `
### What is \`props.children\`?
When you write:
\`\`\`jsx
<Card title="Hello">
  <p>This is nested inside the card!</p>
</Card>
\`\`\`
React automatically passes whatever is between the opening and closing tags as a special prop named **\`children\`**!
- This is the **Container Pattern** (or Composition pattern).
- It allows you to create generic modal dialogs, cards, sidebars, and layouts without hardcoding what goes inside them.
    `,
    challenge: 'Create a second <Panel variant="warning"> ... </Panel> with a warning message inside!',
    starterCode: `// Reusable Panel container component using props.children
function Panel({ title, variant = "info", children }) {
  const styles = {
    info: "border-cyan-500/40 bg-cyan-950/20 text-cyan-200",
    success: "border-emerald-500/40 bg-emerald-950/20 text-emerald-200",
    warning: "border-amber-500/40 bg-amber-950/20 text-amber-200"
  };

  return (
    <div className={\`p-4 rounded-xl border \${styles[variant] || styles.info} shadow-md mb-3\`}>
      <div className="flex items-center justify-between pb-2 mb-2 border-b border-slate-700/60 font-bold text-xs uppercase tracking-wider">
        <span>{title}</span>
        <span className="text-[10px] opacity-75 font-mono">{variant.toUpperCase()}</span>
      </div>
      {/* Whatever nested JSX was passed into <Panel> renders right here! */}
      <div className="text-xs leading-relaxed text-slate-300">
        {children}
      </div>
    </div>
  );
}

function App() {
  return (
    <div className="p-6 max-w-md mx-auto bg-slate-900 border border-slate-800 rounded-2xl shadow-xl text-white font-sans">
      <h2 className="text-xl font-bold mb-4">Composition with props.children 📦</h2>

      {/* Passing arbitrary JSX inside <Panel> */}
      <Panel title="System Notice" variant="info">
        <p>Your React environment is configured with <strong>Tailwind CSS</strong> and hot reload.</p>
        <button 
          onClick={() => console.log("Child button inside Panel clicked!")}
          className="mt-2 px-3 py-1 bg-cyan-500 text-slate-950 font-bold rounded text-[11px]"
        >
          Acknowledge
        </button>
      </Panel>

      <Panel title="Database Health" variant="success">
        <div className="flex items-center gap-2">
          <span className="w-2 h-2 rounded-full bg-emerald-400 animate-pulse" />
          <span>PostgreSQL connection healthy (latency: 1.2ms)</span>
        </div>
      </Panel>
    </div>
  );
}`,
    hint: 'Add: <Panel title="Security Warning" variant="warning"><p>Please change your password.</p></Panel>',
    solution: `// Add warning panel:
<Panel title="Security Alert" variant="warning">
  <p>Warning: 2 failed login attempts detected.</p>
</Panel>`
  },
  {
    id: '1-5-styling-react',
    title: '1.5 Styling in React (Tailwind & Inline Styles)',
    badge: 'Beginner',
    chapter: 'Chapter 1: The Basics',
    chapterNumber: 1,
    summary: 'Master styling React applications with Tailwind utility classes and dynamic inline style objects.',
    concept: `
### Ways to Style in React:
1. **Utility Classes (Tailwind CSS)**: Use \`className="bg-blue-500 p-4 rounded-xl"\`.
2. **Inline Style Objects**:
   - Written with double curly braces: \`style={{ color: "cyan", fontSize: 16 }}\`.
   - CSS property names use **camelCase** (\`backgroundColor\`, not \`background-color\`).
   - Numeric values like \`fontSize: 18\` default to pixels.
3. **Dynamic Conditional Classes**:
   \`className={\`p-4 rounded-xl \${isActive ? 'bg-cyan-500' : 'bg-slate-800'}\`}\`.
    `,
    challenge: 'Add a slider input to dynamically change the box width or border radius using inline styles style={{ borderRadius: `${radius}px` }}!',
    starterCode: `function App() {
  const [bgHue, setBgHue] = useState(190);
  const [padding, setPadding] = useState(24);
  const [rounded, setRounded] = useState(16);

  console.log("Current style parameters:", { bgHue, padding, rounded });

  return (
    <div className="p-6 max-w-md mx-auto bg-slate-900 border border-slate-800 rounded-2xl shadow-xl text-white font-sans">
      <h2 className="text-xl font-bold mb-1">Dynamic Styling in React 🎨</h2>
      <p className="text-xs text-slate-400 mb-4">Adjust sliders to see inline style objects and Tailwind classes react live</p>

      {/* Box with dynamic inline style object */}
      <div 
        style={{
          backgroundColor: \`hsl(\${bgHue}, 80%, 25%)\`,
          borderColor: \`hsl(\${bgHue}, 90%, 50%)\`,
          borderRadius: \`\${rounded}px\`,
          padding: \`\${padding}px\`
        }}
        className="border-2 shadow-2xl transition-all duration-200 text-center mb-6"
      >
        <span className="text-xs uppercase font-bold tracking-widest text-white/80 block mb-1">Live Styled Element</span>
        <p className="text-sm font-semibold text-white">
          style={'{'} backgroundColor: hsl({bgHue}, 80%, 25%) {'}'}
        </p>
      </div>

      {/* Interactive Style Controls */}
      <div className="space-y-3 bg-slate-800/60 p-4 rounded-xl border border-slate-700/60 text-xs">
        <div>
          <div className="flex justify-between mb-1">
            <span className="text-slate-400">Color Hue:</span>
            <span className="font-mono text-cyan-400 font-bold">{bgHue}°</span>
          </div>
          <input 
            type="range" min="0" max="360" value={bgHue}
            onChange={(e) => setBgHue(Number(e.target.value))}
            className="w-full accent-cyan-500 cursor-pointer"
          />
        </div>

        <div>
          <div className="flex justify-between mb-1">
            <span className="text-slate-400">Border Radius:</span>
            <span className="font-mono text-cyan-400 font-bold">{rounded}px</span>
          </div>
          <input 
            type="range" min="0" max="40" value={rounded}
            onChange={(e) => setRounded(Number(e.target.value))}
            className="w-full accent-cyan-500 cursor-pointer"
          />
        </div>
      </div>
    </div>
  );
}`,
    hint: 'Notice how style={{ backgroundColor: ... }} takes a JavaScript object!',
    solution: `// Dynamic styling pattern:
// style={{ borderRadius: \`\${rounded}px\`, padding: \`\${padding}px\` }}`
  }
];

