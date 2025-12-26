export default function Scenarios() {
  return (
    <div style={{ display: "flex", flexDirection: "column", gap: "24px" }}>
      
      {/* HEADER */}
      <div style={{ display: "flex", justifyContent: "space-between", alignItems: "center" }}>
        <h1 style={{ fontSize: "24px", fontWeight: "600" }}>Scénarios</h1>

        <button
          style={{
            background: "#2563eb",
            color: "white",
            padding: "10px 16px",
            borderRadius: "6px",
            border: "none",
            fontWeight: "600",
            cursor: "pointer",
          }}
        >
          + Créer un nouveau scénario
        </button>
      </div>

      {/* MAIN CONTENT */}
      <div
        style={{
          display: "grid",
          gridTemplateColumns: "380px 1fr",
          gap: "20px",
        }}
      >

        {/* ========================= */}
        {/* COLONNE GAUCHE — OPÉRATIONNEL */}
        {/* ========================= */}
        <section
          style={{
            background: "#020617",
            border: "1px solid #1e293b",
            borderRadius: "8px",
            padding: "20px",
            display: "flex",
            flexDirection: "column",
            gap: "16px",
          }}
        >
          <Block title="Statut">
            <StatusLine label="État" value="🟢 Actif" />
            <StatusLine label="Version" value="v2" />
            <StatusLine label="Objectif" value="Lead PV" />
          </Block>

          <Block title="Activité">
            <StatusLine label="Appels" value="—" />
            <StatusLine label="OK machine" value="—" />
            <StatusLine label="Conversion" value="—" />
          </Block>

          <Block title="Affectations">
            <StatusLine label="Clients" value="—" />
            <StatusLine label="Campagnes" value="—" />
          </Block>

          <Block title="Derniers événements">
            <div style={{ fontSize: "13px", opacity: 0.6 }}>
              Aucun événement récent
            </div>
          </Block>
        </section>

        {/* ========================= */}
        {/* COLONNE DROITE — STRUCTURE */}
        {/* ========================= */}
        <section
          style={{
            background: "#020617",
            border: "1px solid #1e293b",
            borderRadius: "8px",
            padding: "20px",
            display: "flex",
            flexDirection: "column",
            gap: "16px",
          }}
        >
          <Accordion title="Structure du scénario">
            <StepItem label="Intro" />
            <StepItem label="Bloc pédagogique" />
            <StepItem label="Qualification" />
            <StepItem label="RDV" />
          </Accordion>

          <Accordion title="Objections">
            <div style={{ fontSize: "13px", opacity: 0.6 }}>
              Aucune objection configurée
            </div>
          </Accordion>

          <Accordion title="Audio / Voix">
            <StatusLine label="Voix" value="—" />
            <StatusLine label="Variantes" value="—" />
          </Accordion>

          <Accordion title="Règles avancées">
            <div style={{ fontSize: "13px", opacity: 0.6 }}>
              Paramètres avancés (non configurés)
            </div>
          </Accordion>
        </section>

      </div>
    </div>
  );
}

/* ========================= */
/* COMPOSANTS LOCAUX */
/* ========================= */

function Block({ title, children }) {
  return (
    <div style={{ display: "flex", flexDirection: "column", gap: "8px" }}>
      <div style={{ fontSize: "14px", fontWeight: "600", opacity: 0.8 }}>
        {title}
      </div>
      {children}
    </div>
  );
}

function StatusLine({ label, value }) {
  return (
    <div
      style={{
        display: "flex",
        justifyContent: "space-between",
        fontSize: "13px",
        opacity: 0.8,
      }}
    >
      <span>{label}</span>
      <span>{value}</span>
    </div>
  );
}

function Accordion({ title, children }) {
  return (
    <div
      style={{
        border: "1px solid #1e293b",
        borderRadius: "6px",
        padding: "12px",
        display: "flex",
        flexDirection: "column",
        gap: "10px",
      }}
    >
      <div style={{ fontSize: "14px", fontWeight: "600" }}>{title}</div>
      {children}
    </div>
  );
}

function StepItem({ label }) {
  return (
    <div
      style={{
        padding: "8px",
        border: "1px solid #1e293b",
        borderRadius: "4px",
        fontSize: "13px",
        opacity: 0.85,
      }}
    >
      {label}
    </div>
  );
}
