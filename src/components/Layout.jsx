import { Link } from "react-router-dom";

export default function Layout({ children }) {
  return (
    <div className="app-shell">
      <aside className="sidebar">
        <div className="sidebar-logo">Leadvox</div>

        <nav className="sidebar-nav">
          <Link className="nav-link" to="/">
            Accueil
          </Link>
          <Link className="nav-link" to="/testvoice">
            Test Voix
          </Link>
          <Link className="nav-link" to="/appels">
            Appels
          </Link>
          <Link className="nav-link" to="/campagnes">
            Campagnes
          </Link>
          <Link className="nav-link" to="/scenarios">
            Scénarios
          </Link>
          <Link className="nav-link" to="/settings">
            Paramètres
          </Link>
        </nav>
      </aside>

      <main className="main-content">
        {children}
      </main>
    </div>
  );
}
