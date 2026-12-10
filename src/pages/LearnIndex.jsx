import { Link } from "react-router-dom";
import { useQuery } from "@tanstack/react-query";
import { api } from "../api/client.js";
import { Loading, ErrorBox } from "../components/QueryState.jsx";

export default function LearnIndex() {
  const { data, isLoading, error } = useQuery({ queryKey: ["groups"], queryFn: api.groups });

  if (isLoading) return <Loading />;
  if (error) return <ErrorBox error={error} />;

  return (
    <div>
      <h1 className="text-3xl font-extrabold">Learn</h1>
      <p className="text-stone-600 mt-1">Pick a group of letters to study.</p>

      <div className="grid sm:grid-cols-2 gap-4 mt-6">
        {data.map((g) => (
          <Link
            key={g.slug}
            to={`/learn/${g.slug}`}
            className="bg-white border border-orange-100 rounded-2xl p-5 shadow-sm hover:shadow-md
                       hover:border-brand transition block"
          >
            <div className="flex items-baseline justify-between">
              <h2 className="text-xl font-extrabold">{g.nameEn}</h2>
              <span className="font-kannada text-xl text-brand">{g.nameKn}</span>
            </div>
            <p className="text-stone-600 text-sm mt-2">{g.description}</p>
            <p className="text-xs font-bold text-stone-400 mt-3">{g.characterCount} characters</p>
          </Link>
        ))}
      </div>
    </div>
  );
}
