import { NavLink, Link, Outlet } from "react-router-dom";

const linkClass = ({ isActive }) =>
  `px-3 py-1.5 rounded-full font-semibold transition ${
    isActive ? "bg-brand text-white" : "text-stone-600 hover:bg-orange-100"
  }`;

export default function Layout() {
  return (
    <div className="min-h-screen flex flex-col">
      <header className="border-b border-orange-100 bg-white/70 backdrop-blur sticky top-0 z-10">
        <div className="max-w-5xl mx-auto px-4 h-14 flex items-center justify-between">
          <Link to="/" className="flex items-center gap-2 font-extrabold text-lg">
            <span className="font-kannada text-brand text-2xl">ಕ</span>
            Learn Kannada
          </Link>
          <nav className="flex gap-1">
            <NavLink to="/learn" className={linkClass}>Learn</NavLink>
            <NavLink to="/practice" className={linkClass}>Practice</NavLink>
          </nav>
        </div>
      </header>

      <main className="flex-1 max-w-5xl w-full mx-auto px-4 py-8">
        <Outlet />
      </main>

      <footer className="text-center text-sm text-stone-500 py-6">
        Learn Kannada · ಕನ್ನಡ ಕಲಿಯೋಣ
      </footer>
    </div>
  );
}
