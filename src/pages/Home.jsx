import { Link } from "react-router-dom";

function Cta({ to, title, text, kn }) {
  return (
    <Link
      to={to}
      className="flex-1 bg-white border border-orange-100 rounded-3xl p-8 shadow-sm hover:shadow-lg
                 hover:-translate-y-1 transition block"
    >
      <p className="font-kannada text-5xl text-brand">{kn}</p>
      <h2 className="mt-3 text-2xl font-extrabold">{title}</h2>
      <p className="mt-1 text-stone-600">{text}</p>
    </Link>
  );
}

export default function Home() {
  return (
    <div>
      <section className="text-center py-10">
        <p className="font-kannada text-6xl text-brand">ಕನ್ನಡ</p>
        <h1 className="mt-4 text-4xl font-extrabold">Learn the Kannada alphabet</h1>
        <p className="mt-3 text-lg text-stone-600 max-w-xl mx-auto">
          Start with vowels and consonants, then test yourself with a quick quiz. No sign-up needed.
        </p>
      </section>

      <div className="flex flex-col sm:flex-row gap-6">
        <Cta to="/learn" kn="ಕಲಿ" title="Learn" text="Browse every letter with sounds and example words." />
        <Cta to="/practice" kn="ಅಭ್ಯಾಸ" title="Practice" text="Quiz yourself on the letters you've studied." />
      </div>
    </div>
  );
}
