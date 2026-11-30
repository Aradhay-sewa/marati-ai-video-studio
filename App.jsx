import React, { useState } from "react";

export default function App() {
  const [script, setScript] = useState("");
  const [voice, setVoice] = useState("male");
  const [audioUrl, setAudioUrl] = useState("");
  const [loading, setLoading] = useState(false);
  const [msg, setMsg] = useState("");

  async function previewVoice() {
    if (!script.trim()) {
      setMsg("आधी मराठी स्क्रिप्ट लिहा.");
      return;
    }

    setLoading(true);
    setMsg("Sarvam AI आवाज तयार करत आहे...");

    try {
      const response = await fetch("/api/tts", {
        method: "POST",
        headers: {
          "Content-Type": "application/json"
        },
        body: JSON.stringify({
          text: script,
          voice: voice
        })
      });

      if (!response.ok) {
        const errorData = await response.json();
        throw new Error(errorData.error || "आवाज तयार झाला नाही.");
      }

      const audioBlob = await response.blob();
      const newAudioUrl = URL.createObjectURL(audioBlob);

      if (audioUrl) URL.revokeObjectURL(audioUrl);

      setAudioUrl(newAudioUrl);
      setMsg("आवाज तयार झाला! खाली Play करा.");

    } catch (error) {
      setMsg("त्रुटी: " + error.message);
    } finally {
      setLoading(false);
    }
  }

  return (
    <main>
      <header>
        <b>MARATHI AI VIDEO STUDIO</b>
        <span>ADMIN</span>
      </header>

      <section className="hero">
        <small>✦ AI CREATOR STUDIO</small>
        <h1>
          तुमची मराठी स्क्रिप्ट,
          <br />
          <i>प्रोफेशनल व्हिडिओ</i>
        </h1>
        <p>मराठी स्क्रिप्टसाठी AI आवाज तयार करा.</p>
      </section>

      <section>
        <h2>① मराठी स्क्रिप्ट</h2>

        <label>तुमची स्क्रिप्ट येथे लिहा</label>

        <textarea
          rows="8"
          value={script}
          onChange={(e) => setScript(e.target.value)}
          placeholder="उदा. नमस्कार मित्रांनो, आज आपण एका महत्त्वाच्या सरकारी योजनेची माहिती जाणून घेणार आहोत..."
        />
      </section>

      <section>
        <h2>② Sarvam AI प्रोफेशनल आवाज</h2>

        <label>आवाज निवडा</label>

        <nav>
          <button
            className={voice === "male" ? "on" : ""}
            onClick={() => setVoice("male")}
          >
            पुरुष आवाज
          </button>

          <button
            className={voice === "female" ? "on" : ""}
            onClick={() => setVoice("female")}
          >
            महिला आवाज
          </button>
        </nav>

        <button
          className="gold"
          onClick={previewVoice}
          disabled={loading}
        >
          {loading ? "आवाज तयार होत आहे..." : "🎙️ आवाज तयार करा / Preview"}
        </button>

        {msg && <p className="note">{msg}</p>}

        {audioUrl && (
          <div>
            <label>तयार झालेला AI आवाज</label>
            <audio controls src={audioUrl} />
          </div>
        )}
      </section>

      <footer>
        TECH YOJANA UPDATE • BLACK + GOLD
      </footer>
    </main>
  );
}
