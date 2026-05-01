import { Link } from "react-router-dom";

export default function Index() {
  return (
    <div className="p-8">
      <h1 className="text-2xl mb-4">Welcome</h1>
      <div className="space-x-4">
        <Link to="/dashboard" className="text-primary">Dashboard</Link>
        <Link to="/auth" className="text-primary">Auth</Link>
      </div>
    </div>
  );
}
