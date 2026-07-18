import { useState } from 'react';
import { Sparkles, BookOpen, Clock, ChevronRight, Trash2, Edit2, Check, X, ChevronLeft } from 'lucide-react';

/* ─── Placeholder deck data ─────────────────────────────────────────────── */
const INITIAL_DECKS = [
  {
    id: 1,
    subject: 'React Fundamentals',
    description: 'Core concepts, hooks, state management and component lifecycle.',
    difficulty: 'Medium',
    totalCards: 12,
    lastUpdated: '2 hours ago',
    cards: [
      { id: 1, front: 'What is React?', back: 'A JavaScript library for building user interfaces, developed by Meta.' },
      { id: 2, front: 'What is JSX?', back: 'A syntax extension for JavaScript that looks like HTML and is used with React.' },
      { id: 3, front: 'What is a Hook?', back: 'A special function that lets you "hook into" React state and lifecycle features from function components.' },
    ],
  },
  {
    id: 2,
    subject: 'Data Structures',
    description: 'Arrays, linked lists, trees, graphs and sorting algorithms.',
    difficulty: 'Hard',
    totalCards: 20,
    lastUpdated: '1 day ago',
    cards: [
      { id: 1, front: 'What is a Binary Tree?', back: 'A tree data structure where each node has at most two children: left and right.' },
      { id: 2, front: 'What is Big-O Notation?', back: 'A mathematical notation describing the limiting behaviour of a function, used to classify algorithm efficiency.' },
    ],
  },
  {
    id: 3,
    subject: 'Tailwind CSS',
    description: 'Utility-first classes, responsive design and customisation.',
    difficulty: 'Easy',
    totalCards: 8,
    lastUpdated: '3 days ago',
    cards: [
      { id: 1, front: 'What is Tailwind CSS?', back: 'A utility-first CSS framework for rapidly building custom designs without leaving your HTML.' },
    ],
  },
];

/* ─── Difficulty badge ───────────────────────────────────────────────────── */
const DifficultyBadge = ({ level }) => {
  const map = {
    Easy:         'bg-emerald-50 text-emerald-700 border-emerald-200',
    Beginner:     'bg-emerald-50 text-emerald-700 border-emerald-200',
    Medium:       'bg-amber-50   text-amber-700   border-amber-200',
    Intermediate: 'bg-amber-50   text-amber-700   border-amber-200',
    Hard:         'bg-red-50     text-red-700     border-red-200',
    Advanced:     'bg-red-50     text-red-700     border-red-200',
  };
  return (
    <span className={`inline-flex items-center px-2 py-0.5 rounded-full border text-[11px] font-bold uppercase tracking-wide ${map[level] ?? 'bg-slate-100 text-slate-600 border-slate-200'}`}>
      {level}
    </span>
  );
};

/* ─── Single editable flashcard ─────────────────────────────────────────── */
const FlashCard = ({ card, onSave, onDelete }) => {
  const [editing, setEditing]   = useState(false);
  const [front, setFront]       = useState(card.front);
  const [back,  setBack]        = useState(card.back);

  const handleSave = () => { onSave(card.id, front, back); setEditing(false); };
  const handleCancel = () => { setFront(card.front); setBack(card.back); setEditing(false); };

  if (editing) {
    return (
      <div className="bg-white rounded-xl border border-[#E2E8F0] shadow-sm p-6 flex flex-col gap-4">
        <div>
          <label className="block text-xs font-semibold text-slate-500 uppercase tracking-wider mb-1.5">Front</label>
          <textarea
            value={front}
            onChange={e => setFront(e.target.value)}
            rows={3}
            className="w-full px-3.5 py-2.5 bg-slate-50 border border-[#E2E8F0] rounded-xl text-[14px] text-[#0F172A] placeholder:text-slate-400 focus:outline-none focus:border-blue-500 focus:ring-2 focus:ring-blue-500/20 resize-none transition-all"
          />
        </div>
        <div>
          <label className="block text-xs font-semibold text-slate-500 uppercase tracking-wider mb-1.5">Back</label>
          <textarea
            value={back}
            onChange={e => setBack(e.target.value)}
            rows={3}
            className="w-full px-3.5 py-2.5 bg-slate-50 border border-[#E2E8F0] rounded-xl text-[14px] text-[#0F172A] placeholder:text-slate-400 focus:outline-none focus:border-blue-500 focus:ring-2 focus:ring-blue-500/20 resize-none transition-all"
          />
        </div>
        <div className="flex justify-end gap-2 pt-1">
          <button onClick={handleCancel} className="flex items-center gap-1.5 px-3.5 py-2 text-[13px] font-medium text-slate-600 hover:bg-slate-100 rounded-lg transition-colors">
            <X className="w-3.5 h-3.5" /> Cancel
          </button>
          <button onClick={handleSave} className="flex items-center gap-1.5 px-3.5 py-2 text-[13px] font-medium text-white bg-blue-600 hover:bg-blue-700 rounded-lg shadow-sm transition-colors">
            <Check className="w-3.5 h-3.5" /> Save
          </button>
        </div>
      </div>
    );
  }

  return (
    <div className="bg-white rounded-xl border border-[#E2E8F0] shadow-sm hover:shadow-md hover:-translate-y-0.5 transition-all duration-200 p-6 flex flex-col group relative">
      <div className="flex-1 mb-4">
        <p className="text-[11px] font-bold text-slate-400 uppercase tracking-wider mb-2">Front</p>
        <p className="text-[15px] font-semibold text-[#0F172A] leading-relaxed">{card.front}</p>
      </div>
      <div className="h-px bg-[#E2E8F0] mb-4" />
      <div className="flex-1">
        <p className="text-[11px] font-bold text-slate-400 uppercase tracking-wider mb-2">Back</p>
        <p className="text-[14px] text-[#64748B] leading-relaxed">{card.back}</p>
      </div>
      {/* Action buttons - appear on hover */}
      <div className="absolute top-3 right-3 flex gap-1 opacity-0 group-hover:opacity-100 transition-opacity duration-200">
        <button onClick={() => setEditing(true)} className="p-1.5 rounded-lg text-slate-400 hover:text-blue-600 hover:bg-blue-50 transition-colors" title="Edit">
          <Edit2 className="w-3.5 h-3.5" />
        </button>
        <button onClick={() => onDelete(card.id)} className="p-1.5 rounded-lg text-slate-400 hover:text-red-600 hover:bg-red-50 transition-colors" title="Delete">
          <Trash2 className="w-3.5 h-3.5" />
        </button>
      </div>
    </div>
  );
};

/* ─── Deck card (overview grid) ─────────────────────────────────────────── */
const DeckCard = ({ deck, onOpen, onDelete }) => (
  <div className="bg-white rounded-xl border border-[#E2E8F0] shadow-sm hover:shadow-md hover:-translate-y-1 transition-all duration-200 p-6 flex flex-col group">
    <div className="flex items-start justify-between mb-3">
      <DifficultyBadge level={deck.difficulty} />
      <button
        onClick={() => onDelete(deck.id)}
        className="p-1.5 rounded-lg text-slate-300 hover:text-red-500 hover:bg-red-50 opacity-0 group-hover:opacity-100 transition-all"
        title="Delete deck"
      >
        <Trash2 className="w-3.5 h-3.5" />
      </button>
    </div>
    <h3 className="text-[17px] font-bold text-[#0F172A] mb-1.5 leading-snug">{deck.subject}</h3>
    <p className="text-[13px] text-[#64748B] leading-relaxed mb-5 flex-1 line-clamp-2">{deck.description}</p>
    <div className="flex items-center gap-4 text-[12px] text-slate-400 font-medium mb-5">
      <span className="flex items-center gap-1.5"><BookOpen className="w-3.5 h-3.5" /> {deck.totalCards} cards</span>
      <span className="flex items-center gap-1.5"><Clock className="w-3.5 h-3.5" /> {deck.lastUpdated}</span>
    </div>
    <button
      onClick={() => onOpen(deck.id)}
      className="w-full flex items-center justify-center gap-2 py-2.5 rounded-xl border border-[#E2E8F0] text-[13px] font-semibold text-blue-600 hover:bg-blue-50 hover:border-blue-200 transition-all"
    >
      Review Deck <ChevronRight className="w-3.5 h-3.5" />
    </button>
  </div>
);

/* ─── Main page ──────────────────────────────────────────────────────────── */
const FlashCardsPage = () => {
  const [topic,      setTopic]      = useState('');
  const [difficulty, setDifficulty] = useState('Medium');
  const [count,      setCount]      = useState(5);
  const [isLoading,  setIsLoading]  = useState(false);
  const [decks,      setDecks]      = useState(INITIAL_DECKS);
  const [activeDeckId, setActiveDeckId] = useState(null);

  /* ── Generate flashcards ── */
  const handleGenerateFlashcards = async () => {
    if (!topic.trim()) return;
    setIsLoading(true);
    try {
      // TODO: Connect backend API
      // const res  = await fetch('/api/ai/flashcards/generate', { method: 'POST', headers: { 'Content-Type': 'application/json' }, body: JSON.stringify({ topic, difficulty, count }) });
      // const data = await res.json();
      // Placeholder — simulate a new deck
      await new Promise(r => setTimeout(r, 800));
      const newDeck = {
        id: Date.now(),
        subject: topic,
        description: `AI-generated flashcards covering ${topic}.`,
        difficulty,
        totalCards: count,
        lastUpdated: 'Just now',
        cards: Array.from({ length: count }, (_, i) => ({
          id: i + 1,
          front: `Question ${i + 1}: What is an important concept in ${topic}?`,
          back:  `Answer ${i + 1}: A key idea related to ${topic} that you should understand.`,
        })),
      };
      setDecks(prev => [newDeck, ...prev]);
      setTopic('');
    } catch (err) {
      console.error('handleGenerateFlashcards error:', err);
    } finally {
      setIsLoading(false);
    }
  };

  /* ── Deck management ── */
  const handleDeleteDeck = (id) => setDecks(prev => prev.filter(d => d.id !== id));

  /* ── Card management inside active deck ── */
  const handleSaveCard = (cardId, front, back) => {
    setDecks(prev => prev.map(d => d.id === activeDeckId
      ? { ...d, cards: d.cards.map(c => c.id === cardId ? { ...c, front, back } : c) }
      : d
    ));
  };
  const handleDeleteCard = (cardId) => {
    setDecks(prev => prev.map(d => d.id === activeDeckId
      ? { ...d, cards: d.cards.filter(c => c.id !== cardId), totalCards: d.totalCards - 1 }
      : d
    ));
  };

  /* ── Active deck view ── */
  if (activeDeckId !== null) {
    const deck = decks.find(d => d.id === activeDeckId);
    if (!deck) { setActiveDeckId(null); return null; }
    return (
      <div className="animate-fade-in">
        <button
          onClick={() => setActiveDeckId(null)}
          className="flex items-center gap-1.5 text-[13px] font-medium text-slate-500 hover:text-slate-800 mb-6 transition-colors"
        >
          <ChevronLeft className="w-4 h-4" /> Back to Decks
        </button>
        <div className="flex flex-wrap items-start justify-between gap-4 mb-8">
          <div>
            <div className="flex items-center gap-3 mb-1">
              <h1 className="text-[28px] font-bold text-[#0F172A] tracking-tight">{deck.subject}</h1>
              <DifficultyBadge level={deck.difficulty} />
            </div>
            <p className="text-[14px] text-[#64748B]">{deck.description}</p>
          </div>
          <span className="text-[13px] font-medium text-slate-500 bg-slate-100 border border-[#E2E8F0] px-3 py-1 rounded-full">
            {deck.cards.length} cards
          </span>
        </div>

        {deck.cards.length > 0 ? (
          <div className="grid grid-cols-1 md:grid-cols-2 xl:grid-cols-3 gap-5">
            {deck.cards.map(card => (
              <FlashCard key={card.id} card={card} onSave={handleSaveCard} onDelete={handleDeleteCard} />
            ))}
          </div>
        ) : (
          <div className="flex flex-col items-center justify-center py-24 bg-white rounded-xl border border-dashed border-[#E2E8F0]">
            <BookOpen className="w-10 h-10 text-slate-300 mb-3" />
            <p className="text-[15px] font-semibold text-slate-700 mb-1">No cards left</p>
            <p className="text-[13px] text-slate-400">All cards in this deck have been deleted.</p>
          </div>
        )}
      </div>
    );
  }

  /* ── Deck list view ── */
  return (
    <div className="animate-fade-in">
      {/* Page header */}
      <div className="mb-8">
        <h1 className="text-[30px] font-bold text-[#0F172A] tracking-tight mb-1.5">FlashCards</h1>
        <p className="text-[15px] text-[#64748B]">Generate, organize and review AI-powered flashcards.</p>
      </div>

      {/* Generator card */}
      <div className="bg-white rounded-xl border border-[#E2E8F0] shadow-sm p-6 mb-8">
        <h2 className="text-[15px] font-semibold text-[#0F172A] mb-5">Generate New Flashcards</h2>
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-12 gap-4 items-end">
          {/* Topic */}
          <div className="lg:col-span-5">
            <label className="block text-[12px] font-semibold text-slate-500 uppercase tracking-wider mb-1.5">Study Topic</label>
            <input
              type="text"
              value={topic}
              onChange={e => setTopic(e.target.value)}
              onKeyDown={e => e.key === 'Enter' && handleGenerateFlashcards()}
              placeholder="e.g., Photosynthesis, World War II…"
              className="w-full h-11 px-4 bg-slate-50 border border-[#E2E8F0] rounded-xl text-[14px] text-[#0F172A] placeholder:text-slate-400 focus:outline-none focus:border-blue-500 focus:ring-2 focus:ring-blue-500/20 transition-all"
            />
          </div>
          {/* Difficulty */}
          <div className="lg:col-span-3">
            <label className="block text-[12px] font-semibold text-slate-500 uppercase tracking-wider mb-1.5">Difficulty</label>
            <div className="flex h-11 bg-slate-100 p-1 rounded-xl">
              {['Easy', 'Medium', 'Hard'].map(d => (
                <button
                  key={d}
                  onClick={() => setDifficulty(d)}
                  className={['flex-1 text-[12px] font-semibold rounded-lg transition-all duration-200',
                    difficulty === d ? 'bg-white text-[#0F172A] shadow-sm' : 'text-slate-500 hover:text-slate-700',
                  ].join(' ')}
                >
                  {d}
                </button>
              ))}
            </div>
          </div>
          {/* Count */}
          <div className="lg:col-span-2">
            <label className="block text-[12px] font-semibold text-slate-500 uppercase tracking-wider mb-1.5">Count</label>
            <input
              type="number"
              min={1}
              max={20}
              value={count}
              onChange={e => setCount(parseInt(e.target.value) || 1)}
              className="w-full h-11 px-4 bg-slate-50 border border-[#E2E8F0] rounded-xl text-[14px] text-[#0F172A] focus:outline-none focus:border-blue-500 focus:ring-2 focus:ring-blue-500/20 transition-all"
            />
          </div>
          {/* Button */}
          <div className="lg:col-span-2">
            <button
              onClick={handleGenerateFlashcards}
              disabled={isLoading || !topic.trim()}
              className="w-full h-11 flex items-center justify-center gap-2 bg-blue-600 hover:bg-blue-700 disabled:bg-blue-300 disabled:cursor-not-allowed text-white text-[14px] font-semibold rounded-xl shadow-sm transition-all"
            >
              <Sparkles className="w-4 h-4" />
              {isLoading ? 'Generating…' : 'Generate'}
            </button>
          </div>
        </div>
      </div>

      {/* Decks section */}
      <div className="flex items-center justify-between mb-5">
        <h2 className="text-[18px] font-bold text-[#0F172A]">Your Decks</h2>
        <span className="text-[12px] font-semibold text-slate-400 bg-slate-100 border border-[#E2E8F0] px-3 py-1 rounded-full">
          {decks.length} {decks.length === 1 ? 'deck' : 'decks'}
        </span>
      </div>

      {decks.length > 0 ? (
        <div className="grid grid-cols-1 sm:grid-cols-2 xl:grid-cols-3 gap-5">
          {decks.map(deck => (
            <DeckCard key={deck.id} deck={deck} onOpen={setActiveDeckId} onDelete={handleDeleteDeck} />
          ))}
        </div>
      ) : (
        <div className="flex flex-col items-center justify-center py-24 bg-white rounded-xl border border-dashed border-[#E2E8F0]">
          <BookOpen className="w-10 h-10 text-slate-300 mb-3" />
          <p className="text-[15px] font-semibold text-slate-700 mb-1">No decks yet</p>
          <p className="text-[13px] text-slate-400">Enter a topic above and generate your first flashcard deck.</p>
        </div>
      )}
    </div>
  );
};

export default FlashCardsPage;
