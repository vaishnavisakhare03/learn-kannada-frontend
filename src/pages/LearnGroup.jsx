import { useMemo, useState } from "react";
import { Link, useParams } from "react-router-dom";
import { useQuery } from "@tanstack/react-query";
import { api } from "../api/client.js";
import { Loading, ErrorBox } from "../components/QueryState.jsx";
import CharacterCard from "../components/CharacterCard.jsx";
import CharacterModal from "../components/CharacterModal.jsx";

// Keep characters in server order, grouped by their `section` label.
function groupBySection(characters) {
  const map = new Map();
  for (const c of characters) {
    const key = c.section ?? "";
    if (!map.has(key)) map.set(key, []);
    map.get(key).push(c);
  }
  return [...map.entries()];
}

export default function LearnGroup() {
  const { groupSlug } = useParams();
  const [selected, setSelected] = useState(null);

  const { data, isLoading, error } = useQuery({
    queryKey: ["group", groupSlug],
    queryFn: () => api.group(groupSlug),
  });

  const sections = useMemo(() => (data ? groupBySection(data.characters) : []), [data]);

  if (isLoading) return <Loading />;
  if (error) {
    return error.status === 404 ? (
      <p>Group not found. <Link className="text-brand underline" to="/learn">Back to Learn</Link></p>
    ) : (
      <ErrorBox error={error} />
    );
  }

  // Kagunita: one row of 13 per consonant, so show it as a wide chart
  const isKagunita = data.slug === "kagunita";

  return (
    <div>
      <Link to="/learn" className="text-sm text-brand font-semibold">← All groups</Link>
      <div className="flex items-baseline gap-3 mt-2">
        <h1 className="text-3xl font-extrabold">{data.nameEn}</h1>
        <span className="font-kannada text-2xl text-brand">{data.nameKn}</span>
      </div>
      <p className="text-stone-600 mt-1">{data.description}</p>

      <div className="mt-6 space-y-8">
        {sections.map(([section, chars]) => (
          <section key={section}>
            {section && !isKagunita && (
              <h2 className="text-sm font-bold uppercase tracking-wide text-stone-400 mb-3">{section}</h2>
            )}
            <div
              className={`grid gap-3 ${
                isKagunita ? "grid-cols-4 sm:grid-cols-7" : "grid-cols-3 sm:grid-cols-5"
              }`}
            >
              {chars.map((c) => (
                <CharacterCard key={c.id} character={c} onClick={setSelected} />
              ))}
            </div>
          </section>
        ))}
      </div>

      {selected && <CharacterModal character={selected} onClose={() => setSelected(null)} />}
    </div>
  );
}
