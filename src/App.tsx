import { useState, useEffect, useCallback, ReactNode } from 'react';
import { motion, AnimatePresence } from 'motion/react';
import { 
  ChevronLeft, 
  ChevronRight, 
  Sparkles, 
  Target, 
  MessageSquare, 
  Zap, 
  Layers, 
  UserCircle, 
  Layout, 
  ShieldAlert, 
  Lightbulb, 
  CheckCircle2, 
  XCircle,
  Code,
  FileText,
  Table,
  ListChecks,
  Rocket
} from 'lucide-react';

// --- Types ---

interface SlideData {
  id: number;
  title: string;
  subtitle?: string;
  content: ReactNode;
  bgColor?: string;
}

// --- Components ---

const Comparison = ({ bad, good }: { bad: string; good: string }) => (
  <div className="grid grid-cols-1 md:grid-cols-2 gap-6 w-full max-w-4xl mt-8">
    <div className="bg-red-900/20 border-2 border-red-900/30 rounded-2xl p-6 shadow-sm">
      <div className="flex items-center gap-2 text-red-400 font-bold mb-3 uppercase tracking-wider text-sm">
        <XCircle size={18} />
        Bad Prompt
      </div>
      <p className="text-slate-300 italic">"{bad}"</p>
    </div>
    <div className="bg-emerald-900/20 border-2 border-emerald-900/30 rounded-2xl p-6 shadow-sm">
      <div className="flex items-center gap-2 text-emerald-400 font-bold mb-3 uppercase tracking-wider text-sm">
        <CheckCircle2 size={18} />
        Good Prompt
      </div>
      <p className="text-slate-100 font-medium">"{good}"</p>
    </div>
  </div>
);

const Highlight = ({ children }: { children: ReactNode }) => (
  <span className="font-bold text-primary underline decoration-primary/30 underline-offset-4">
    {children}
  </span>
);

// --- App ---

export default function App() {
  const [currentSlide, setCurrentSlide] = useState(0);
  const [direction, setDirection] = useState(0);

  const slides: SlideData[] = [
    // Slide 1: Title Slide
    {
      id: 1,
      title: "Prompt Engineering Fundamentals",
      subtitle: "Talk Smart with AI, Get Smart Results",
      content: (
        <div className="flex flex-col items-center text-center">
          <motion.div 
            initial={{ scale: 0 }}
            animate={{ scale: 1 }}
            transition={{ type: "spring", delay: 0.2 }}
            className="w-24 h-24 bg-primary/20 rounded-full flex items-center justify-center mb-8"
          >
            <Sparkles className="text-primary" size={48} />
          </motion.div>
          <h1 className="text-5xl md:text-7xl font-display font-extrabold tracking-tight mb-4 text-slate-50">
            Prompt Engineering <br />
            <span className="text-primary">Fundamentals</span>
          </h1>
          <p className="text-xl md:text-2xl text-slate-400 font-medium max-w-2xl">
            Talk Smart with AI, Get Smart Results
          </p>
          <div className="mt-12 flex gap-4">
            <div className="px-4 py-2 bg-slate-800 rounded-full text-sm font-semibold text-slate-300">Beginner Friendly</div>
            <div className="px-4 py-2 bg-slate-800 rounded-full text-sm font-semibold text-slate-300">Practical Guide</div>
          </div>
        </div>
      )
    },
    // Slide 2: Hook
    {
      id: 2,
      title: "Same AI, different results… WHY?",
      content: (
        <div className="flex flex-col items-center w-full">
          <p className="text-2xl text-slate-300 mb-12 text-center max-w-2xl">
            The quality of the output depends entirely on the <Highlight>quality of your input</Highlight>.
          </p>
          <Comparison 
            bad="Write a story about a cat."
            good="Write a 200-word humorous story about a clumsy cat named 'Whiskers' who accidentally becomes a secret agent."
          />
          <p className="mt-12 text-slate-500 font-mono text-sm">Input = Everything</p>
        </div>
      )
    },
    // Slide 3: What is Prompt Engineering?
    {
      id: 3,
      title: "What is Prompt Engineering?",
      content: (
        <div className="grid grid-cols-1 md:grid-cols-2 gap-12 items-center max-w-5xl">
          <div className="space-y-8">
            <div className="flex gap-4 items-start">
              <div className="w-12 h-12 bg-blue-900/30 rounded-xl flex items-center justify-center shrink-0">
                <MessageSquare className="text-blue-400" />
              </div>
              <div>
                <h3 className="text-2xl font-bold mb-2 text-slate-100">Prompt</h3>
                <p className="text-slate-300 text-lg">A set of <Highlight>instructions</Highlight> or a question given to an AI model.</p>
              </div>
            </div>
            <div className="flex gap-4 items-start">
              <div className="w-12 h-12 bg-indigo-900/30 rounded-xl flex items-center justify-center shrink-0">
                <Target className="text-indigo-400" />
              </div>
              <div>
                <h3 className="text-2xl font-bold mb-2 text-slate-100">Engineering</h3>
                <p className="text-slate-300 text-lg">The process of <Highlight>designing and refining</Highlight> those instructions smartly.</p>
              </div>
            </div>
          </div>
          <div className="bg-slate-900 rounded-3xl p-8 text-white shadow-2xl border border-slate-800">
            <p className="text-xl font-medium leading-relaxed italic">
              "It's the art of talking to computers in a way they understand perfectly."
            </p>
          </div>
        </div>
      )
    },
    // Slide 4: FUNDAMENTAL 1 – Clarity
    {
      id: 4,
      title: "FUNDAMENTAL 1 – Clarity",
      content: (
        <div className="flex flex-col items-center w-full">
          <div className="flex items-center gap-3 mb-8">
            <Zap className="text-yellow-500" fill="currentColor" />
            <p className="text-2xl font-semibold text-slate-100">Be clear and specific</p>
          </div>
          <Comparison 
            bad="Explain AI"
            good="Explain Artificial Intelligence in 5 bullet points for a complete beginner."
          />
          <ul className="mt-12 space-y-4 text-lg text-slate-300">
            <li className="flex items-center gap-2"><CheckCircle2 className="text-emerald-500" size={20} /> Avoid vague words</li>
            <li className="flex items-center gap-2"><CheckCircle2 className="text-emerald-500" size={20} /> Specify the length</li>
            <li className="flex items-center gap-2"><CheckCircle2 className="text-emerald-500" size={20} /> Define the depth</li>
          </ul>
        </div>
      )
    },
    // Slide 6: FUNDAMENTAL 2 – Context
    {
      id: 5,
      title: "FUNDAMENTAL 2 – Context",
      content: (
        <div className="flex flex-col items-center w-full">
          <div className="flex items-center gap-3 mb-8">
            <Layers className="text-blue-500" />
            <p className="text-2xl font-semibold text-slate-100">Give background info</p>
          </div>
          <Comparison 
            bad="Explain recursion"
            good="Explain recursion to a 1st year CS student using a simple 'Russian Doll' analogy."
          />
          <div className="mt-12 p-6 bg-blue-900/20 rounded-2xl border border-blue-900/30 max-w-2xl">
            <p className="text-blue-300 font-medium">Context helps AI understand <span className="italic">who</span> it's talking to and <span className="italic">why</span>.</p>
          </div>
        </div>
      )
    },
    // Slide 7: FUNDAMENTAL 3 – Role Prompting
    {
      id: 6,
      title: "FUNDAMENTAL 3 – Role Prompting",
      content: (
        <div className="flex flex-col items-center w-full">
          <div className="flex items-center gap-3 mb-8">
            <UserCircle className="text-purple-500" />
            <p className="text-2xl font-semibold text-slate-100">Assign a role</p>
          </div>
          <div className="bg-slate-900 text-white p-8 rounded-3xl w-full max-w-2xl shadow-xl mb-12 border border-slate-800">
            <p className="text-xl font-mono">
              <span className="text-purple-400">"You are a</span> <span className="text-emerald-400 font-bold">Software Engineer</span> with 10 years of experience. Review this code for bugs..."
            </p>
          </div>
          <p className="text-lg text-slate-300 text-center max-w-xl">
            Telling AI <Highlight>who to be</Highlight> changes its tone, vocabulary, and expertise level instantly.
          </p>
        </div>
      )
    },
    // Slide 8: FUNDAMENTAL 4 – Output Format
    {
      id: 7,
      title: "FUNDAMENTAL 4 – Output Format",
      content: (
        <div className="flex flex-col items-center w-full">
          <div className="flex items-center gap-3 mb-8">
            <Layout className="text-pink-500" />
            <p className="text-2xl font-semibold text-slate-100">Tell AI how to respond</p>
          </div>
          <div className="grid grid-cols-2 md:grid-cols-4 gap-4 w-full max-w-4xl">
            {[
              { icon: <ListChecks />, label: "Bullet Points" },
              { icon: <Table />, label: "Tables" },
              { icon: <Code />, label: "Code Blocks" },
              { icon: <FileText />, label: "Step-by-step" }
            ].map((item, i) => (
              <div key={i} className="bg-slate-900 border border-slate-800 p-6 rounded-2xl flex flex-col items-center gap-3 shadow-sm hover:border-primary transition-colors">
                <div className="text-primary">{item.icon}</div>
                <span className="font-semibold text-slate-200">{item.label}</span>
              </div>
            ))}
          </div>
        </div>
      )
    },
    // Slide 9: FUNDAMENTAL 5 – Constraints
    {
      id: 8,
      title: "FUNDAMENTAL 5 – Constraints",
      content: (
        <div className="flex flex-col items-center w-full">
          <div className="flex items-center gap-3 mb-8">
            <ShieldAlert className="text-orange-500" />
            <p className="text-2xl font-semibold text-slate-100">Limit the output</p>
          </div>
          <div className="space-y-4 w-full max-w-2xl">
            <div className="bg-slate-900 p-4 rounded-xl flex justify-between items-center border border-slate-800">
              <span className="font-medium text-slate-300">Length Constraint</span>
              <span className="bg-slate-800 px-3 py-1 rounded-lg text-sm font-bold border border-slate-700 text-slate-100">"In 100 words"</span>
            </div>
            <div className="bg-slate-900 p-4 rounded-xl flex justify-between items-center border border-slate-800">
              <span className="font-medium text-slate-300">Quantity Constraint</span>
              <span className="bg-slate-800 px-3 py-1 rounded-lg text-sm font-bold border border-slate-700 text-slate-100">"Only 3 points"</span>
            </div>
            <div className="bg-slate-900 p-4 rounded-xl flex justify-between items-center border border-slate-800">
              <span className="font-medium text-slate-300">Tone Constraint</span>
              <span className="bg-slate-800 px-3 py-1 rounded-lg text-sm font-bold border border-slate-700 text-slate-100">"Beginner friendly"</span>
            </div>
          </div>
          <p className="mt-12 text-slate-500 italic">Constraints prevent AI from "rambling".</p>
        </div>
      )
    },
    // Slide 10: Anatomy of a Good Prompt
    {
      id: 9,
      title: "Anatomy of a Good Prompt",
      content: (
        <div className="grid grid-cols-1 md:grid-cols-2 gap-8 w-full max-w-5xl">
          <div className="space-y-4">
            {[
              { label: "Role", desc: "Who should the AI be?", color: "text-purple-400" },
              { label: "Task", desc: "What exactly do you want?", color: "text-blue-400" },
              { label: "Context", desc: "Background info & audience", color: "text-emerald-400" },
              { label: "Output Format", desc: "Table, list, code, etc.", color: "text-pink-400" },
              { label: "Constraints", desc: "Limits & rules", color: "text-orange-400" }
            ].map((item, i) => (
              <div key={i} className="bg-slate-900 p-4 rounded-2xl border border-slate-800 flex items-center gap-4">
                <div className={`text-xl font-bold w-32 ${item.color}`}>{item.label}</div>
                <div className="text-slate-400">{item.desc}</div>
              </div>
            ))}
          </div>
          <div className="bg-slate-900 p-8 rounded-3xl border border-slate-800 flex flex-col justify-center">
            <h4 className="text-primary font-bold mb-4 uppercase text-xs tracking-widest">The Result</h4>
            <p className="text-lg font-mono text-slate-200 leading-relaxed">
              "As a <span className="text-purple-400">tutor</span>, <span className="text-blue-400">explain quantum physics</span> <span className="text-emerald-400">to a 10-year-old</span> <span className="text-pink-400">in a story format</span> <span className="text-orange-400">under 200 words.</span>"
            </p>
          </div>
        </div>
      )
    },
    // Slide 11: Prompt Formula (Core Concept)
    {
      id: 10,
      title: "The Perfect Prompt Formula",
      content: (
        <div className="flex flex-col items-center w-full max-w-5xl">
          <div className="flex flex-wrap justify-center gap-4 items-center text-2xl md:text-3xl font-bold text-slate-100">
            <div className="bg-purple-900/30 px-6 py-3 rounded-2xl border-2 border-purple-900/40">Role</div>
            <span>+</span>
            <div className="bg-blue-900/30 px-6 py-3 rounded-2xl border-2 border-blue-900/40">Task</div>
            <span>+</span>
            <div className="bg-emerald-900/30 px-6 py-3 rounded-2xl border-2 border-emerald-900/40">Context</div>
            <span>+</span>
            <div className="bg-pink-900/30 px-6 py-3 rounded-2xl border-2 border-pink-900/40">Format</div>
            <span>+</span>
            <div className="bg-orange-900/30 px-6 py-3 rounded-2xl border-2 border-orange-900/40">Constraints</div>
          </div>
          <div className="mt-16 p-8 bg-slate-900 rounded-3xl text-white w-full shadow-2xl border border-slate-800">
            <p className="text-lg font-mono leading-relaxed">
              <span className="text-purple-400">"As a Career Coach,</span> <span className="text-blue-400">write a cover letter</span> <span className="text-emerald-400">for a Junior Web Dev role at Google.</span> <span className="text-pink-400">Use a professional tone</span> <span className="text-orange-400">and keep it under 300 words."</span>
            </p>
          </div>
        </div>
      )
    },
    // Slide 12: Example Transformation
    {
      id: 11,
      title: "Example Transformation",
      content: (
        <div className="space-y-6 w-full max-w-3xl">
          <div className="relative pl-12 pb-8 border-l-2 border-slate-800">
            <div className="absolute left-[-9px] top-0 w-4 h-4 rounded-full bg-red-500" />
            <h4 className="text-red-400 font-bold uppercase text-xs tracking-widest mb-2">Level 1: Bad</h4>
            <p className="text-slate-400 italic">"Help me with my assignment."</p>
          </div>
          <div className="relative pl-12 pb-8 border-l-2 border-slate-800">
            <div className="absolute left-[-9px] top-0 w-4 h-4 rounded-full bg-yellow-500" />
            <h4 className="text-yellow-400 font-bold uppercase text-xs tracking-widest mb-2">Level 2: Improved</h4>
            <p className="text-slate-400 italic">"Explain the concept of supply and demand for my economics assignment."</p>
          </div>
          <div className="relative pl-12">
            <div className="absolute left-[-9px] top-0 w-4 h-4 rounded-full bg-emerald-500 shadow-[0_0_10px_rgba(16,185,129,0.5)]" />
            <h4 className="text-emerald-400 font-bold uppercase text-xs tracking-widest mb-2">Level 3: Best</h4>
            <p className="text-slate-100 font-medium">"You are an Economics Professor. Explain supply and demand using real-world examples from the smartphone industry. Use 3 bullet points, suitable for a 1st-year college student."</p>
          </div>
        </div>
      )
    },
    // Slide 12: Common Mistakes
    {
      id: 12,
      title: "Common Mistakes",
      content: (
        <div className="space-y-6 w-full max-w-2xl">
          <div className="flex gap-4 items-center p-4 bg-red-900/20 rounded-xl border border-red-900/30">
            <XCircle className="text-red-400 shrink-0" />
            <p className="text-slate-200 font-medium">Being too vague (e.g., "Help me")</p>
          </div>
          <div className="flex gap-4 items-center p-4 bg-red-900/20 rounded-xl border border-red-900/30">
            <XCircle className="text-red-400 shrink-0" />
            <p className="text-slate-200 font-medium">No structure or formatting instructions</p>
          </div>
          <div className="flex gap-4 items-center p-4 bg-red-900/20 rounded-xl border border-red-900/30">
            <XCircle className="text-red-400 shrink-0" />
            <p className="text-slate-200 font-medium">Expecting perfection in the first try</p>
          </div>
          <div className="flex gap-4 items-center p-4 bg-red-900/20 rounded-xl border border-red-900/30">
            <XCircle className="text-red-400 shrink-0" />
            <p className="text-slate-200 font-medium">Not checking for "hallucinations" (AI lies)</p>
          </div>
        </div>
      )
    },
    // Slide 16: Pro Tips
    {
      id: 13,
      title: "Pro Tips",
      content: (
        <div className="grid grid-cols-1 md:grid-cols-2 gap-8 w-full max-w-4xl">
          <div className="flex gap-4">
            <div className="w-10 h-10 bg-primary/20 rounded-full flex items-center justify-center shrink-0">
              <Lightbulb className="text-primary" size={20} />
            </div>
            <div>
              <h4 className="font-bold text-lg mb-1 text-slate-100">Iterate!</h4>
              <p className="text-slate-400">If the first result isn't great, refine your prompt. It's a conversation.</p>
            </div>
          </div>
          <div className="flex gap-4">
            <div className="w-10 h-10 bg-primary/20 rounded-full flex items-center justify-center shrink-0">
              <Lightbulb className="text-primary" size={20} />
            </div>
            <div>
              <h4 className="font-bold text-lg mb-1 text-slate-100">Break it down</h4>
              <p className="text-slate-400">Don't ask for a whole book. Ask for an outline, then each chapter.</p>
            </div>
          </div>
          <div className="flex gap-4">
            <div className="w-10 h-10 bg-primary/20 rounded-full flex items-center justify-center shrink-0">
              <Lightbulb className="text-primary" size={20} />
            </div>
            <div>
              <h4 className="font-bold text-lg mb-1 text-slate-100">Use Examples</h4>
              <p className="text-slate-400">Show, don't just tell. AI is a master of pattern matching.</p>
            </div>
          </div>
          <div className="flex gap-4">
            <div className="w-10 h-10 bg-primary/20 rounded-full flex items-center justify-center shrink-0">
              <Lightbulb className="text-primary" size={20} />
            </div>
            <div>
              <h4 className="font-bold text-lg mb-1 text-slate-100">Combine!</h4>
              <p className="text-slate-400">Use Role + Context + Format together for the best results.</p>
            </div>
          </div>
        </div>
      )
    },
    // Slide 17: Tools You Can Use
    {
      id: 14,
      title: "Tools You Can Use",
      content: (
        <div className="grid grid-cols-2 md:grid-cols-4 gap-6 w-full max-w-5xl">
          {[
            { name: "ChatGPT", desc: "The versatile all-rounder", color: "bg-emerald-900/20 border-emerald-900/30 text-emerald-400" },
            { name: "Gemini", desc: "Google's powerful AI", color: "bg-blue-900/20 border-blue-900/30 text-blue-400" },
            { name: "Claude", desc: "Great for long reading", color: "bg-orange-900/20 border-orange-900/30 text-orange-400" },
            { name: "Notion AI", desc: "Built into your notes", color: "bg-slate-800 border-slate-700 text-slate-100" }
          ].map((tool, i) => (
            <div key={i} className={`p-6 rounded-3xl border-2 flex flex-col items-center text-center gap-4 ${tool.color}`}>
              <div className="w-12 h-12 bg-white/10 rounded-2xl flex items-center justify-center">
                <Rocket size={24} />
              </div>
              <div>
                <h4 className="font-bold text-xl mb-1">{tool.name}</h4>
                <p className="text-sm opacity-70">{tool.desc}</p>
              </div>
            </div>
          ))}
        </div>
      )
    },
    // Slide 18: Closing
    {
      id: 15,
      title: "Start Practicing Today!",
      content: (
        <div className="flex flex-col items-center text-center">
          <motion.div 
            animate={{ 
              scale: [1, 1.1, 1],
              rotate: [0, 5, -5, 0]
            }}
            transition={{ 
              duration: 4, 
              repeat: Infinity,
              ease: "easeInOut"
            }}
            className="w-32 h-32 bg-primary rounded-3xl flex items-center justify-center mb-12 shadow-2xl shadow-primary/40"
          >
            <Rocket className="text-white" size={64} />
          </motion.div>
          <h2 className="text-4xl md:text-6xl font-display font-extrabold mb-8 text-slate-50">
            AI is powerful. <br />
            <span className="text-primary">Your prompts</span> decide the power.
          </h2>
          <p className="text-xl text-slate-400 max-w-xl mb-12">
            The future belongs to those who know how to talk to machines effectively.
          </p>
          <button 
            onClick={() => setCurrentSlide(0)}
            className="px-8 py-4 bg-slate-100 text-slate-900 rounded-2xl font-bold hover:bg-slate-200 transition-all active:scale-95 shadow-lg"
          >
            Back to Start
          </button>
        </div>
      )
    }
  ];

  const nextSlide = useCallback(() => {
    if (currentSlide < slides.length - 1) {
      setDirection(1);
      setCurrentSlide(prev => prev + 1);
    }
  }, [currentSlide, slides.length]);

  const prevSlide = useCallback(() => {
    if (currentSlide > 0) {
      setDirection(-1);
      setCurrentSlide(prev => prev - 1);
    }
  }, [currentSlide]);

  useEffect(() => {
    const handleKeyDown = (e: KeyboardEvent) => {
      if (e.key === 'ArrowRight' || e.key === ' ') nextSlide();
      if (e.key === 'ArrowLeft') prevSlide();
    };
    window.addEventListener('keydown', handleKeyDown);
    return () => window.removeEventListener('keydown', handleKeyDown);
  }, [nextSlide, prevSlide]);

  return (
    <div className="relative h-screen w-full bg-slate-950 overflow-hidden selection:bg-primary/20">
      {/* Background Decoration */}
      <div className="absolute top-0 left-0 w-full h-full pointer-events-none opacity-20">
        <div className="absolute top-[-10%] right-[-10%] w-[40%] h-[40%] bg-primary/20 blur-[120px] rounded-full" />
        <div className="absolute bottom-[-10%] left-[-10%] w-[40%] h-[40%] bg-secondary/20 blur-[120px] rounded-full" />
      </div>

      {/* Header / Progress */}
      <div className="absolute top-0 left-0 w-full p-6 z-20 flex justify-between items-center">
        <div className="flex items-center gap-2">
          <div className="w-8 h-8 bg-primary rounded-lg flex items-center justify-center">
            <Sparkles className="text-white" size={16} />
          </div>
          <span className="font-display font-bold text-slate-100 tracking-tight">PromptMaster</span>
        </div>
        <div className="flex gap-1">
          {slides.map((_, i) => (
            <div 
              key={i} 
              className={`h-1.5 rounded-full transition-all duration-300 ${
                i === currentSlide ? 'w-8 bg-primary' : 'w-2 bg-slate-800'
              }`} 
            />
          ))}
        </div>
        <div className="text-xs font-mono text-slate-500">
          {currentSlide + 1} / {slides.length}
        </div>
      </div>

      {/* Main Content */}
      <main className="relative h-full w-full flex items-center justify-center">
        <AnimatePresence initial={false} custom={direction}>
          <motion.div
            key={currentSlide}
            custom={direction}
            variants={{
              enter: (direction: number) => ({
                x: direction > 0 ? 1000 : -1000,
                opacity: 0,
                scale: 0.95
              }),
              center: {
                zIndex: 1,
                x: 0,
                opacity: 1,
                scale: 1
              },
              exit: (direction: number) => ({
                zIndex: 0,
                x: direction < 0 ? 1000 : -1000,
                opacity: 0,
                scale: 0.95
              })
            }}
            initial="enter"
            animate="center"
            exit="exit"
            transition={{
              x: { type: "spring", stiffness: 300, damping: 30 },
              opacity: { duration: 0.2 },
              scale: { duration: 0.3 }
            }}
            className="absolute inset-0 flex flex-col items-center justify-center p-8 md:p-16"
          >
            {currentSlide !== 0 && currentSlide !== slides.length - 1 && (
              <motion.h2 
                initial={{ opacity: 0, y: -20 }}
                animate={{ opacity: 1, y: 0 }}
                className="text-sm font-bold uppercase tracking-[0.3em] text-primary mb-8"
              >
                {slides[currentSlide].title}
              </motion.h2>
            )}
            {slides[currentSlide].content}
          </motion.div>
        </AnimatePresence>
      </main>

      {/* Navigation Controls */}
      <div className="absolute bottom-0 left-0 w-full p-8 z-20 flex justify-between items-center">
        <button 
          onClick={prevSlide}
          disabled={currentSlide === 0}
          className={`p-4 rounded-2xl transition-all ${
            currentSlide === 0 ? 'opacity-0 pointer-events-none' : 'bg-slate-900 shadow-md hover:shadow-lg active:scale-95 border border-slate-800'
          }`}
        >
          <ChevronLeft className="text-slate-100" />
        </button>
        
        <div className="hidden md:flex items-center gap-4 text-slate-500 text-sm font-medium">
          <span className="px-2 py-1 bg-slate-900 rounded border border-slate-800">Space</span>
          <span>or</span>
          <span className="px-2 py-1 bg-slate-900 rounded border border-slate-800">Arrow Keys</span>
          <span>to navigate</span>
        </div>

        <button 
          onClick={nextSlide}
          disabled={currentSlide === slides.length - 1}
          className={`p-4 rounded-2xl transition-all ${
            currentSlide === slides.length - 1 ? 'opacity-0 pointer-events-none' : 'bg-primary shadow-lg shadow-primary/20 hover:shadow-xl active:scale-95 text-white'
          }`}
        >
          <ChevronRight />
        </button>
      </div>
    </div>
  );
}

