export default function Telephony() {
  return (
    <div>
      <h1>Téléphonie – Administration</h1>

      <p style={{ marginTop: "10px", opacity: 0.8 }}>
        Supervision de la couche téléphonie (trunks, canaux, numéros).
      </p>

      {/* ÉTAT GLOBAL */}
      <section style={{ marginTop: "30px" }}>
        <h2>État global</h2>
        <ul>
          <li>📞 Téléphonie : opérationnelle</li>
          <li>🔗 Trunks actifs : 1</li>
          <li>📡 Canaux disponibles : 17</li>
        </ul>
      </section>

      {/* TRUNKS */}
      <section style={{ marginTop: "30px" }}>
        <h2>Trunks</h2>

        <table style={{ width: "100%", borderCollapse: "collapse" }}>
          <thead>
            <tr style={{ textAlign: "left", borderBottom: "2px solid #ccc" }}>
              <th>Nom</th>
              <th>Fournisseur</th>
              <th>Statut</th>
              <th>Canaux</th>
              <th>Numéro affiché (CLI)</th>
            </tr>
          </thead>

          <tbody>
            <tr style={{ borderBottom: "1px solid #ddd" }}>
              <td>Trunk principal</td>
              <td>DSTNY</td>
              <td>🟢 Actif</td>
              <td>17</td>
              <td>06 XX XX XX XX</td>
            </tr>
          </tbody>
        </table>
      </section>

      {/* AFFECTATION */}
      <section style={{ marginTop: "30px" }}>
        <h2>Affectation des canaux</h2>

        <table style={{ width: "100%", borderCollapse: "collapse" }}>
          <thead>
            <tr style={{ textAlign: "left", borderBottom: "2px solid #ccc" }}>
              <th>Usage</th>
              <th>Scénario</th>
              <th>Canaux alloués</th>
            </tr>
          </thead>

          <tbody>
            <tr style={{ borderBottom: "1px solid #ddd" }}>
              <td>Démo</td>
              <td>PV Autoconsommation</td>
              <td>2</td>
            </tr>

            <tr style={{ borderBottom: "1px solid #ddd" }}>
              <td>Production</td>
              <td>PV Décalage</td>
              <td>15</td>
            </tr>
          </tbody>
        </table>
      </section>

      <p style={{ marginTop: "20px", fontSize: "14px", opacity: 0.6 }}>
        La gestion avancée des trunks et des canaux sera ajoutée ultérieurement.
      </p>
    </div>
  );
}
