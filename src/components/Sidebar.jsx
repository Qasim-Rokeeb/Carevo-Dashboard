import { Link } from "react-router-dom";

export default function Sidebar() {
  return (
    <aside className="bg-white w-64 p-4 shadow hidden md:block">
      <h1 className="text-xl font-bold mb-6">Carevo Admin</h1>
      <ul className="space-y-3">
        <li><Link to="/">Dashboard</Link></li>
        <li><Link to="/library">Content Library</Link></li>
        <li><Link to="/upload">Upload Content</Link></li>
        <li><Link to="/analytics">Analytics</Link></li>
        <li><Link to="/settings">Settings</Link></li>
      </ul>
    </aside>
  );
}
