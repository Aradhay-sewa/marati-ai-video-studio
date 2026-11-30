export async function onRequestPost({ request, env }) {
  try {
    const { text, voice = "male" } = await request.json();

    if (!text || !text.trim()) {
      return Response.json(
        { error: "कृपया मराठी स्क्रिप्ट टाका." },
        { status: 400 }
      );
    }

    if (text.trim().length > 3500) {
      return Response.json(
        { error: "एका वेळी जास्तीत जास्त 3500 अक्षरे वापरा." },
        { status: 400 }
      );
    }

    if (!env.SARVAM_API_KEY) {
      return Response.json(
        { error: "SARVAM_API_KEY Cloudflare मध्ये उपलब्ध नाही." },
        { status: 500 }
      );
    }

    const speaker =
      voice === "female" ? "priya" : "ratan";

    const response = await fetch(
      "https://api.sarvam.ai/text-to-speech/stream",
      {
        method: "POST",
        headers: {
          "api-subscription-key": env.SARVAM_API_KEY,
          "Content-Type": "application/json"
        },
        body: JSON.stringify({
          text: text.trim(),
          model: "bulbul:v3",
          language_code: "mr-IN",
          speaker: speaker,
          pace: 1.05,
          pitch: 0.0,
          loudness: 1.1,
          temperature: 0.7,
          output_audio_codec: "mp3",
          speech_sample_rate: 24000
        })
      }
    );

    if (!response.ok) {
      const details = await response.text();

      return Response.json(
        {
          error: "Sarvam Voice API Error",
          details: details
        },
        { status: response.status }
      );
    }

    return new Response(response.body, {
      status: 200,
      headers: {
        "Content-Type": "audio/mpeg",
        "Cache-Control": "no-store"
      }
    });

  } catch (error) {
    return Response.json(
      {
        error: "आवाज तयार करताना समस्या आली.",
        details: error.message
      },
      { status: 500 }
    );
  }
}
