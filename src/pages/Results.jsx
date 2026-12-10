import { Link, Navigate, useNavigate } from "react-router-dom";
import { useQuiz } from "../context/QuizContext.jsx";

function message(pct) {
  if (pct === 100) return "Perfect! ಅದ್ಭುತ!";
  if (pct >= 80) return "Great job!";
  if (pct >= 50) return "Good progress. Keep going.";
  return "Every letter takes practice. Try again!";
}

export default function Results() {
  const { session, result, start } = useQuiz();
  const navigate = useNavigate();

  if (!session || !result) return <Navigate to="/practice" replace />;

  const total = result.answers.length;
  const correct = result.answers.filter((a) => a.correct).length;
  const pct = total === 0 ? 0 : Math.round((correct / total) * 100);

  // Characters answered wrong (each shown once)
  const missed = [];
  const seen = new Set();
  for (const a of result.answers) {
    if (!a.correct && !seen.has(a.question.char.id)) {
      seen.add(a.question.char.id);
      missed.push(a);
    }
  }

  const run = (targets, settings) => {
    start(settings, session.pool, targets);
    navigate("/practice/quiz");
  };

  const btn = "rounded-2xl font-extrabold py-3 px-5 transition cursor-pointer text-center";

  return (
    <div className="max-w-xl mx-auto text-center">
      <h1 className="text-3xl font-extrabold">Results</h1>

      <div className="bg-white border border-orange-100 rounded-3xl shadow-sm py-8 mt-6">
        <p className="text-6xl font-extrabold text-brand">{correct}/{total}</p>
        <p className="text-stone-500 font-semibold mt-1">{pct}%</p>
        <p className="mt-3 text-lg">{message(pct)}</p>
      </div>

      {missed.length > 0 && (
        <section className="mt-8 text-left">
          <h2 className="text-sm font-bold uppercase tracking-wide text-stone-400 mb-3">
            Letters to review ({missed.length})
          </h2>
          <ul className="grid grid-cols-2 sm:grid-cols-3 gap-3">
            {missed.map(({ question, selectedKey }) => {
              const picked = question.options.find((o) => o.key === selectedKey);
              return (
                <li key={question.char.id} className="bg-white border border-red-100 rounded-2xl p-3 text-center">
                  <p className="font-kannada text-4xl">{question.char.glyph}</p>
                  <p className="font-extrabold">{question.char.romanization}</p>
                  <p className="text-xs text-stone-400 mt-1">
                    You said{" "}
                    <span className={question.type === "r2g" ? "font-kannada text-sm" : ""}>{picked?.label}</span>
                  </p>
                </li>
              );
            })}
          </ul>
        </section>
      )}

      <div className="flex flex-col gap-3 mt-8">
        {missed.length > 0 && (
          <button
            onClick={() => run(missed.map((m) => m.question.char), { ...session.settings, length: "all" })}
            className={`${btn} bg-brand hover:bg-brand-dark text-white`}
          >
            Practice missed letters
          </button>
        )}
        <button
          onClick={() => run(session.pool, session.settings)}
          className={`${btn} bg-white border border-orange-200 hover:border-brand`}
        >
          Try again with the same settings
        </button>
        <Link to="/practice" className={`${btn} text-brand hover:underline`}>
          Change settings
        </Link>
      </div>
    </div>
  );
}
