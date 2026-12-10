import { useEffect, useState } from "react";
import { useQuery } from "@tanstack/react-query";
import { api } from "../api/client.js";
import { Loading, ErrorBox } from "./QueryState.jsx";

export default function CharacterModal({ character, onClose }) {
  const [imageFailed, setImageFailed] = useState(false);
  const { data, isLoading, error } = useQuery({
    queryKey: ["character", character.id],
    queryFn: () => api.character(character.id),
  });

  // Close on Escape
  useEffect(() => {
    const onKey = (e) => e.key === "Escape" && onClose();
    window.addEventListener("keydown", onKey);
    return () => window.removeEventListener("keydown", onKey);
  }, [onClose]);

  const c = data?.character ?? character;
  const showCard = c.imageUrl && !imageFailed;

  return (
    <div
      className="fixed inset-0 z-20 bg-black/40 flex items-center justify-center p-4"
      onClick={onClose}
      role="dialog"
      aria-modal="true"
    >
      <div
        className="bg-white rounded-3xl max-w-md w-full max-h-[90vh] overflow-y-auto p-6 shadow-xl"
        onClick={(e) => e.stopPropagation()}
      >
        <div className="flex justify-between items-start gap-4">
          {showCard ? (
            // The SVG card already contains the glyph, romanization and an example word.
            <img
              src={c.imageUrl}
              alt={`${c.glyph} (${c.romanization})`}
              onError={() => setImageFailed(true)}
              className="w-full max-w-[16rem] rounded-2xl mx-auto"
            />
          ) : (
            <div>
              <p className="font-kannada text-8xl leading-tight text-brand">{c.glyph}</p>
              <p className="text-2xl font-extrabold">{c.romanization}</p>
            </div>
          )}
          <button
            onClick={onClose}
            aria-label="Close"
            className="text-stone-400 hover:text-stone-700 text-3xl leading-none cursor-pointer"
          >
            ×
          </button>
        </div>

        {c.pronunciationHint && (
          <section className="mt-4">
            <h3 className="text-xs uppercase tracking-wide font-bold text-stone-400">Sounds like</h3>
            <p>{c.pronunciationHint}</p>
          </section>
        )}

        {c.mnemonic && (
          <section className="mt-4">
            <h3 className="text-xs uppercase tracking-wide font-bold text-stone-400">Memory aid</h3>
            <p>{c.mnemonic}</p>
          </section>
        )}

        <section className="mt-4">
          <h3 className="text-xs uppercase tracking-wide font-bold text-stone-400">Example words</h3>
          {isLoading && <Loading />}
          {error && <ErrorBox error={error} />}
          {data && data.exampleWords.length === 0 && (
            <p className="text-stone-400 text-sm">No example words yet.</p>
          )}
          <ul className="mt-1 space-y-2">
            {data?.exampleWords.map((w) => (
              <li key={w.wordKn} className="flex items-baseline gap-3">
                <span className="font-kannada text-2xl">{w.wordKn}</span>
                <span className="text-stone-500">{w.transliteration}</span>
                <span className="text-stone-400">·</span>
                <span>{w.meaningEn}</span>
              </li>
            ))}
          </ul>
        </section>
      </div>
    </div>
  );
}
