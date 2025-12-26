import { Outlet, Link } from "react-router-dom";

export default function SiteLayout() {
  return (
    <div style={{ padding: "40px", fontFamily: "Arial" }}>
      <header style={{ marginBottom: "40px" }}>
        <h1>Leadvox</h1>
        <nav>
          <Link to="/">Accueil</Link> |{" "}
          <Link to="/login">Connexion</Link>
        </nav>
      </header>

      <Outlet />
    </div>
  );
}
