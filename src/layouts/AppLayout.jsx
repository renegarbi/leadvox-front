import { Outlet, Link, useLocation } from "react-router-dom";

export default function AppLayout() {
  const { pathname } = useLocation();

  function NavItem({ to, label }) {
    const active = pathname === to;
    return (
      <Link
        to={to}
        style={{
          textDecoration: "none",
          color: "white",
          fontWeight: active ? "600" : "400",
          opacity: active ? 1 : 0.7,
        }}
      >
        {label}
      </Link>
    );
  }

  return (
    <div style={{ display: "flex", minHeight: "100vh", background: "#020617" }}>
      
      {/* SIDEBAR */}
      <aside
        style={{
          width: "220px",
          padding: "20px",
          background: "#020617",
          borderRight: "1px solid #1e293b",
          display: "flex",
          flexDirection: "column",
          gap: "16px",
        }}
      >
        <h2 style={{ color: "white", marginBottom: "20px" }}>Leadvox</h2>

        <NavItem to="/app/dashboard" label="Dashboard" />
        <NavItem to="/app/scenarios" label="Scénarios" />
        <NavItem to="/app/telephony" label="Téléphonie" />
        <NavItem to="/app/infra" label="Infrastructure" />
        <NavItem to="/app/users" label="Utilisateurs" />
      </aside>

      {/* CONTENT */}
      <main style={{ flex: 1, padding: "32px", color: "white" }}>
        <Outlet />
      </main>
    </div>
  );
}
