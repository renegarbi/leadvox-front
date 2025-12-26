import { Outlet, Link } from "react-router-dom";

export default function ClientLayout() {
  return (
    <div style={{ display: "flex", minHeight: "100vh" }}>
      <aside
        style={{
          width: "220px",
          background: "#020617",
          color: "white",
          padding: "20px",
        }}
      >
        <h2>Leadvox</h2>
        <p style={{ fontSize: "14px", opacity: 0.7 }}>Espace client</p>

        <ul style={{ listStyle: "none", padding: 0, marginTop: "20px" }}>
          <li><Link to="/client/dashboard" style={{ color: "white" }}>Dashboard</Link></li>
          <li><Link to="/client/campaigns" style={{ color: "white" }}>Campagnes</Link></li>
          <li><Link to="/client/leads" style={{ color: "white" }}>Leads</Link></li>
          <li><Link to="/client/settings" style={{ color: "white" }}>Paramètres</Link></li>
        </ul>
      </aside>

      <main style={{ flex: 1, padding: "40px" }}>
        <Outlet />
      </main>
    </div>
  );
}
