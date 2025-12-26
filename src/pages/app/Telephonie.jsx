import { useMemo, useState } from "react";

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
      <div
        style={{
          fontSize: 18,
          fontWeight: 700,
          marginBottom: 14,
          letterSpacing: 0.2,
        }}
      >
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
        alignItems: "center",
        justifyContent: "space-between",
        padding: "10px 0",
        borderBottom: "1px solid rgba(255,255,255,0.06)",
        gap: 12,
      }}
    >
      <div style={{ opacity: 0.9 }}>{label}</div>
      <div style={{ opacity: 0.95, fontWeight: 600 }}>{value}</div>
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

function Accordion({ title, defaultOpen = false, rightHint, children }) {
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
          alignItems: "center",
          justifyContent: "space-between",
          gap: 12,
          padding: "14px 14px",
          background: "transparent",
          color: "inherit",
          border: "none",
          cursor: "pointer",
          fontSize: 16,
          fontWeight: 800,
        }}
      >
        <span style={{ display: "flex", alignItems: "center", gap: 10 }}>
          {title}
          {rightHint ? <span style={{ opacity: 0.75, fontWeight: 600, fontSize: 12 }}>{rightHint}</span> : null}
        </span>
        <span style={{ opacity: 0.7, fontSize: 18, transform: open ? "rotate(180deg)" : "rotate(0deg)", transition: "transform 160ms ease" }}>
          ▾
        </span>
      </button>

      {open ? (
        <div style={{ padding: 14, paddingTop: 0 }}>
          <div style={{ height: 1, background: "rgba(255,255,255,0.06)", marginBottom: 12 }} />
          {children}
        </div>
      ) : null}
    </div>
  );
}

export default function Telephonie() {
  const trunks = useMemo(
    () => [
      { name: "Trunk principal", status: "Actif", tone: "ok" },
      { name: "Trunk secondaire", status: "—", tone: "neutral" },
    ],
    []
  );

  return (
    <div
      style={{
        minHeight: "calc(100vh - 40px)",
        color: "rgba(226,232,240,0.95)",
      }}
    >
      {/* Header */}
      <div
        style={{
          display: "flex",
          alignItems: "flex-start",
          justifyContent: "space-between",
          gap: 14,
          marginBottom: 18,
          flexWrap: "wrap",
        }}
      >
        <div>
          <h1 style={{ margin: 0, fontSize: 44, letterSpacing: 0.2 }}>Téléphonie</h1>
          <div style={{ opacity: 0.75, marginTop: 8 }}>
            V1 (affichage) — la gestion des lignes / CLI sera ajoutée quand on aura les nouveaux canaux et numéros.
          </div>
        </div>

        <button
          type="button"
          disabled
          title="Activation plus tard (quand trunk & gestion CLI seront cadrés)"
          style={{
            padding: "12px 16px",
            borderRadius: 12,
            border: "1px solid rgba(59,130,246,0.55)",
            background: "linear-gradient(180deg, rgba(37,99,235,0.95), rgba(29,78,216,0.95))",
            color: "white",
            fontWeight: 800,
            cursor: "not-allowed",
            opacity: 0.7,
            minWidth: 210,
          }}
        >
          + Ajouter un trunk
        </button>
      </div>

      {/* Grid */}
      <div
        style={{
          display: "grid",
          gridTemplateColumns: "1.05fr 1fr",
          gap: 16,
        }}
      >
        {/* Left column */}
        <div style={{ display: "grid", gap: 16 }}>
          <Card title="État global">
            <Row label="Trunks actifs" value="—" />
            <Row label="Canaux alloués" value="—" />
            <Row label="Charge actuelle" value="—" />
            <div style={{ paddingTop: 10, opacity: 0.75, fontSize: 13 }}>
              (Données branchées plus tard : ARI/asterisk + pipeline multi)
            </div>
          </Card>

          <Card title="Numéros (CLI)">
            <Row label="CLI par défaut" value="—" />
            <Row label="CLI clients" value="—" />
            <div style={{ paddingTop: 10, opacity: 0.75, fontSize: 13 }}>
              Note : l’édition CLI / attribution par trunk/client arrive quand on cadre la téléphonie (Office Maker).
            </div>
          </Card>

          <Card title="Alertes téléphonie">
            <div style={{ display: "flex", alignItems: "center", gap: 10 }}>
              <Pill text="Aucune alerte active" tone="ok" />
              <span style={{ opacity: 0.75, fontSize: 13 }}>Seuils & règles branchés plus tard</span>
            </div>
          </Card>
        </div>

        {/* Right column */}
        <div style={{ display: "grid", gap: 16 }}>
          <Accordion title="Trunks" defaultOpen rightHint="Vue synthétique">
            <div style={{ display: "grid", gap: 10 }}>
              {trunks.map((t) => (
                <div
                  key={t.name}
                  style={{
                    display: "flex",
                    alignItems: "center",
                    justifyContent: "space-between",
                    gap: 12,
                    padding: "12px 12px",
                    borderRadius: 12,
                    border: "1px solid rgba(255,255,255,0.06)",
                    background: "rgba(255,255,255,0.02)",
                  }}
                >
                  <div style={{ fontWeight: 800 }}>{t.name}</div>
                  <Pill text={t.status} tone={t.tone} />
                </div>
              ))}
              <div style={{ opacity: 0.75, fontSize: 13 }}>
                (Ajout/édition trunk à activer plus tard — on ne touche pas à la téléphonie sans cadrage)
              </div>
            </div>
          </Accordion>

          <Accordion title="Allocation des canaux" rightHint="Par serveur / par client">
            <div style={{ display: "grid", gap: 12 }}>
              <div style={{ display: "flex", justifyContent: "space-between", gap: 12 }}>
                <div style={{ fontWeight: 800 }}>Par serveur</div>
                <span style={{ opacity: 0.75 }}>—</span>
              </div>
              <div style={{ display: "flex", justifyContent: "space-between", gap: 12 }}>
                <div style={{ fontWeight: 800 }}>Par client</div>
                <span style={{ opacity: 0.75 }}>—</span>
              </div>
              <div style={{ opacity: 0.75, fontSize: 13 }}>
                (L’UX est posée — la logique arrive avec le pipeline multi + page “Infra” unifiée.)
              </div>
            </div>
          </Accordion>

          <Accordion title="Règles & sécurité" rightHint="anti-dérapage / quotas">
            <div style={{ display: "grid", gap: 10 }}>
              <Pill text="Limites globales (à définir)" />
              <Pill text="Quotas / anti-dérapage (à brancher)" />
              <Pill text="Protection abuse / rate limit (plus tard)" />
              <div style={{ opacity: 0.75, fontSize: 13 }}>
                On garde ce bloc “cadre dur” (plages, plafonds, anti-dérapage) — comme on l’a acté.
              </div>
            </div>
          </Accordion>
        </div>
      </div>

      {/* Responsive tweak */}
      <style>{`
        @media (max-width: 980px) {
          ._telephonie_grid {
            grid-template-columns: 1fr !important;
          }
        }
      `}</style>
    </div>
  );
}
