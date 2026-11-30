import React, { useState, useEffect } from "react";

export default function App() {
  const [script, setScript] = useState("");
  const [voice, setVoice] = useState("male");
  const [audioUrl, setAudioUrl] = useState("");
  const [loading, setLoading] = useState(false);
  const [msg, setMsg] = useState("");

  useEffect(() => {
    return () => {
      if (audioUrl) URL.revokeObjectURL(audioUrl);
    };
  }, [audioUrl]);

  async function previewVoice() {
    if (!script.trim()) {
      setMsg("आधी मराठी स्क्रिप्ट लिहा.");
      return;
    }

    if (script.trim().length > 3500) {
      setMsg("एका वेळी जास्तीत जास्त 3500 अक्षरे वापरा.");
      return;
    }

    setLoading(true);
    setMsg("नवीन Sarvam AI मराठी आवाज तयार होत आहे...");

    try {
      const response = await fetch("/api/tts", {
        method: "POST",
        headers: {
          "Content-Type": "application/json"
        },
        cache: "no-store",
        body: JSON.stringify({
          text: script.trim(),
          voice: voice
        })
      });

      if (!response.ok) {
        const errorText = await response.text();
        let errorMessage = errorText;

        try {
          const errorData = JSON.parse(errorText);
          errorMessage =
            errorData.details ||
            errorData.error ||
            errorData.message ||
            errorText;
        } catch (_) {}

        throw new Error(errorMessage || "आवाज तयार झाला नाही.");
      }

      const audioBlob = await response.blob();

      if (!audioBlob.type.startsWith("audio/")) {
        throw new Error("API कडून ऑडिओ मिळाला नाही. TTS सेटिंग तपासा.");
      }

      const newAudioUrl = URL.createObjectURL(audioBlob);
      setAudioUrl(newAudioUrl);

      setMsg(
        voice === "female"
          ? "महिला मराठी निवेदिकेचा आवाज तयार झाला!"
          : "पुरुष मराठी निवेदकाचा आवाज तयार झाला!"
      );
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
        <span>TECH YOJANA UPDATE</span>
      </header>

      <section className="hero">
        <small>✦ AI CREATOR STUDIO</small>
        <h1>
          तुमची मराठी स्क्रिप्ट,
          <br />
          <i>प्रोफेशनल व्हिडिओ</i>
        </h1>
        <p>नैसर्गिक आणि उत्साही मराठी AI निवेदन तयार करा.</p>
      </section>

      <section>
        <h2>① मराठी स्क्रिप्ट</h2>
        <label>तुमची स्क्रिप्ट येथे लिहा</label>

        <textarea
          rows="8"
          value={script}
          maxLength={3500}
          onChange={(e) => setScript(e.target.value)}
          placeholder="नमस्कार मित्रांनो! आज आपण एका महत्त्वाच्या सरकारी योजनेची सविस्तर माहिती जाणून घेणार आहोत..."
        />

        <small>{script.length} / 3500 अक्षरे</small>
      </section>

      <section>
        <h2>② प्रोफेशनल मराठी AI आवाज</h2>
        <label>तुमचा निवेदक निवडा</label>

        <nav>
          <button
            type="button"
            className={voice === "male" ? "on" : ""}
            onClick={() => {
              setVoice("male");
              setMsg("पुरुष मराठी निवेदक निवडला आहे.");
              setAudioUrl("");
            }}
          >
            🎙️ पुरुष निवेदक
          </button>

          <button
            type="button"
            className={voice === "female" ? "on" : ""}
            onClick={() => {
              setVoice("female");
              setMsg("महिला मराठी निवेदिका निवडली आहे.");
              setAudioUrl("");
            }}
          >
            🎙️ महिला निवेदिका
          </button>
        </nav>

        <p>
          निवडलेला आवाज:{" "}
          <b>{voice === "female" ? "Neha – Marathi Narration" : "Soham – Marathi Narration"}</b>
        </p>

        <button
          type="button"
          className="gold"
          onClick={previewVoice}
          disabled={loading}
        >
          {loading ? "आवाज तयार होत आहे..." : "🎧 नवीन आवाज तयार करा"}
        </button>

        {msg && <p className="note">{msg}</p>}

        {audioUrl && (
          <div>
            <label>तयार झालेला नवीन AI आवाज</label>
            <audio key={audioUrl} controls src={audioUrl}>
              तुमचा ब्राउझर ऑडिओ प्ले करू शकत नाही.
            </audio>
          </div>
        )}
      </section>

      <footer>TECH YOJANA UPDATE • BLACK + GOLD</footer>
    </main>
  );
}
