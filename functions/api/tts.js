export async function onRequestPost({ request, env }) {
  try {
    const { text, voice = "male" } = await request.json();

    if (!text || !text.trim()) {
      return Response.json(
        { error: "कृपया निवेदनासाठी मजकूर टाका." },
        { status: 400 }
      );
    }

    if (!env.SARVAM_API_KEY) {
      return Response.json(
        { error: "SARVAM_API_KEY सेट केलेली नाही." },
        { status: 500 }
      );
    }

    const speaker =
      voice === "female"
        ? "neha_mr_narration"
        : "soham_mr_narration";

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
          target_language_code: "mr-IN",
          language_code: "mr-IN",
          model: "bulbul:v4-flash",
          speaker: speaker,
          pace: 1.0,
          pitch: 0.05,
          loudness: 1.1,
          temperature: 0.65,
          output_audio_codec: "mp3",
          speech_sample_rate: 24000
        })
      }
    );

    if (!response.ok) {
      const errorText = await response.text();

      return Response.json(
        {
          error: "Sarvam Voice API Error",
          details: errorText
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
        error: "Voice तयार करताना समस्या आली.",
        details: error.message
      },
      { status: 500 }
    );
  }
}
