import { useState } from "react";
import { useAuth } from "../context/AuthContext";
import { useNavigate } from "react-router-dom";

export default function Login() {
  const { login } = useAuth();
  const nav = useNavigate();
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const [err, setErr] = useState("");
  const [loading, setLoading] = useState(false);

  const handleSubmit = async (e) => {
    e.preventDefault();
    setErr("");
    setLoading(true);
    try {
      await login(email.trim(), password);
      nav("/");
    } catch {
      setErr("Invalid email or password");
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="min-h-screen flex items-center justify-center bg-gray-50">
      <form onSubmit={handleSubmit} className="bg-white p-8 rounded-2xl shadow w-full max-w-sm space-y-6">
        <h1 className="text-2xl font-bold">Carevo Admin Login</h1>
        {err && <div className="p-2 bg-red-50 text-red-700 rounded">{err}</div>}
        <input type="email" className="w-full border rounded-xl p-2" placeholder="Email"
               value={email} onChange={(e) => setEmail(e.target.value)} required />
        <input type="password" className="w-full border rounded-xl p-2" placeholder="Password"
               value={password} onChange={(e) => setPassword(e.target.value)} required />
        <button disabled={loading} className="w-full bg-blue-600 text-white py-2 rounded-xl">
          {loading ? "Logging in..." : "Login"}
        </button>
      </form>
    </div>
  );
}
