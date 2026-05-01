import { useState } from "react";
import { useAuth } from "@/lib/auth";
import { useNavigate } from "react-router-dom";

export default function Auth() {
  const { signIn } = useAuth();
  const [email, setEmail] = useState("");
  const navigate = useNavigate();

  return (
    <div className="p-8 max-w-md mx-auto">
      <h1 className="text-2xl mb-4">Sign in (disabled)</h1>
      <input className="w-full mb-2" value={email} onChange={(e) => setEmail(e.target.value)} placeholder="email" />
      <button className="btn" onClick={async () => { await signIn(email); navigate('/dashboard'); }}>Sign in</button>
    </div>
  );
}
