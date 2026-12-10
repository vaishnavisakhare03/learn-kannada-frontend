import { Link } from "react-router-dom";

export default function NotFound() {
  return (
    <div className="text-center py-16">
      <h1 className="text-3xl font-extrabold">Page not found</h1>
      <Link to="/" className="text-brand underline mt-3 inline-block">Go home</Link>
    </div>
  );
}
