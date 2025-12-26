export default function Dashboard() {
  return (
    <div style={{ display: "flex", flexDirection: "column", gap: "24px" }}>
      
      {/* ===================== */}
      {/* ÉTAT SYSTÈME (SCAN) */}
      {/* ===================== */}
      <section
        style={{
          display: "grid",
          gridTemplateColumns: "repeat(auto-fit, minmax(220px, 1fr))",
          gap: "16px",
        }}
      >
        <StatusCard
          title="Scénarios"
          status="OK"
          subtitle="3 actifs"
        />
        <StatusCard
          title="Téléphonie"
          status="OK"
          subtitle="12 / 17 canaux"
        />
        <StatusCard
          title="Infrastructure"
          status="OK"
          subtitle="1 serveur actif"
        />
      </section>

      {/* ===================== */}
      {/* ANALYSE SYNTHÉTIQUE */}
      {/* ===================== */}
      <section
        style={{
          display: "grid",
          gridTemplateColumns: "repeat(auto-fit, minmax(260px, 1fr))",
          gap: "16px",
        }}
      >
        <MetricCard
          title="Appels aujourd’hui"
          main="1 240"
          sub="Décroché : 23 %"
        />
        <MetricCard
          title="Performance"
          main="OK machine : 7,2 %"
          sub="RDV pris : 31"
        />
        <MetricCard
          title="Capacité"
          main="8 / 17 canaux"
          sub="Fin batch estimée : ~18h"
        />
      </section>

    </div>
  );
}

/* ===================== */
/* COMPOSANTS LOCAUX */
/* ===================== */

function StatusCard({ title, status, subtitle }) {
  const color =
    status === "OK" ? "#16a34a" :
    status === "WARN" ? "#f59e0b" :
    "#dc2626";

  return (
    <div
      style={{
        padding: "20px",
        borderRadius: "8px",
        background: "#020617",
        color: "white",
        display: "flex",
        flexDirection: "column",
        gap: "8px",
      }}
    >
      <div style={{ fontSize: "18px", fontWeight: "600" }}>{title}</div>
      <div style={{ fontSize: "28px", fontWeight: "700", color }}>
        {status}
      </div>
      <div style={{ fontSize: "14px", opacity: 0.7 }}>
        {subtitle}
      </div>
    </div>
  );
}

function MetricCard({ title, main, sub }) {
  return (
    <div
      style={{
        padding: "20px",
        borderRadius: "8px",
        background: "#020617",
        color: "white",
        display: "flex",
        flexDirection: "column",
        gap: "8px",
      }}
    >
      <div style={{ fontSize: "16px", opacity: 0.8 }}>{title}</div>
      <div style={{ fontSize: "22px", fontWeight: "700" }}>
        {main}
      </div>
      <div style={{ fontSize: "14px", opacity: 0.6 }}>
        {sub}
      </div>
    </div>
  );
}
