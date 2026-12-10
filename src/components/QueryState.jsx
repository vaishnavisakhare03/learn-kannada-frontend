import { useEffect, useState } from "react";

// Small helpers so every page shows loading / error the same way.
export function Loading({ label = "Loading…" }) {
  const [slow, setSlow] = useState(false);

  // After a few seconds, explain why it is slow (the free server may be waking up)
  useEffect(() => {
    const timer = setTimeout(() => setSlow(true), 5000);
    return () => clearTimeout(timer);
  }, []);

  return (
    <div className="text-stone-500">
      <p className="animate-pulse">{label}</p>
      {slow && (
        <p className="text-sm mt-1">
          The server is waking up. This can take up to a minute the first time.
        </p>
      )}
    </div>
  );
}

export function ErrorBox({ error }) {
  return (
    <div className="rounded-xl border border-red-200 bg-red-50 text-red-800 p-4">
      <p className="font-semibold">Could not load data.</p>
      <p className="text-sm">
        {error?.message}. The server may still be waking up, so please try again in a minute.
      </p>
    </div>
  );
}
