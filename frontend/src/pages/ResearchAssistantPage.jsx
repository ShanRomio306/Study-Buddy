import { useState } from 'react';
import { BrainCircuit, Sparkles, Trash2, Loader2, BookOpen, Lightbulb, List, ArrowRight, BookMarked } from 'lucide-react';

/* ─── Research result sections placeholder ───────────────────────────────── */
const PLACEHOLDER_SECTIONS = [
  {
    icon: BookOpen,
    title: 'Summary',
    content: 'This section provides a concise overview of the researched topic, synthesised from multiple sources by AI.',
    color: 'text-blue-600',
    bg: 'bg-blue-50',
    border: 'border-blue-200',
  },
  {
    icon: Lightbulb,
    title: 'Key Concepts',
    content: 'The most important ideas, definitions and theoretical frameworks related to this topic are presented here.',
    color: 'text-amber-600',
    bg: 'bg-amber-50',
    border: 'border-amber-200',
  },
  {
    icon: List,
    title: 'Examples',
    content: 'Real-world examples and case studies that illustrate how this topic manifests in practice.',
    color: 'text-emerald-600',
    bg: 'bg-emerald-50',
    border: 'border-emerald-200',
  },
  {
    icon: ArrowRight,
    title: 'Important Points',
    content: 'Critical points and highlights you should remember or explore further when studying this topic.',
    color: 'text-purple-600',
    bg: 'bg-purple-50',
    border: 'border-purple-200',
  },
  {
    icon: BookMarked,
    title: 'Further Reading',
    content: 'Suggested resources, books, papers and online references to deepen your understanding of this topic.',
    color: 'text-rose-600',
    bg: 'bg-rose-50',
    border: 'border-rose-200',
  },
];

const ResearchAssistantPage = () => {
  const [question,       setQuestion]       = useState('');
  const [researchResult, setResearchResult] = useState(null);
  const [isLoading,      setIsLoading]      = useState(false);

  const handleGenerateResearch = async () => {
    if (!question.trim()) return;
    setIsLoading(true);
    setResearchResult(null);
    try {
      // TODO: Connect backend API
      // const res  = await fetch('/api/ai/research/generate', { method: 'POST', headers: { 'Content-Type': 'application/json' }, body: JSON.stringify({ question }) });
      // const data = await res.json();
      // setResearchResult(data.research);
      await new Promise(r => setTimeout(r, 1200));
      setResearchResult(question); // placeholder — replace with actual API data
    } catch (err) {
      console.error('handleGenerateResearch error:', err);
    } finally {
      setIsLoading(false);
    }
  };

  const handleClear = () => {
    setQuestion('');
    setResearchResult(null);
  };

  return (
    <div className="animate-fade-in max-w-3xl mx-auto">
      {/* Hero */}
      <div className="text-center mb-10">
        <div className="inline-flex items-center justify-center w-16 h-16 rounded-2xl bg-blue-50 border border-blue-100 mb-5">
          <BrainCircuit className="w-8 h-8 text-blue-600" />
        </div>
        <h1 className="text-[30px] font-bold text-[#0F172A] tracking-tight mb-2">AI Research Assistant</h1>
        <p className="text-[15px] text-[#64748B]">Research any topic using AI-powered analysis.</p>
      </div>

      {/* Input card */}
      <div className="bg-white rounded-xl border border-[#E2E8F0] shadow-sm overflow-hidden mb-6 focus-within:border-blue-400 focus-within:ring-2 focus-within:ring-blue-500/15 transition-all">
        <textarea
          value={question}
          onChange={e => setQuestion(e.target.value)}
          rows={5}
          placeholder="Ask a question, paste notes, or describe a topic…"
          className="w-full px-5 pt-5 pb-3 text-[15px] text-[#0F172A] placeholder:text-slate-400 bg-transparent border-none focus:outline-none resize-none leading-relaxed"
        />
        <div className="flex items-center justify-between px-5 py-3 border-t border-[#E2E8F0] bg-slate-50/60">
          {(question.trim() || researchResult) ? (
            <button
              onClick={handleClear}
              className="flex items-center gap-1.5 text-[12px] font-medium text-slate-500 hover:text-red-600 hover:bg-red-50 px-2.5 py-1.5 rounded-lg transition-colors"
            >
              <Trash2 className="w-3.5 h-3.5" /> Clear
            </button>
          ) : <div />}

          <button
            onClick={handleGenerateResearch}
            disabled={isLoading || !question.trim()}
            className="flex items-center gap-2 px-5 py-2 bg-blue-600 hover:bg-blue-700 disabled:bg-blue-300 disabled:cursor-not-allowed text-white text-[13px] font-semibold rounded-xl shadow-sm transition-all"
          >
            {isLoading ? <Loader2 className="w-3.5 h-3.5 animate-spin" /> : <Sparkles className="w-3.5 h-3.5" />}
            {isLoading ? 'Researching…' : 'Generate Research'}
          </button>
        </div>
      </div>

      {/* Loading skeleton */}
      {isLoading && (
        <div className="space-y-3 animate-pulse">
          {[80, 60, 70, 50].map((w, i) => (
            <div key={i} className="h-4 bg-slate-200 rounded-full" style={{ width: `${w}%` }} />
          ))}
        </div>
      )}

      {/* Results */}
      {!isLoading && researchResult && (
        <div className="space-y-4 animate-fade-in">
          <div className="flex items-center gap-2 mb-2">
            <BrainCircuit className="w-4 h-4 text-blue-600" />
            <h2 className="text-[14px] font-semibold text-[#0F172A]">Research Report</h2>
            <span className="text-[12px] text-slate-400 italic ml-1">"{researchResult}"</span>
          </div>
          {PLACEHOLDER_SECTIONS.map(({ icon: Icon, title, content, color, bg, border }) => (
            <div key={title} className={`bg-white rounded-xl border ${border} p-5 flex gap-4 shadow-sm`}>
              <div className={`flex-shrink-0 w-9 h-9 rounded-xl ${bg} flex items-center justify-center`}>
                <Icon className={`w-4 h-4 ${color}`} />
              </div>
              <div>
                <h3 className="text-[14px] font-bold text-[#0F172A] mb-1">{title}</h3>
                <p className="text-[13px] text-[#64748B] leading-relaxed">{content}</p>
              </div>
            </div>
          ))}
        </div>
      )}

      {/* Empty state */}
      {!isLoading && !researchResult && (
        <div className="flex flex-col items-center justify-center py-16 text-center">
          <BrainCircuit className="w-10 h-10 text-slate-200 mb-3" />
          <p className="text-[14px] font-semibold text-slate-400 mb-1">No research generated yet</p>
          <p className="text-[12px] text-slate-300">Type a question or topic above and click Generate.</p>
        </div>
      )}
    </div>
  );
};

export default ResearchAssistantPage;
