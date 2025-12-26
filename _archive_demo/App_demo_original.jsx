import { useState } from "react";
import Home from "./pages/Home.jsx";
import TestVoice from "./pages/TestVoice.jsx";
import Calls from "./pages/Appels.jsx";
import Campaigns from "./pages/Campagnes.jsx";
import Scenarios from "./pages/Scenarios.jsx";
import Settings from "./pages/Settings.jsx";
import Demo from "./pages/Demo.jsx"; // Page de démo

export default function App() {
  const [page, setPage] = useState("home");

  return (
    <div style={{ display: "flex", minHeight: "100vh" }}>
      
      {/* ------- SIDEBAR ------- */}
      <nav
        style={{
          width: "220px",
          backgroundColor: "#0a53be",
          color: "white",
          padding: "20px",
        }}
      >
        <h2 style={{ marginBottom: "20px" }}>Leadvox</h2>

        <ul style={{ listStyle: "none", padding: 0, marginTop: "20px" }}>
          <li style={{ cursor: "pointer", marginBottom: "12px" }} onClick={() => setPage("home")}>
            🏠 Accueil
          </li>
          <li style={{ cursor: "pointer", marginBottom: "12px" }} onClick={() => setPage("demo")}>
            🚀 Démo
          </li>
          <li style={{ cursor: "pointer", marginBottom: "12px" }} onClick={() => setPage("voice")}>
            🎤 Voix
          </li>
          <li style={{ cursor: "pointer", marginBottom: "12px" }} onClick={() => setPage("calls")}>
            📞 Appels
          </li>
          <li style={{ cursor: "pointer", marginBottom: "12px" }} onClick={() => setPage("campaigns")}>
            📊 Campagnes
          </li>
          <li style={{ cursor: "pointer", marginBottom: "12px" }} onClick={() => setPage("scenarios")}>
            🧠 Scénarios
          </li>
          <li style={{ cursor: "pointer" }} onClick={() => setPage("settings")}>
            ⚙️ Paramètres
          </li>
        </ul>
      </nav>

      {/* ------- MAIN CONTENT ------- */}
      <main style={{ flex: 1, padding: "40px" }}>
        
        {page === "home" && <Home />}
        {page === "demo" && <Demo />}
        {page === "voice" && <TestVoice />}
        {page === "calls" && <Calls />}
        {page === "campaigns" && <Campaigns />}
        {page === "scenarios" && <Scenarios />}
        {page === "settings" && <Settings />}

      </main>
    </div>
  );
}
