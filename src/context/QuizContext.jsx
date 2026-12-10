import { createContext, useCallback, useContext, useMemo, useState } from "react";
import { buildQuestions } from "../lib/quiz.js";

const QuizContext = createContext(null);

/**
 * Holds the current quiz between the /practice, /practice/quiz and /practice/results routes.
 * Lives in memory only: a page refresh simply sends the user back to setup.
 */
export function QuizProvider({ children }) {
  const [session, setSession] = useState(null); // { id, settings, pool, questions }
  const [result, setResult] = useState(null);   // { answers: [{ question, selectedKey, correct }] }

  const start = useCallback((settings, pool, targets = pool) => {
    setResult(null);
    setSession({
      id: Date.now(),
      settings,
      pool,
      questions: buildQuestions(targets, pool, settings.mode, settings.length),
    });
  }, []);

  const finish = useCallback((answers) => setResult({ answers }), []);

  const value = useMemo(() => ({ session, result, start, finish }), [session, result, start, finish]);
  return <QuizContext.Provider value={value}>{children}</QuizContext.Provider>;
}

export function useQuiz() {
  const ctx = useContext(QuizContext);
  if (!ctx) throw new Error("useQuiz must be used inside <QuizProvider>");
  return ctx;
}
