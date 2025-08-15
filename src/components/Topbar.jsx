import { useAuth } from "../context/AuthContext";

export default function Topbar() {
  const { logout } = useAuth();
  return (
    <header className="bg-white p-4 shadow flex justify-between items-center">
      <h2 className="font-semibold text-lg">Dashboard</h2>
      <button onClick={logout} className="bg-blue-600 text-white px-4 py-2 rounded">Logout</button>
    </header>
  );
}
