export default function Campaigns() {
  return (
    <div>
      <h1>Campagnes – Administration</h1>

      <p style={{ marginTop: "10px", opacity: 0.8 }}>
        Vue d’ensemble des campagnes Leadvox (supervision admin).
      </p>

      {/* ÉTAT GLOBAL */}
      <section style={{ marginTop: "30px" }}>
        <h2>État global</h2>
        <ul>
          <li>📊 Campagnes actives : 1</li>
          <li>⏸️ Campagnes en pause : 0</li>
          <li>🗂️ Campagnes archivées : 1</li>
        </ul>
      </section>

      {/* LISTE DES CAMPAGNES */}
      <section style={{ marginTop: "30px" }}>
        <h2>Liste des campagnes</h2>

        <table style={{ width: "100%", borderCollapse: "collapse" }}>
          <thead>
            <tr style={{ textAlign: "left", borderBottom: "2px solid #ccc" }}>
              <th>Nom</th>
              <th>Type</th>
              <th>Scénario</th>
              <th>Statut</th>
              <th>Planification</th>
              <th>Canaux</th>
            </tr>
          </thead>

          <tbody>
            <tr style={{ borderBottom: "1px solid #ddd" }}>
              <td>Démo interne</td>
              <td>Qualification</td>
              <td>PV Autoconsommation v1</td>
              <td>🟢 Active</td>
              <td>Libre</td>
              <td>2</td>
            </tr>

            <tr style={{ borderBottom: "1px solid #ddd" }}>
              <td>Recyclage leads Q4</td>
              <td>Leads</td>
              <td>PV Décalage v1</td>
              <td>🔴 Archivée</td>
              <td>—</td>
              <td>—</td>
            </tr>
          </tbody>
        </table>
      </section>

      {/* ACCÈS RAPIDE */}
      <section style={{ marginTop: "30px" }}>
        <h2>Accès rapides</h2>
        <ul>
          <li><a href="/demo">▶ Tester un scénario (démo)</a></li>
          <li><a href="/app/scenarios">🧠 Voir les scénarios</a></li>
          <li><a href="/app/telephony">📞 Vérifier la téléphonie</a></li>
        </ul>
      </section>

      <p style={{ marginTop: "20px", fontSize: "14px", opacity: 0.6 }}>
        La création et la gestion avancée des campagnes seront ajoutées
        ultérieurement.
      </p>
    </div>
  );
}
