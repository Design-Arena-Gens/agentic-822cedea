"use client";

import { useState } from "react";
import { ChatMessage } from "@/lib/types";
import { buildSystemPrompt, defaultPersona } from "@/lib/utils";
import AgentConfigPanel from "./AgentConfigPanel";
import ChatPanel from "./ChatPanel";

type PendingMessage = ChatMessage & { status: "pending" | "error" };

const randomId = () => {
  if (typeof crypto !== "undefined" && "randomUUID" in crypto) {
    return crypto.randomUUID();
  }
  return Math.random().toString(36).slice(2, 10);
};

export default function AgentStudio() {
  const [persona, setPersona] = useState(defaultPersona);
  const [messages, setMessages] = useState<ChatMessage[]>([]);
  const [isLoading, setIsLoading] = useState(false);
  const [pending, setPending] = useState<PendingMessage | null>(null);

  const resetConversation = () => {
    setMessages([]);
    setPending(null);
  };

  const sendMessage = async (content: string) => {
    const userMessage: ChatMessage = {
      id: randomId(),
      role: "user",
      content,
      timestamp: Date.now()
    };

    const updatedMessages = [...messages, userMessage];
    setMessages(updatedMessages);

    const systemPrompt = buildSystemPrompt(persona);

    setIsLoading(true);
    setPending({
      id: randomId(),
      role: "assistant",
      content: "",
      timestamp: Date.now(),
      status: "pending"
    });

    try {
      const response = await fetch("/api/chat", {
        method: "POST",
        headers: {
          "Content-Type": "application/json"
        },
        body: JSON.stringify({
          messages: [
            { role: "system", content: systemPrompt },
            ...updatedMessages.map(({ role, content }) => ({ role, content }))
          ],
          config: {
            temperature: persona.temperature,
            model: "gpt-4o-mini",
            maxTokens: 800
          }
        })
      });

      if (!response.ok) {
        throw new Error(await response.text());
      }

      const data = await response.json();
      const assistantMessage: ChatMessage = {
        id: randomId(),
        role: "assistant",
        content: data.message ?? "",
        timestamp: Date.now()
      };

      setMessages((prev) => [...prev, assistantMessage]);
      setPending(null);
    } catch (error) {
      setPending((prev) =>
        prev
          ? {
              ...prev,
              content:
                "Impossible de contacter le modèle pour le moment. Vérifiez la clé API côté serveur.",
              status: "error"
            }
          : prev
      );
    } finally {
      setIsLoading(false);
    }
  };

  return (
    <div className="mx-auto flex w-full max-w-6xl flex-col gap-6 px-6 py-10 lg:flex-row lg:py-16">
      <AgentConfigPanel
        persona={persona}
        onChange={(partial) => setPersona({ ...persona, ...partial })}
        onResetConversation={resetConversation}
      />
      <ChatPanel
        persona={persona}
        messages={messages}
        isLoading={isLoading}
        pendingMessage={pending}
        onSendMessage={sendMessage}
        onResetConversation={resetConversation}
      />
    </div>
  );
}
