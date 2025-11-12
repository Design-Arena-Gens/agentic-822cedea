"use client";

import { ChangeEvent } from "react";
import { AgentPersona } from "@/lib/types";
import { classNames } from "@/lib/style";

type AgentConfigPanelProps = {
  persona: AgentPersona;
  onChange: (partial: Partial<AgentPersona>) => void;
  onResetConversation: () => void;
};

const outputStyleLabels: Record<AgentPersona["outputStyle"], string> = {
  formel: "Formel",
  neutre: "Neutre",
  créatif: "Créatif"
};

export default function AgentConfigPanel({
  persona,
  onChange,
  onResetConversation
}: AgentConfigPanelProps) {
  const handleArrayChange = (event: ChangeEvent<HTMLTextAreaElement>) => {
    const lines = event.target.value
      .split("\n")
      .map((line) => line.trim())
      .filter(Boolean);
    onChange({ knowledgeBase: lines });
  };

  return (
    <aside className="flex w-full flex-col gap-6 rounded-3xl bg-white/80 p-6 shadow-soft-lg backdrop-blur lg:w-[380px]">
      <header>
        <p className="text-sm font-semibold uppercase tracking-[0.18em] text-brand-500">
          Atelier d&apos;orchestration
        </p>
        <h1 className="mt-2 text-2xl font-bold leading-tight text-slate-950">
          Personnalisez votre agent IA
        </h1>
        <p className="mt-3 text-sm leading-relaxed text-slate-600">
          Ajustez la personnalité, les garde-fous et les connaissances pour
          générer un agent sur-mesure capable d&apos;accompagner vos utilisateurs
          au quotidien.
        </p>
      </header>

      <div className="flex flex-col gap-5">
        <label className="flex flex-col gap-2">
          <span className="text-sm font-medium text-slate-700">Nom</span>
          <input
            className="rounded-2xl border border-slate-200 bg-slate-50 px-4 py-3 text-sm font-semibold text-slate-900 focus:border-brand-400 focus:bg-white focus:outline-none focus:ring-2 focus:ring-brand-200"
            value={persona.name}
            onChange={(event) => onChange({ name: event.target.value })}
            placeholder="Nom de l'agent"
          />
        </label>

        <label className="flex flex-col gap-2">
          <span className="text-sm font-medium text-slate-700">Baseline</span>
          <input
            className="rounded-2xl border border-slate-200 bg-white px-4 py-3 text-sm text-slate-900 focus:border-brand-400 focus:outline-none focus:ring-2 focus:ring-brand-200"
            value={persona.tagline}
            onChange={(event) => onChange({ tagline: event.target.value })}
            placeholder="Ex: Conseillère produit augmentée"
          />
        </label>

        <label className="flex flex-col gap-2">
          <span className="text-sm font-medium text-slate-700">
            Traits de personnalité
          </span>
          <textarea
            className="min-h-[90px] rounded-2xl border border-slate-200 bg-white px-4 py-3 text-sm text-slate-900 focus:border-brand-400 focus:outline-none focus:ring-2 focus:ring-brand-200"
            value={persona.personality}
            onChange={(event) =>
              onChange({ personality: event.target.value.slice(0, 400) })
            }
            placeholder="Décrivez l'attitude, l'énergie et la manière d'entrer en relation."
            maxLength={400}
          />
        </label>

        <label className="flex flex-col gap-2">
          <span className="text-sm font-medium text-slate-700">
            Domaines d&apos;expertise
          </span>
          <textarea
            className="min-h-[90px] rounded-2xl border border-slate-200 bg-white px-4 py-3 text-sm text-slate-900 focus:border-brand-400 focus:outline-none focus:ring-2 focus:ring-brand-200"
            value={persona.expertise}
            onChange={(event) =>
              onChange({ expertise: event.target.value.slice(0, 400) })
            }
            placeholder="Ex: Onboarding client, stratégie CRM, storytelling produit..."
            maxLength={400}
          />
        </label>

        <div className="flex flex-col gap-2">
          <span className="text-sm font-medium text-slate-700">
            Base de connaissances
          </span>
          <textarea
            className="min-h-[110px] rounded-2xl border border-dashed border-brand-200 bg-brand-50/60 px-4 py-3 text-sm text-slate-900 focus:border-brand-400 focus:outline-none focus:ring-2 focus:ring-brand-200"
            value={persona.knowledgeBase.join("\n")}
            onChange={handleArrayChange}
            placeholder={"Listez une info par ligne.\nEx:\n- Process interne ..."}
          />
          <p className="text-xs text-slate-500">
            Ces éléments sont injectés tels quels dans la consigne système.
          </p>
        </div>

        <div className="flex items-center justify-between gap-3 rounded-2xl bg-slate-50 px-4 py-3">
          <div>
            <p className="text-sm font-medium text-slate-700">
              Température de créativité
            </p>
            <p className="text-xs text-slate-500">
              Plus la valeur est élevée, plus les réponses seront originales.
            </p>
          </div>
          <input
            type="number"
            min={0}
            max={1}
            step={0.1}
            value={persona.temperature}
            onChange={(event) =>
              onChange({ temperature: Number(event.target.value) })
            }
            className="w-20 rounded-xl border border-slate-200 bg-white px-3 py-2 text-right text-sm font-semibold text-slate-900 focus:border-brand-400 focus:outline-none focus:ring-2 focus:ring-brand-200"
          />
        </div>

        <div>
          <p className="text-sm font-medium text-slate-700">
            Style de rédaction
          </p>
          <div className="mt-2 grid grid-cols-3 gap-2">
            {Object.entries(outputStyleLabels).map(([value, label]) => (
              <button
                key={value}
                type="button"
                onClick={() =>
                  onChange({ outputStyle: value as AgentPersona["outputStyle"] })
                }
                className={classNames(
                  "rounded-2xl border px-3 py-2 text-sm font-semibold transition",
                  persona.outputStyle === value
                    ? "border-brand-400 bg-brand-100 text-brand-700 shadow-sm"
                    : "border-slate-200 bg-white text-slate-600 hover:border-brand-200 hover:text-brand-600"
                )}
              >
                {label}
              </button>
            ))}
          </div>
        </div>

        <label className="flex flex-col gap-2">
          <span className="text-sm font-medium text-slate-700">
            Garde-fous
          </span>
          <textarea
            className="min-h-[90px] rounded-2xl border border-slate-200 bg-white px-4 py-3 text-sm text-slate-900 focus:border-brand-400 focus:outline-none focus:ring-2 focus:ring-brand-200"
            value={persona.guardrails}
            onChange={(event) =>
              onChange({ guardrails: event.target.value.slice(0, 400) })
            }
            placeholder="Ex: Vérifier la source avant de répondre, demander validation humaine..."
            maxLength={400}
          />
        </label>
      </div>

      <div className="mt-2 flex flex-col gap-2 rounded-2xl bg-slate-900 px-4 py-4 text-slate-100">
        <p className="text-sm font-semibold">Astuces</p>
        <ul className="space-y-2 text-xs leading-relaxed text-slate-300">
          <li>
            Combinez personnalité et expertise pour créer un personnage
            authentique.
          </li>
          <li>
            Ajoutez des instructions précises pour cadrer le ton, la longueur ou
            la structure des réponses.
          </li>
          <li>
            Ajustez la température pour équilibrer fiabilité et créativité.
          </li>
        </ul>
      </div>

      <button
        type="button"
        onClick={onResetConversation}
        className="rounded-2xl border border-slate-300 bg-white px-4 py-3 text-sm font-semibold text-slate-700 transition hover:border-brand-300 hover:text-brand-600"
      >
        Réinitialiser la conversation
      </button>
    </aside>
  );
}
