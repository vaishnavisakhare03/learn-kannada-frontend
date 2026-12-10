import { useCallback, useEffect, useRef, useState } from "react";
import { Link, Navigate, useNavigate } from "react-router-dom";
import { useQuiz } from "../context/QuizContext.jsx";

export default function Quiz() {
  const { session } = useQuiz();
  // Refreshing the page loses in-memory state, so go back to setup.
  if (!session) return <Navigate to="/practice" replace />;
  // key = restart cleanly whenever a new session begins
  return <QuizRun key={session.id} session={session} />;
}

function QuizRun({ session }) {
  const navigate = useNavigate();
  const { finish } = useQuiz();
  const { questions } = session;

  const [index, setIndex] = useState(0);
  const [selected, setSelected] = useState(null);
  const [answers, setAnswers] = useState([]);
  const nextRef = useRef(null);

  const q = questions[index];
  const answered = selected !== null;
  const isLast = index === questions.length - 1;
  const score = answers.filter((a) => a.correct).length;

  const choose = useCallback(
    (key) => {
      if (selected !== null) return;
      setSelected(key);
      setAnswers((prev) => [...prev, { question: q, selectedKey: key, correct: key === q.correctKey }]);
    },
    [selected, q]
  );

  const next = () => {
    if (!answered) return;
    if (isLast) {
      finish(answers);
      navigate("/practice/results");
    } else {
      setIndex((i) => i + 1);
      setSelected(null);
    }
  };

  // Keyboard: 1-4 chooses an option. After answering, focus moves to "Next" so Enter continues.
  useEffect(() => {
    const onKey = (e) => {
      const n = Number(e.key);
      if (n >= 1 && n <= q.options.length) choose(q.options[n - 1].key);
    };
    window.addEventListener("keydown", onKey);
    return () => window.removeEventListener("keydown", onKey);
  }, [q, choose]);

  useEffect(() => {
    if (answered) nextRef.current?.focus();
  }, [answered]);

  const isGlyphAnswer = q.type === "r2g";

  const optionClass = (key) => {
    const base = "rounded-2xl border-2 py-5 px-3 transition flex items-center justify-center gap-3 ";
    if (!answered) return base + "bg-white border-orange-100 hover:border-brand cursor-pointer";
    if (key === q.correctKey) return base + "bg-green-50 border-green-500 text-green-900";
    if (key === selected) return base + "bg-red-50 border-red-400 text-red-900";
    return base + "bg-white border-stone-100 text-stone-300";
  };

  return (
    <div className="max-w-xl mx-auto">
      <div className="flex items-center justify-between text-sm font-semibold text-stone-500">
        <span>Question {index + 1} of {questions.length}</span>
        <span>Score: {score}</span>
        <Link to="/practice" className="text-brand hover:underline">Quit</Link>
      </div>
      <div className="h-2 bg-orange-100 rounded-full mt-2 overflow-hidden">
        <div
          className="h-full bg-brand transition-all"
          style={{ width: `${(index / questions.length) * 100}%` }}
        />
      </div>

      <div className="bg-white border border-orange-100 rounded-3xl shadow-sm text-center py-10 mt-6">
        <p className="text-stone-400 text-sm font-bold uppercase tracking-wide">
          {isGlyphAnswer ? "Which letter is this?" : "What sound is this?"}
        </p>
        {isGlyphAnswer ? (
          <p className="text-6xl font-extrabold mt-3">{q.char.romanization}</p>
        ) : (
          <p className="font-kannada text-9xl leading-tight mt-2">{q.char.glyph}</p>
        )}
      </div>

      <div className="grid grid-cols-2 gap-3 mt-6">
        {q.options.map((o, i) => (
          <button
            key={o.key}
            onClick={() => choose(o.key)}
            disabled={answered && o.key !== q.correctKey && o.key !== selected}
            className={optionClass(o.key)}
          >
            <span className="text-xs font-bold text-stone-300">{i + 1}</span>
            <span className={isGlyphAnswer ? "font-kannada text-5xl" : "text-2xl font-extrabold"}>
              {o.label}
            </span>
          </button>
        ))}
      </div>

      <div className="mt-6 min-h-24">
        {answered && (
          <div aria-live="polite">
            <p className={`font-extrabold ${selected === q.correctKey ? "text-green-700" : "text-red-700"}`}>
              {selected === q.correctKey ? "Correct!" : "Not quite."}
            </p>
            <p className="text-stone-600">
              <span className="font-kannada text-xl">{q.char.glyph}</span> is “{q.char.romanization}”.{" "}
              {q.char.pronunciationHint}
            </p>
            <button
              ref={nextRef}
              onClick={next}
              className="mt-3 w-full bg-brand hover:bg-brand-dark text-white font-extrabold rounded-2xl
                         py-3 transition cursor-pointer"
            >
              {isLast ? "See results" : "Next"}
            </button>
          </div>
        )}
      </div>
    </div>
  );
}
