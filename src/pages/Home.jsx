import { useState } from "react";

export default function Home() {
  const [phone, setPhone] = useState("");
  const [status, setStatus] = useState("");

  async function lancerAppel() {
    if (!phone.trim()) {
      setStatus("❌ Entrez un numéro !");
      return;
    }

    setStatus("Envoi de l'appel...");

    try {
      const res = await fetch("https://api.leadvox.fr/demo-call", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ phone }),
      });

      if (!res.ok) {
        const err = await res.text();
        setStatus("❌ Erreur backend : " + err);
        return;
      }

      const data = await res.json();

      if (data.status === "ok") {
        setStatus("📞 Appel lancé ! Votre téléphone va sonner.");
      } else {
        setStatus("❌ Erreur : " + (data.detail || "Erreur inconnue"));
      }
    } catch (e) {
      setStatus("❌ Erreur réseau : " + e.message);
    }
  }

  return (
    <div style={{ padding: "20px", fontFamily: "Arial" }}>
      <h1>Démo Leadvox</h1>
      <p>Entrez un numéro et lancez un appel via la démo.</p>

      <input
        type="text"
        placeholder="Numéro (ex: 0601020304)"
        value={phone}
        onChange={(e) => setPhone(e.target.value)}
        style={{ padding: "8px", width: "250px", marginRight: "10px" }}
      />

      <button
        onClick={lancerAppel}
        style={{
          padding: "10px 20px",
          backgroundColor: "#007bff",
          color: "white",
          border: "none",
          borderRadius: "4px",
          cursor: "pointer",
        }}
      >
        Lancer l'appel
      </button>

      <p style={{ marginTop: "20px", fontSize: "18px" }}>{status}</p>
    </div>
  );
}
