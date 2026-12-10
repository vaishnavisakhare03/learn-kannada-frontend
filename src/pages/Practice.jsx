import { useState } from "react";
import { useNavigate } from "react-router-dom";
import { useQuery, useQueryClient } from "@tanstack/react-query";
import { api } from "../api/client.js";
import { Loading, ErrorBox } from "../components/QueryState.jsx";
import { useQuiz } from "../context/QuizContext.jsx";
import { dedupeByGlyph } from "../lib/quiz.js";
import { loadSettings, saveSettings } from "../lib/settings.js";

const MODES = [
  { id: "g2r", title: "Letter → sound", text: "See a Kannada letter, pick how it is written in English." },
  { id: "r2g", title: "Sound → letter", text: "See the English spelling, pick the Kannada letter." },
  { id: "mixed", title: "Mixed", text: "A random mix of both." },
];
const LENGTHS = [10, 20, 30, "all"];

function Section({ title, children }) {
  return (
    <section className="mt-8">
      <h2 className="text-sm font-bold uppercase tracking-wide text-stone-400 mb-3">{title}</h2>
      {children}
    </section>
  );
}

export default function Practice() {
  const navigate = useNavigate();
  const queryClient = useQueryClient();
  const { start } = useQuiz();
  const groupsQuery = useQuery({ queryKey: ["groups"], queryFn: api.groups });

  const [settings, setSettings] = useState(loadSettings);
  const [starting, setStarting] = useState(false);
  const [startError, setStartError] = useState(null);

  if (groupsQuery.isLoading) return <Loading />;
  if (groupsQuery.error) return <ErrorBox error={groupsQuery.error} />;

  const groups = groupsQuery.data;
  // Ignore remembered slugs that no longer exist
  const selected = settings.groups.filter((s) => groups.some((g) => g.slug === s));

  const toggleGroup = (slug) => {
    const next = selected.includes(slug) ? selected.filter((s) => s !== slug) : [...selected, slug];
    setSettings({ ...settings, groups: next });
  };

  const handleStart = async () => {
    setStarting(true);
    setStartError(null);
    try {
      // Keep the server's group order
      const slugs = groups.map((g) => g.slug).filter((s) => selected.includes(s));
      const chars = await queryClient.fetchQuery({
        queryKey: ["quizCharacters", slugs],
        queryFn: () => api.charactersForGroups(slugs),
      });
      const pool = dedupeByGlyph(chars);
      if (pool.length < 2) {
        setStartError("Pick a group with at least 2 characters.");
        return;
      }
      const finalSettings = { ...settings, groups: slugs };
      saveSettings(finalSettings);
      start(finalSettings, pool);
      navigate("/practice/quiz");
    } catch (e) {
      setStartError(e.message);
    } finally {
      setStarting(false);
    }
  };

  const pick = (selectedCls, idleCls, isSelected) =>
    `text-left rounded-2xl border p-4 transition cursor-pointer ${isSelected ? selectedCls : idleCls}`;
  const ON = "border-brand bg-orange-50 ring-2 ring-brand/30";
  const OFF = "border-orange-100 bg-white hover:border-brand";

  return (
    <div className="max-w-2xl mx-auto">
      <h1 className="text-3xl font-extrabold">Practice</h1>
      <p className="text-stone-600 mt-1">Choose what to be quizzed on.</p>

      <Section title="1 · Characters">
        <div className="grid sm:grid-cols-2 gap-3">
          {groups.map((g) => (
            <button
              key={g.slug}
              onClick={() => toggleGroup(g.slug)}
              aria-pressed={selected.includes(g.slug)}
              className={pick(ON, OFF, selected.includes(g.slug))}
            >
              <div className="flex items-baseline justify-between">
                <span className="font-extrabold">{g.nameEn}</span>
                <span className="font-kannada text-brand">{g.nameKn}</span>
              </div>
              <span className="text-xs font-bold text-stone-400">{g.characterCount} characters</span>
            </button>
          ))}
        </div>
      </Section>

      <Section title="2 · Quiz type">
        <div className="grid gap-3">
          {MODES.map((m) => (
            <button
              key={m.id}
              onClick={() => setSettings({ ...settings, mode: m.id })}
              aria-pressed={settings.mode === m.id}
              className={pick(ON, OFF, settings.mode === m.id)}
            >
              <span className="font-extrabold">{m.title}</span>
              <span className="block text-sm text-stone-600">{m.text}</span>
            </button>
          ))}
        </div>
      </Section>

      <Section title="3 · Number of questions">
        <div className="flex gap-3 flex-wrap">
          {LENGTHS.map((n) => (
            <button
              key={n}
              onClick={() => setSettings({ ...settings, length: n })}
              aria-pressed={settings.length === n}
              className={`${pick(ON, OFF, settings.length === n)} px-6 py-3 font-extrabold`}
            >
              {n === "all" ? "All" : n}
            </button>
          ))}
        </div>
      </Section>

      {startError && <p className="mt-6 text-red-700 font-semibold">{startError}</p>}

      <button
        onClick={handleStart}
        disabled={selected.length === 0 || starting}
        className="mt-8 w-full bg-brand hover:bg-brand-dark disabled:bg-stone-300 disabled:cursor-not-allowed
                   text-white font-extrabold text-lg rounded-2xl py-4 transition cursor-pointer"
      >
        {starting ? "Preparing…" : selected.length === 0 ? "Select at least one group" : "Start quiz"}
      </button>
    </div>
  );
}
