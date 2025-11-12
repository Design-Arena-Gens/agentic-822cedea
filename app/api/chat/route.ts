import { NextRequest, NextResponse } from "next/server";
import { ChatRequestPayload } from "@/lib/types";

const OPENAI_API_URL = "https://api.openai.com/v1/chat/completions";

export async function POST(request: NextRequest) {
  const apiKey = process.env.OPENAI_API_KEY;

  if (!apiKey) {
    return NextResponse.json(
      {
        error:
          "OPENAI_API_KEY n'est pas configurée côté serveur. Ajoutez-la avant d'utiliser l'agent."
      },
      { status: 500 }
    );
  }

  let payload: ChatRequestPayload;

  try {
    payload = (await request.json()) as ChatRequestPayload;
  } catch {
    return NextResponse.json(
      { error: "Requête invalide. Impossible de décoder le JSON reçu." },
      { status: 400 }
    );
  }

  if (!payload.messages || payload.messages.length === 0) {
    return NextResponse.json(
      { error: "Aucun message fourni pour la génération." },
      { status: 400 }
    );
  }

  try {
    const response = await fetch(OPENAI_API_URL, {
      method: "POST",
      headers: {
        Authorization: `Bearer ${apiKey}`,
        "Content-Type": "application/json"
      },
      body: JSON.stringify({
        model: payload.config?.model ?? "gpt-4o-mini",
        temperature: payload.config?.temperature ?? 0.7,
        max_tokens: payload.config?.maxTokens ?? 800,
        messages: payload.messages
      })
    });

    if (!response.ok) {
      const errorBody = await response.json().catch(() => ({}));
      const errorMessage =
        errorBody?.error?.message ??
        `La requête OpenAI a échoué (status ${response.status}).`;
      return NextResponse.json({ error: errorMessage }, { status: 500 });
    }

    const completion = await response.json();
    const message =
      completion?.choices?.[0]?.message?.content ??
      "Aucune réponse renvoyée par le modèle.";

    return NextResponse.json({ message });
  } catch (error) {
    console.error("[Agent API] fetch error", error);
    return NextResponse.json(
      {
        error:
          "Une erreur réseau est survenue lors de l'appel au modèle. Réessayez dans quelques instants."
      },
      { status: 500 }
    );
  }
}
