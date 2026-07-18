import { useState } from "react";
import {
  ClipboardList,
  Sparkles,
  CheckCircle2,
  XCircle,
  RotateCcw,
  Loader2,
  ChevronLeft,
  ChevronRight,
} from "lucide-react";

/* ───────────────── Difficulty Selector ───────────────── */

const DifficultySelector = ({ value, onChange }) => (
  <div className="flex h-12 bg-slate-200 rounded-xl p-1">
    {["Beginner", "Intermediate", "Advanced"].map((d) => (
      <button
        key={d}
        onClick={() => onChange(d)}
        className={`flex-1 rounded-lg text-sm font-semibold transition-all duration-200
        ${
          value === d
            ? "bg-blue-600 text-white shadow"
            : "text-slate-600 hover:bg-slate-100"
        }`}
      >
        {d}
      </button>
    ))}
  </div>
);

/* ───────────────── Circular Progress ───────────────── */

const CircularProgress = ({ percentage, size = 100 }) => {
  const radius = size / 2 - 8;
  const circumference = radius * Math.PI * 2;

  const offset = circumference - (percentage / 100) * circumference;

  const color =
    percentage >= 70
      ? "#22C55E"
      : percentage >= 40
      ? "#F59E0B"
      : "#EF4444";

  return (
    <svg width={size} height={size} className="-rotate-90">
      <circle
        cx={size / 2}
        cy={size / 2}
        r={radius}
        stroke="#E2E8F0"
        strokeWidth={8}
        fill="none"
      />

      <circle
        cx={size / 2}
        cy={size / 2}
        r={radius}
        stroke={color}
        strokeWidth={8}
        fill="none"
        strokeDasharray={circumference}
        strokeDashoffset={offset}
        strokeLinecap="round"
        style={{
          transition: "stroke-dashoffset .8s ease",
        }}
      />

      <text
        x="50%"
        y="50%"
        dominantBaseline="middle"
        textAnchor="middle"
        className="rotate-90"
        style={{
          fill: color,
          fontWeight: 700,
          fontSize: 18,
          transform: "rotate(90deg)",
          transformOrigin: "center",
        }}
      >
        {percentage}%
      </text>
    </svg>
  );
};

/* ───────────────── Quiz Page ───────────────── */

const QuizPage = () => {
  const [topic, setTopic] = useState("");
  const [difficulty, setDifficulty] = useState("Beginner");

  const [quizState, setQuizState] = useState("idle");

  const [questions, setQuestions] = useState([]);

  const [answers, setAnswers] = useState({});

  const [currentQuestion, setCurrentQuestion] = useState(0);

  const [showReview, setShowReview] = useState(false);

  const [isLoading, setIsLoading] = useState(false);

  /* ───────── Generate Quiz ───────── */

  const handleGenerateQuiz = async () => {
    if (!topic.trim()) return;

    setIsLoading(true);

    try {
      /*
      TODO:
      const response = await fetch("/api/quiz/generate",{
          method:"POST",
          headers:{
             "Content-Type":"application/json"
          },
          body:JSON.stringify({
              topic,
              difficulty,
              questionCount:5
          })
      });

      const data = await response.json();

      setQuestions(data.questions);
      */

      await new Promise((r) => setTimeout(r, 1000));

      // Temporary sample data until backend is connected

      const response = await fetch("http://localhost:5000/api/quiz/generate", {
      method: "POST",
      headers: {
        "Content-Type": "application/json",
      },
      body: JSON.stringify({
        topic,
        difficulty,
        questionCount: 5,
      }),
    });

      const data = await response.json();

      const quiz = (data.quiz || []).map((q, index) => ({
        id: index + 1,
        ...q,
      }));

      setQuestions(quiz);

      setAnswers({});

      setCurrentQuestion(0);

      setQuizState("active");
    } finally {
      setIsLoading(false);
    }
  };

  const handleOptionSelect = (id, option) => {
    setAnswers((prev) => ({
      ...prev,
      [id]: option,
    }));
  };

  const nextQuestion = () => {
    if (currentQuestion < questions.length - 1)
      setCurrentQuestion((prev) => prev + 1);
  };

  const previousQuestion = () => {
    if (currentQuestion > 0)
      setCurrentQuestion((prev) => prev - 1);
  };

  const handleSubmitQuiz = () => {
    setQuizState("submitted");
  };

  const handleResetQuiz = () => {
    setTopic("");
    setDifficulty("Beginner");
    setQuestions([]);
    setAnswers({});
    setCurrentQuestion(0);
    setShowReview(false);
    setQuizState("idle");
  };

  const score = () => {
    const correct = questions.filter(
      (q) => answers[q.id] === q.correctAnswer
    ).length;

    return {
      correct,
      incorrect: questions.length - correct,
      percentage:
        Math.round((correct / questions.length) * 100) || 0,
    };
  };

  /* ───────────────── IDLE ───────────────── */

  if (quizState === "idle")
    return (
      <div className="bg-[#F1F5F9] min-h-screen p-8 animate-fade-in">

        <div className="mb-8">
          <h1 className="text-3xl font-bold text-slate-900">
            Quiz Generator
          </h1>

          <p className="text-slate-500 mt-1">
            Generate personalized quizzes using AI.
          </p>
        </div>

        <div className="max-w-2xl bg-white border border-slate-300 rounded-2xl shadow-sm p-8">

          <div className="space-y-6">

            <div>

              <label className="block text-xs font-bold uppercase tracking-wider text-slate-500 mb-2">
                Topic
              </label>

              <input
                value={topic}
                onChange={(e) => setTopic(e.target.value)}
                placeholder="React Hooks, DBMS, History..."
                className="w-full h-12 rounded-xl border border-slate-300 bg-slate-50 px-4 focus:ring-2 focus:ring-blue-500 focus:outline-none"
              />

            </div>

            <div>

              <label className="block text-xs font-bold uppercase tracking-wider text-slate-500 mb-2">
                Difficulty
              </label>

              <DifficultySelector
                value={difficulty}
                onChange={setDifficulty}
              />

            </div>

            <button
              disabled={!topic.trim() || isLoading}
              onClick={handleGenerateQuiz}
              className="w-full h-12 rounded-xl bg-blue-600 hover:bg-blue-700 disabled:bg-blue-300 text-white font-semibold flex justify-center items-center gap-2 transition-all"
            >
              {isLoading ? (
                <Loader2 className="w-4 h-4 animate-spin" />
              ) : (
                <Sparkles className="w-4 h-4" />
              )}

              {isLoading
                ? "Generating Quiz..."
                : "Generate Quiz"}
            </button>

          </div>

        </div>

      </div>
    );
/* ────────────────────────── ACTIVE ───────────────────────────────── */

if (quizState === "active") {
  if (!questions.length || !questions[currentQuestion]) {
  return (
    <div className="flex items-center justify-center h-[70vh]">
      <p className="text-slate-500">Loading quiz...</p>
    </div>
  );
}


  const q = questions[currentQuestion];


  return (
    <div className="bg-[#F1F5F9] min-h-screen p-8 animate-fade-in">

      {/* Header */}

      <div className="flex items-center justify-between mb-8">

        <div>

          <h1 className="text-3xl font-bold text-slate-900">
            Take the Quiz
          </h1>

          <p className="text-slate-500 mt-1">
            {topic} • {difficulty}
          </p>

        </div>

        <div className="text-sm font-semibold text-slate-500 bg-white border border-slate-300 rounded-full px-4 py-2 shadow-sm">

          {currentQuestion + 1} / {questions.length}

        </div>

      </div>

      {/* Progress */}

      <div className="mb-8">

        <div className="flex justify-between text-sm text-slate-500 mb-2">

          <span>
            Question {currentQuestion + 1} of {questions.length}
          </span>

          <span>
            {Math.round(
              ((currentQuestion + 1) / questions.length) * 100
            )}
            %
          </span>

        </div>

        <div className="w-full h-2 rounded-full bg-slate-200 overflow-hidden">

          <div
            className="h-full rounded-full bg-blue-600 transition-all duration-500"
            style={{
              width: `${((currentQuestion + 1) / questions.length) * 100}%`,
            }}
          />

        </div>

      </div>

      {/* Question Card */}

      <div className="max-w-4xl mx-auto bg-white rounded-2xl border border-slate-300 shadow-sm p-8 transition-all">

        <div className="flex items-center gap-3 mb-6">

          <div className="w-10 h-10 rounded-full bg-blue-100 text-blue-700 font-bold flex items-center justify-center">

            {currentQuestion + 1}

          </div>

          <h2 className="text-xl font-semibold text-slate-900">

            {q.question}

          </h2>

        </div>

        <div className="grid gap-4">

          {q.options.map((option) => {

            const selected = answers[q.id] === option;

            return (

              <button
                key={option}
                onClick={() => handleOptionSelect(q.id, option)}
                className={`text-left rounded-xl border-2 px-5 py-4 transition-all duration-200

                ${
                  selected
                    ? "border-blue-600 bg-blue-50 text-blue-900"
                    : "border-slate-300 bg-white hover:bg-slate-50 hover:border-slate-400"
                }
                `}
              >

                <div className="flex items-center gap-4">

                  <div
                    className={`w-5 h-5 rounded-full border-2 flex items-center justify-center

                    ${
                      selected
                        ? "border-blue-600"
                        : "border-slate-300"
                    }
                    `}
                  >

                    {selected && (
                      <div className="w-2.5 h-2.5 rounded-full bg-blue-600" />
                    )}

                  </div>

                  <span className="font-medium">

                    {option}

                  </span>

                </div>

              </button>

            );

          })}

        </div>

      </div>

      {/* Bottom Navigation */}

      <div className="max-w-4xl mx-auto mt-8 bg-white rounded-2xl border border-slate-300 shadow-sm p-5 flex items-center justify-between">

        <button
          onClick={previousQuestion}
          disabled={currentQuestion === 0}
          className="flex items-center gap-2 px-5 py-3 rounded-xl border border-slate-300 bg-white hover:bg-slate-50 disabled:opacity-40 disabled:cursor-not-allowed transition-all"
        >

          <ChevronLeft size={18} />

          Previous

        </button>

        <div className="text-sm text-slate-500 font-medium">

          {Object.keys(answers).length} answered

        </div>

        {currentQuestion < questions.length - 1 ? (

          <button
            onClick={nextQuestion}
            className="flex items-center gap-2 px-5 py-3 rounded-xl bg-blue-600 hover:bg-blue-700 text-white transition-all"
          >

            Next

            <ChevronRight size={18} />

          </button>

        ) : (

          <button
            disabled={Object.keys(answers).length !== questions.length}
            onClick={handleSubmitQuiz}
            className="px-6 py-3 rounded-xl bg-emerald-600 hover:bg-emerald-700 disabled:bg-slate-300 text-white font-semibold transition-all"
          >

            Submit Quiz

          </button>

        )}

      </div>

      {/* Cancel */}

      <div className="max-w-4xl mx-auto mt-4 flex justify-start">

        <button
          onClick={handleResetQuiz}
          className="flex items-center gap-2 text-slate-500 hover:text-slate-700 transition-colors"
        >

          <RotateCcw size={16} />

          Cancel Quiz

        </button>

      </div>

    </div>
  );
}
/* ────────────────────────── SUBMITTED ───────────────────────────────── */

const { correct, incorrect, percentage } = score();

const progressColor =
  percentage >= 70
    ? "bg-emerald-500"
    : percentage >= 40
    ? "bg-amber-500"
    : "bg-red-500";

return (
  <div className="bg-[#F1F5F9] min-h-screen p-8 animate-fade-in">

    {/* ================= RESULTS ================= */}

    {!showReview ? (

      <div className="max-w-2xl mx-auto">

        <div className="bg-white rounded-2xl border border-slate-300 shadow-sm p-8 text-center">

          <ClipboardList
            className="w-12 h-12 text-blue-600 mx-auto mb-4"
          />

          <h1 className="text-3xl font-bold text-slate-900 mb-8">

            Quiz Completed 🎉

          </h1>

          <div className="flex justify-center mb-8">

            <CircularProgress
              percentage={percentage}
              size={110}
            />

          </div>

          <div className="w-full h-3 rounded-full bg-slate-200 overflow-hidden mb-8">

            <div
              className={`h-full rounded-full ${progressColor} transition-all duration-700`}
              style={{
                width: `${percentage}%`,
              }}
            />

          </div>

          <div className="grid grid-cols-3 gap-4 mb-8">

            <div className="bg-slate-50 rounded-xl border border-slate-200 p-5">

              <p className="text-xs uppercase tracking-wider text-slate-400 font-bold">

                Score

              </p>

              <p className="text-3xl font-black text-slate-900">

                {correct}

                <span className="text-lg text-slate-400">

                  /{questions.length}

                </span>

              </p>

            </div>

            <div className="bg-emerald-50 rounded-xl border border-emerald-200 p-5">

              <p className="text-xs uppercase tracking-wider text-emerald-600 font-bold">

                Correct

              </p>

              <p className="text-3xl font-black text-emerald-700">

                {correct}

              </p>

            </div>

            <div className="bg-red-50 rounded-xl border border-red-200 p-5">

              <p className="text-xs uppercase tracking-wider text-red-600 font-bold">

                Incorrect

              </p>

              <p className="text-3xl font-black text-red-700">

                {incorrect}

              </p>

            </div>

          </div>

          <div className="flex gap-4">

            <button
              onClick={() => setShowReview(true)}
              className="flex-1 h-12 rounded-xl bg-blue-600 hover:bg-blue-700 text-white font-semibold transition-all"
            >

              Review Answers

            </button>

            <button
              onClick={handleResetQuiz}
              className="flex-1 h-12 rounded-xl bg-slate-900 hover:bg-slate-800 text-white font-semibold transition-all"
            >

              Generate New Quiz

            </button>

          </div>

        </div>

      </div>

    ) : (

      <>
        {/* ================= REVIEW ================= */}

        <div className="flex items-center justify-between mb-8">

          <div>

            <h1 className="text-3xl font-bold text-slate-900">

              Review Answers

            </h1>

            <p className="text-slate-500 mt-1">

              Compare your responses with the correct answers.

            </p>

          </div>

          <button
            onClick={() => setShowReview(false)}
            className="px-5 py-3 rounded-xl bg-white border border-slate-300 hover:bg-slate-50 transition-all"
          >

            Back to Results

          </button>

        </div>

        <div className="space-y-6">

          {questions.map((q, index) => {

            const isCorrect =
              answers[q.id] === q.correctAnswer;

            return (

              <div
                key={q.id}
                className="bg-white rounded-2xl border border-slate-300 shadow-sm p-6"
              >

                <div className="flex items-start justify-between mb-6">

                  <div className="flex gap-4">

                    <div className="w-10 h-10 rounded-full bg-slate-100 flex items-center justify-center font-bold">

                      {index + 1}

                    </div>

                    <h3 className="text-lg font-semibold text-slate-900">

                      {q.question}

                    </h3>

                  </div>

                  {isCorrect ? (

                    <div className="flex items-center gap-2 bg-emerald-50 border border-emerald-300 text-emerald-700 rounded-full px-4 py-2 text-sm font-semibold">

                      <CheckCircle2 size={16} />

                      Correct

                    </div>

                  ) : (

                    <div className="flex items-center gap-2 bg-red-50 border border-red-300 text-red-700 rounded-full px-4 py-2 text-sm font-semibold">

                      <XCircle size={16} />

                      Incorrect

                    </div>

                  )}

                </div>

                <div className="grid gap-3">

                  {q.options.map((option) => {

                    let classes =
                      "border-slate-300 bg-white";

                    if (option === q.correctAnswer)
                      classes =
                        "border-emerald-500 bg-emerald-50";

                    else if (
                      option === answers[q.id]
                    )
                      classes =
                        "border-red-500 bg-red-50";

                    return (

                      <div
                        key={option}
                        className={`rounded-xl border-2 px-5 py-4 flex justify-between items-center ${classes}`}
                      >

                        <span>

                          {option}

                        </span>

                        {option === q.correctAnswer && (

                          <CheckCircle2 className="text-emerald-600 w-5 h-5" />

                        )}

                        {option === answers[q.id] &&
                          option !==
                            q.correctAnswer && (

                            <XCircle className="text-red-600 w-5 h-5" />

                          )}

                      </div>

                    );

                  })}

                </div>

              </div>

            );

          })}

        </div>

        <div className="mt-8 flex justify-center">

          <button
            onClick={handleResetQuiz}
            className="px-8 py-3 rounded-xl bg-slate-900 hover:bg-slate-800 text-white font-semibold transition-all"
          >

            Start New Quiz

          </button>

        </div>

      </>

    )}

  </div>
);

};

export default QuizPage;    