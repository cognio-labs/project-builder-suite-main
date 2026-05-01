import { Link } from "react-router-dom";

export default function NotFound() {
  return (
    <div className="p-8">
      <h1 className="text-2xl">Page not found</h1>
      <Link to="/">Go home</Link>
    </div>
  );
}
