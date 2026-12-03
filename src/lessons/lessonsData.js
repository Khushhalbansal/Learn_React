import { CHAPTER_1_BASICS } from './chapters/ch1_basics';
import { CHAPTER_2_STATE_EVENTS } from './chapters/ch2_state_events';
import { CHAPTER_3_LISTS_CONDITIONAL } from './chapters/ch3_lists_conditional';
import { CHAPTER_4_EFFECTS_LIFECYCLE } from './chapters/ch4_effects_lifecycle';
import { CHAPTER_5_ADVANCED_HOOKS } from './chapters/ch5_advanced_hooks';
import { CHAPTER_6_ASSIGNMENTS } from './chapters/ch6_assignments';
import { CHAPTER_7_CAPSTONES } from './chapters/ch7_capstones';

export const CHAPTERS = [
  { id: 1, name: "Chapter 1: The Basics (Zero to One)", lessons: CHAPTER_1_BASICS },
  { id: 2, name: "Chapter 2: State & Events (Interactivity)", lessons: CHAPTER_2_STATE_EVENTS },
  { id: 3, name: "Chapter 3: Rendering Logic & Lists", lessons: CHAPTER_3_LISTS_CONDITIONAL },
  { id: 4, name: "Chapter 4: Side Effects & Lifecycle", lessons: CHAPTER_4_EFFECTS_LIFECYCLE },
  { id: 5, name: "Chapter 5: Advanced Hooks & Optimization", lessons: CHAPTER_5_ADVANCED_HOOKS },
  { id: 6, name: "Chapter 6: University Assignments", lessons: CHAPTER_6_ASSIGNMENTS },
  { id: 7, name: "Chapter 7: Master Capstone Projects", lessons: CHAPTER_7_CAPSTONES }
];

// Unified sequential lesson sequence (1.1 -> ... -> 7.2)
export const LESSONS = [
  ...CHAPTER_1_BASICS,
  ...CHAPTER_2_STATE_EVENTS,
  ...CHAPTER_3_LISTS_CONDITIONAL,
  ...CHAPTER_4_EFFECTS_LIFECYCLE,
  ...CHAPTER_5_ADVANCED_HOOKS,
  ...CHAPTER_6_ASSIGNMENTS,
  ...CHAPTER_7_CAPSTONES
];

export const PLAYGROUND_TEMPLATES = [
  {
    id: 'blank',
    name: 'Blank Canvas',
    description: 'Clean starter template for experimenting with any React ideas.',
    code: `function App() {
  const [message, setMessage] = useState("Hello React Explorer!");

  return (
    <div className="p-8 max-w-md mx-auto bg-slate-900 border border-slate-800 rounded-2xl shadow-xl text-white text-center font-sans">
      <div className="text-4xl mb-3">✨</div>
      <h2 className="text-2xl font-bold text-cyan-400">{message}</h2>
      <p className="text-xs text-slate-400 mt-2">
        Edit this code freely! Use Tailwind CSS, hooks, and inspect results.
      </p>

      <button 
        onClick={() => {
          const words = ["Incredible!", "Supercharged!", "Component Magic!", "React is awesome!"];
          const pick = words[Math.floor(Math.random() * words.length)];
          setMessage(pick);
          console.log("Updated message to:", pick);
        }}
        className="mt-6 px-4 py-2.5 bg-cyan-500 hover:bg-cyan-400 text-slate-950 font-bold rounded-xl text-xs transition active:scale-95"
      >
        Click to Randomize 🎲
      </button>
    </div>
  );
}`
  },
  {
    id: 'color-palette',
    name: 'Color Palette Studio',
    description: 'Interactive color picker and palette generator with state copy.',
    code: `function App() {
  const [colors, setColors] = useState([
    "#06b6d4", "#3b82f6", "#8b5cf6", "#ec4899", "#10b981"
  ]);

  const generateRandomColors = () => {
    const letters = '0123456789ABCDEF';
    const newColors = Array.from({ length: 5 }, () => {
      let color = '#';
      for (let i = 0; i < 6; i++) {
        color += letters[Math.floor(Math.random() * 16)];
      }
      return color;
    });
    setColors(newColors);
  };

  return (
    <div className="p-6 max-w-lg mx-auto bg-slate-900 border border-slate-800 rounded-2xl shadow-xl text-white font-sans">
      <div className="flex items-center justify-between mb-4">
        <div>
          <h2 className="text-lg font-bold">Palette Generator 🎨</h2>
          <p className="text-xs text-slate-400">Click a bar to log its hex code to console</p>
        </div>
        <button 
          onClick={generateRandomColors}
          className="px-3 py-1.5 bg-cyan-500 hover:bg-cyan-400 text-slate-950 font-bold rounded-lg text-xs"
        >
          New Palette 🎲
        </button>
      </div>

      <div className="grid grid-cols-5 gap-2 h-40">
        {colors.map((c, i) => (
          <div 
            key={i} 
            onClick={() => console.log(\`Selected color: \${c}\`)}
            style={{ backgroundColor: c }}
            className="rounded-xl flex flex-col justify-end p-2 cursor-pointer transition hover:scale-105 shadow-lg"
          >
            <span className="text-[10px] font-mono font-bold bg-slate-950/70 px-1 py-0.5 rounded text-center text-white backdrop-blur">
              {c}
            </span>
          </div>
        ))}
      </div>
    </div>
  );
}`
  }
];
