import { useState } from "react";
import axios from "axios";

export default function PitchAssistant() {
  const [prompt, setPrompt] = useState("");
  const [answer, setAnswer] = useState("");

  const askAI = async () => {
    const res = await axios.post("http://localhost:4000/api/ai/assist", {
      type: "pitch",
      prompt,
    });

    setAnswer(res.data.answer);
  };

  return (
    <div style={{ marginBottom: "40px" }}>
      <textarea
        placeholder="Describe your startup idea..."
        value={prompt}
        onChange={(e) => setPrompt(e.target.value)}
        style={{ width: "100%", height: "120px", padding: "10px" }}
      />

      <button
        onClick={askAI}
        style={{
          marginTop: "10px",
          padding: "10px 20px",
          background: "blue",
          color: "white",
          border: "none",
        }}
      >
        Generate Pitch
      </button>

      <pre style={{ whiteSpace: "pre-wrap", marginTop: "20px" }}>
        {answer}
      </pre>
    </div>
  );
}
