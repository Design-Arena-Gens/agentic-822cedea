"use client";

import { FormEvent, useMemo, useRef, useState } from "react";
import { AgentPersona, ChatMessage } from "@/lib/types";
import { SparklesIcon } from "./icons/SparklesIcon";
import { PaperPlaneIcon } from "./icons/PaperPlaneIcon";
import { ShieldIcon } from "./icons/ShieldIcon";

type PendingMessage =
  | (ChatMessage & { status: "pending" | "error" })
  | null;

type ChatPanelProps = {
  persona: AgentPersona;
  messages: ChatMessage[];
  pendingMessage: PendingMessage;
  isLoading: boolean;
  onSendMessage: (message: string) => Promise<void>;
  onResetConversation: () => void;
};

const starterPrompts = [
  "Peux-tu me proposer un plan d'onboarding pour un nouveau client SaaS ?",
  "Rédige un message de suivi après un atelier produit, ton empathique et constructif.",
  "Liste les 3 risques majeurs liés au lancement de notre nouvelle fonctionnalité."
];

export default function ChatPanel({
  persona,
  messages,
  pendingMessage,
  isLoading,
  onSendMessage,
  onResetConversation
}: ChatPanelProps) {
  const [input, setInput] = useState("");
  const scrollRef = useRef<HTMLDivElement>(null);

  const conversation = useMemo(
    () =>
      pendingMessage
        ? [...messages, { ...pendingMessage, id: "pending" }]
        : messages,
    [messages, pendingMessage]
  );

  const handleSubmit = async (event: FormEvent<HTMLFormElement>) => {
    event.preventDefault();
    if (!input.trim()) return;
    const userText = input.trim();
    setInput("");
    await onSendMessage(userText);
    scrollRef.current?.scrollTo({ top: scrollRef.current.scrollHeight });
  };

  return (
    <section className="relative flex w-full flex-1 flex-col gap-6 rounded-3xl bg-white/90 p-6 shadow-soft-lg backdrop-blur">
      <div className="flex flex-col gap-3 border-b border-slate-100 pb-5">
        <div className="flex items-center gap-3">
          <div className="flex h-12 w-12 items-center justify-center rounded-2xl bg-brand-100 text-brand-600">
            <SparklesIcon className="h-6 w-6" />
          </div>
          <div>
            <h2 className="text-lg font-semibold text-slate-950">
              {persona.name}
            </h2>
            <p className="text-sm text-slate-500">{persona.tagline}</p>
          </div>
        </div>
        <div className="flex flex-wrap gap-2 text-xs text-slate-500">
          <span className="rounded-full bg-slate-100 px-3 py-1">
            Température {persona.temperature.toFixed(1)}
          </span>
          <span className="rounded-full bg-slate-100 px-3 py-1">
            Style {persona.outputStyle}
          </span>
          <span className="flex items-center gap-2 rounded-full bg-slate-100 px-3 py-1">
            <ShieldIcon className="h-3.5 w-3.5 text-brand-500" />
            Garde-fous actifs
          </span>
        </div>
      </div>

      <div
        ref={scrollRef}
        className="flex-1 space-y-4 overflow-y-auto px-1 pr-3"
      >
        {conversation.length === 0 ? (
          <div className="rounded-3xl border border-dashed border-brand-200 bg-brand-50/60 p-6 text-sm text-slate-600">
            <p className="font-semibold text-brand-700">
              Démarrez une session en choisissant un prompt :
            </p>
            <ul className="mt-4 space-y-3">
              {starterPrompts.map((prompt) => (
                <li key={prompt}>
                  <button
                    type="button"
                    onClick={() => {
                      setInput("");
                      void onSendMessage(prompt);
                    }}
                    className="w-full rounded-2xl border border-transparent bg-white px-4 py-3 text-left text-slate-700 shadow-sm transition hover:border-brand-200 hover:text-brand-600"
                  >
                    {prompt}
                  </button>
                </li>
              ))}
            </ul>
          </div>
        ) : (
          conversation.map((message) => (
            <article
              key={message.id}
              className={`flex ${
                message.role === "assistant" ? "justify-start" : "justify-end"
              }`}
            >
              <div
                className={`max-w-xl rounded-3xl px-5 py-3 text-sm leading-relaxed shadow-sm ${
                  message.role === "assistant"
                    ? "rounded-tl-md bg-slate-50 text-slate-800"
                    : "rounded-tr-md bg-brand-500 text-white"
                } ${
                  "status" in message && message.status === "error"
                    ? "bg-red-50 text-red-600"
                    : ""
                }`}
              >
                <p className="whitespace-pre-line">{message.content}</p>
                {"status" in message && message.status === "pending" && (
                  <span className="mt-2 inline-block text-xs text-slate-400">
                    Génération en cours...
                  </span>
                )}
              </div>
            </article>
          ))
        )}
      </div>

      <form
        onSubmit={handleSubmit}
        className="rounded-3xl border border-slate-200 bg-white px-5 py-4 shadow-sm"
      >
        <textarea
          rows={3}
          className="w-full resize-none rounded-2xl border border-slate-200 bg-slate-50 px-4 py-3 text-sm text-slate-900 focus:border-brand-400 focus:bg-white focus:outline-none focus:ring-2 focus:ring-brand-200"
          value={input}
          onChange={(event) => setInput(event.target.value)}
          placeholder="Posez votre question ou décrivez une tâche..."
          disabled={isLoading}
        />
        <div className="mt-3 flex items-center justify-between">
          <button
            type="button"
            onClick={onResetConversation}
            className="rounded-xl px-3 py-2 text-xs font-semibold text-slate-400 transition hover:text-slate-600"
          >
            Effacer l&apos;historique
          </button>
          <button
            type="submit"
            disabled={isLoading}
            className="flex items-center gap-2 rounded-xl bg-brand-500 px-4 py-2 text-sm font-semibold text-white shadow transition hover:bg-brand-600 disabled:cursor-not-allowed disabled:bg-slate-300"
          >
            <PaperPlaneIcon className="h-4 w-4" />
            Envoyer
          </button>
        </div>
      </form>
    </section>
  );
}
