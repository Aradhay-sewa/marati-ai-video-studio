export async function onRequestPost({ request, env }) {
  try {
    if (!env.SARVAM_API_KEY) {
      return Response.json(
        { error: "Sarvam API Key सेट केलेली नाही." },
        { status: 500 }
      );
    }

    const { text, voice } = await request.json();

    if (!text || !text.trim()) {
      return Response.json(
        { error: "कृपया मराठी स्क्रिप्ट लिहा." },
        { status: 400 }
      );
    }

    if (text.length > 3500) {
      return Response.json(
        { error: "एका विनंतीत जास्तीत जास्त 3500 अक्षरे द्या." },
        { status: 400 }
      );
    }

    const result = await fetch(
      "https://api.sarvam.ai/text-to-speech/stream",
      {
        method: "POST",
        headers: {
          "api-subscription-key": env.SARVAM_API_KEY,
          "Content-Type": "application/json"
        },
        body: JSON.stringify({
          text,
          language_code: "mr-IN",
          model: "bulbul:v4",
          speaker: voice === "female" ? "neha_mr_narration" : "soham_mr_narration",
         
          pace: 1.0,
          pitch: 0.0,
          loudness: 1.0,
          output_audio_codec: "mp3"
        })
      }
    );

    if (!result.ok) {
      const error = await result.text();
      return Response.json(
        { error: "Sarvam API त्रुटी: " + error },
        { status: result.status }
      );
    }

    return new Response(result.body, {
      headers: {
        "Content-Type": "audio/mpeg",
        "Cache-Control": "no-store"
      }
    });

  } catch (error) {
    return Response.json(
      { error: "आवाज तयार करताना त्रुटी आली." },
      { status: 500 }
    );
  }
}
