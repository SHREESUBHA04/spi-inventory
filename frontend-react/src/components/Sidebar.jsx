import { NavLink } from "react-router-dom";

export default function Sidebar() {
  return (
    <aside className="sidebar">
      <h2 className="company-title">SHREE PALANIANDAVAR INDUSTRIES</h2>

      <nav>
        <NavLink to="/" end>📊 Dashboard</NavLink>
        <NavLink to="/add">➕ Add Bearing</NavLink>
        <NavLink to="/update">✏️ Update Bearing</NavLink>
        <NavLink to="/delete">🗑️ Remove Bearing</NavLink>
        <NavLink to="/view">📋 View Bearings</NavLink>
      </nav>
    </aside>
  );
}
