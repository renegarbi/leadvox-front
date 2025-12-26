import { Outlet, Link } from "react-router-dom";

export default function PublicLayout() {
  return (
    <div>
      <header>
        <nav>
          <Link to="/">Home</Link> |{" "}
          <Link to="/demo">Demo</Link> |{" "}
          <Link to="/login">Login</Link>
        </nav>
      </header>
      <main>
        <Outlet />
      </main>
    </div>
  );
}
