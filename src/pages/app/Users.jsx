export default function Users() {
  return (
    <div style={{ display: "flex", flexDirection: "column", gap: "24px" }}>
      <h1 style={{ fontSize: "24px", fontWeight: "600" }}>
        Utilisateurs
      </h1>

      <div
        style={{
          background: "#020617",
          border: "1px solid #1e293b",
          borderRadius: "8px",
          padding: "20px",
          fontSize: "14px",
          opacity: 0.7,
        }}
      >
        <p>
          Gestion des utilisateurs (admin / client).
        </p>
        <p>
          Attribution des scénarios, consommation, accès.
        </p>
        <p style={{ marginTop: "12px", fontStyle: "italic" }}>
          (Fonctionnalités à venir)
        </p>
      </div>
    </div>
  );
}
