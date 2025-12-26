import React, { useState } from "react";
import axios from "axios";

export default function TestVoice() {
  const [text, setText] = useState("");
  const [audioUrl, setAudioUrl] = useState(null);
  const [loading, setLoading] = useState(false);

  const handleGenerate = async () => {
    if (!text.trim()) return;

    setLoading(true);

    try {
      const res = await axios.post(
        "https://api.leadvox.fr/tts",
        { text },
        { responseType: "blob" }
      );

      const url = URL.createObjectURL(new Blob([res.data], { type: "audio/wav" }));
      setAudioUrl(url);

    } catch (err) {
      console.error(err);
      alert("Erreur lors de la génération vocale");
    }

    setLoading(false);
  };

  return (
    <div style={{ padding: "20px" }}>
      <h1>Test TTS</h1>

      <textarea
        value={text}
        onChange={(e) => setText(e.target.value)}
        rows="5"
        style={{ width: "100%", marginBottom: "10px" }}
        placeholder="Saisissez le texte à vocaliser..."
      />

      <button onClick={handleGenerate} disabled={loading}>
        {loading ? "Génération..." : "Générer"}
      </button>

      {audioUrl && (
        <div style={{ marginTop: "20px" }}>
          <audio controls src={audioUrl}></audio>
        </div>
      )}
    </div>
  );
}
