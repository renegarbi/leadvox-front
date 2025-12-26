import { useState } from "react";

/**
 * Infra — V1 visuelle
 * - Lecture seule
 * - Monitoring global
 * - Bouton "Ajouter un serveur" (placeholder)
 * - Même identité que Dashboard / Téléphonie
 */

function Card({ title, children }) {
  return (
    <section
      style={{
        background: "rgba(255,255,255,0.03)",
        border: "1px solid rgba(255,255,255,0.08)",
        borderRadius: 14,
        padding: 18,
        boxShadow: "0 10px 30px rgba(0,0,0,0.35)",
        backdropFilter: "blur(6px)",
      }}
    >
      <div style={{ fontSize: 18, fontWeight: 700, marginBottom: 14 }}>
        {title}
      </div>
      {children}
    </section>
  );
}

function Row({ label, value }) {
  return (
    <div
      style={{
        display: "flex",
        justifyContent: "space-between",
        padding: "10px 0",
        borderBottom: "1px solid rgba(255,255,255,0.06)",
        gap: 12,
      }}
    >
      <span style={{ opacity: 0.9 }}>{label}</span>
      <span style={{ fontWeight: 600 }}>{value}</span>
    </div>
  );
}

function Pill({ text, tone = "neutral" }) {
  const toneStyle =
    tone === "ok"
      ? { background: "rgba(34,197,94,0.14)", border: "1px solid rgba(34,197,94,0.35)", color: "rgba(134,239,172,1)" }
      : tone === "warn"
      ? { background: "rgba(245,158,11,0.14)", border: "1px solid rgba(245,158,11,0.35)", color: "rgba(253,186,116,1)" }
      : tone === "err"
      ? { background: "rgba(239,68,68,0.14)", border: "1px solid rgba(239,68,68,0.35)", color: "rgba(252,165,165,1)" }
      : { background: "rgba(148,163,184,0.12)", border: "1px solid rgba(148,163,184,0.25)", color: "rgba(226,232,240,0.9)" };

  return (
    <span
      style={{
        display: "inline-flex",
        alignItems: "center",
        padding: "6px 10px",
        borderRadius: 999,
        fontSize: 12,
        fontWeight: 700,
        letterSpacing: 0.2,
        ...toneStyle,
      }}
    >
      {text}
    </span>
  );
}

function Accordion({ title, defaultOpen = false, children }) {
  const [open, setOpen] = useState(defaultOpen);
  return (
    <div
      style={{
        background: "rgba(255,255,255,0.02)",
        border: "1px solid rgba(255,255,255,0.07)",
        borderRadius: 14,
        overflow: "hidden",
      }}
    >
      <button
        onClick={() => setOpen((v) => !v)}
        style={{
          width: "100%",
          display: "flex",
          justifyContent: "space-between",
          padding: "14px",
          background: "transparent",
          border: "none",
          color: "inherit",
          cursor: "pointer",
          fontSize: 16,
          fontWeight: 800,
        }}
      >
        <span>{title}</span>
        <span style={{ opacity: 0.7, transform: open ? "rotate(180deg)" : "rotate(0deg)", transition: "transform 160ms ease" }}>
          ▾
        </span>
      </button>
      {open && (
        <div style={{ padding: 14, paddingTop: 0 }}>
          <div style={{ height: 1, background: "rgba(255,255,255,0.06)", marginBottom: 12 }} />
          {children}
        </div>
      )}
    </div>
  );
}

export default function Infra() {
  return (
    <div style={{ minHeight: "calc(100vh - 40px)" }}>
      {/* Header */}
      <div
        style={{
          display: "flex",
          justifyContent: "space-between",
          alignItems: "flex-start",
          gap: 14,
          marginBottom: 18,
          flexWrap: "wrap",
        }}
      >
        <div>
          <h1 style={{ margin: 0, fontSize: 44 }}>Infrastructure</h1>
          <div style={{ opacity: 0.75, marginTop: 8 }}>
            Vue globale — lecture seule (V1)
          </div>
        </div>

        <button
          type="button"
          title="Ajout serveur — actions définies plus tard"
          style={{
            padding: "12px 16px",
            borderRadius: 12,
            border: "1px solid rgba(59,130,246,0.55)",
            background: "linear-gradient(180deg, rgba(37,99,235,0.95), rgba(29,78,216,0.95))",
            color: "white",
            fontWeight: 800,
            cursor: "pointer",
          }}
        >
          + Ajouter un serveur
        </button>
      </div>

      {/* Grid */}
      <div
        style={{
          display: "grid",
          gridTemplateColumns: "1.1fr 0.9fr",
          gap: 16,
        }}
      >
        {/* Left column */}
        <div style={{ display: "grid", gap: 16 }}>
          <Card title="Serveurs">
            <Row label="Serveurs actifs" value="—" />
            <Row label="Charge globale" value="—" />
            <Row label="Disponibilité" value="—" />
            <div style={{ marginTop: 10 }}>
              <Pill text="Infra OK" tone="ok" />
            </div>
          </Card>

          <Card title="Téléphonie (rappel infra)">
            <Row label="Saturation canaux" value="—" />
            <Row label="Latence moyenne" value="—" />
            <Row label="Erreurs ARI" value="—" />
          </Card>

          <Card title="Alertes intelligentes">
            <div style={{ display: "flex", gap: 10, alignItems: "center" }}>
              <Pill text="Aucune alerte critique" tone="ok" />
              <span style={{ opacity: 0.75, fontSize: 13 }}>
                Cliquables plus tard → Nexa
              </span>
            </div>
          </Card>
        </div>

        {/* Right column */}
        <div style={{ display: "grid", gap: 16 }}>
          <Accordion title="Backends" defaultOpen>
            <Row label="ARI / Asterisk" value="—" />
            <Row label="Nexa backend" value="—" />
            <Row label="DB / Redis" value="—" />
          </Accordion>

          <Accordion title="Règles & sécurité">
            <div style={{ display: "grid", gap: 10 }}>
              <Pill text="Plages horaires (globales)" />
              <Pill text="Plafonds d’appels" />
              <Pill text="Anti-dérapage" />
              <div style={{ opacity: 0.75, fontSize: 13 }}>
                Cadre dur imposé — libertés à l’intérieur (acté)
              </div>
            </div>
          </Accordion>
        </div>
      </div>
    </div>
  );
}
