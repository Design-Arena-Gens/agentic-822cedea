import AgentStudio from "@/components/AgentStudio";

export default function Page() {
  return (
    <main className="min-h-screen pb-16">
      <section className="mx-auto max-w-5xl px-6 pt-12 text-center lg:px-8 lg:pt-16">
        <span className="inline-flex items-center gap-2 rounded-full border border-brand-200 bg-brand-50 px-4 py-2 text-xs font-semibold uppercase tracking-[0.2em] text-brand-600">
          Studio IA
        </span>
        <h1 className="mt-6 text-4xl font-black leading-tight text-slate-950 sm:text-5xl">
          Créez un agent conversationnel qui parle votre langage.
        </h1>
        <p className="mx-auto mt-4 max-w-3xl text-base text-slate-600 sm:text-lg">
          Paramétrez la voix, les garde-fous et la mémoire de votre assistant
          virtuel, puis testez-le en conditions réelles avant le déploiement.
        </p>
      </section>

      <AgentStudio />
    </main>
  );
}
