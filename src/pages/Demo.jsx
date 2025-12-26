import { useState } from "react";

export default function Demo() {
  const [phone, setPhone] = useState("");
  const [scenario, setScenario] = useState("default");
  const [status, setStatus] = useState("");
  const [loading, setLoading] = useState(false);

  async function launchCall() {
    if (!phone.trim()) {
      setStatus("Veuillez saisir un numéro.");
      return;
    }

    setLoading(true);
    setStatus("Appel en cours…");

    try {
      const res = await fetch("/demo-call", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({
          phone,
          scenario,
        }),
      });

      const text = await res.text();
      if (!res.ok) throw new Error(text);

      setStatus("📞 Appel lancé. Votre téléphone va sonner.");
    } catch (e) {
      console.error(e);
      setStatus("❌ Erreur lancement appel.");
      setLoading(false);
    }
  }

  return (
    <div
      style={{
        maxWidth: "360px",
        margin: "0 auto",
        padding: "20px",
        background: "#020617",
        color: "#e5e7eb",
        borderRadius: "6px",
      }}
    >
      <h3 style={{ textAlign: "center" }}>Démo Leadvox</h3>

      <select
        value={scenario}
        onChange={(e) => setScenario(e.target.value)}
        style={{
          width: "100%",
          padding: "10px",
          marginBottom: "10px",
          background: "#020617",
          color: "#e5e7eb",
          border: "1px solid #1e293b",
          borderRadius: "4px",
          fontSize: "16px",
        }}
      >
        <option value="default">Scénario par défaut</option>
        <option value="pv_autoconsommation_v1">PV Autoconsommation</option>
        <option value="pv_decalage_v1">PV Décalage</option>
      </select>

      <input
        type="tel"
        placeholder="Numéro (ex : 06...)"
        value={phone}
        onChange={(e) => setPhone(e.target.value)}
        style={{
          width: "100%",
          padding: "10px",
          marginBottom: "10px",
          background: "#020617",
          color: "#e5e7eb",
          border: "1px solid #1e293b",
          borderRadius: "4px",
          fontSize: "16px",
        }}
      />

      <button
        onClick={launchCall}
        disabled={loading}
        style={{
          width: "100%",
          padding: "12px",
          background: "#2563eb",
          color: "white",
          border: "none",
          borderRadius: "4px",
          cursor: loading ? "not-allowed" : "pointer",
          fontWeight: "bold",
          fontSize: "16px",
          opacity: loading ? 0.6 : 1,
        }}
      >
        Lancer l’appel
      </button>

      <div
        style={{
          marginTop: "12px",
          fontSize: "14px",
          minHeight: "18px",
          textAlign: "center",
        }}
      >
        {status}
      </div>
    </div>
  );
}
