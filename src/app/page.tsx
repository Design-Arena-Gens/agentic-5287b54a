import { PropertyExplorer } from "@/components/PropertyExplorer";
import { MarketInsights } from "@/components/MarketInsights";
import { GuruChat } from "@/components/GuruChat";

export default function Home() {
  return (
    <div className="min-h-screen bg-gradient-to-br from-emerald-100 via-white to-sky-100 text-zinc-900 antialiased dark:from-zinc-950 dark:via-zinc-950 dark:to-slate-950">
      <div className="absolute inset-0 -z-10 overflow-hidden">
        <div className="absolute left-[-10%] top-[-10%] h-[480px] w-[480px] rounded-full bg-emerald-200/50 blur-3xl dark:bg-emerald-500/10" />
        <div className="absolute right-[-12%] top-[20%] h-[560px] w-[560px] rounded-full bg-sky-200/40 blur-3xl dark:bg-sky-500/10" />
      </div>
      <main className="relative mx-auto flex max-w-[1200px] flex-col gap-16 px-6 py-12 md:px-10">
        <section className="grid gap-10 rounded-[40px] border border-zinc-200/70 bg-white/80 p-10 shadow-[0_65px_110px_-70px_rgba(16,185,129,0.65)] backdrop-blur dark:border-zinc-800 dark:bg-zinc-900/70 lg:grid-cols-[minmax(0,1.2fr)_minmax(0,1fr)]">
          <div className="space-y-6">
            <span className="inline-flex items-center gap-2 rounded-full border border-emerald-200 bg-emerald-50 px-4 py-1 text-xs font-semibold uppercase tracking-[0.3em] text-emerald-600 dark:border-emerald-900/40 dark:bg-emerald-950/50 dark:text-emerald-300">
              PropBhiwani Intelligence Desk
            </span>
            <h1 className="text-4xl font-semibold leading-tight text-zinc-900 dark:text-zinc-100 md:text-5xl">
              Every certified property in Bhiwani, decoded with{" "}
              <span className="bg-gradient-to-r from-emerald-500 to-sky-500 bg-clip-text text-transparent">
                AI-backed due diligence.
              </span>
            </h1>
            <p className="max-w-xl text-lg text-zinc-600 dark:text-zinc-400">
              PropBhiwani curates residential, commercial, and agricultural
              inventory across 127021 using geo intelligence, RERA archives, and
              weekly field audits. Navigate Bhiwani&apos;s growth corridors with
              confidence.
            </p>
            <div className="flex flex-wrap gap-4">
              <div className="rounded-2xl border border-emerald-200/80 bg-white/90 px-5 py-4 text-sm text-emerald-700 shadow-inner dark:border-emerald-900/50 dark:bg-zinc-900/80 dark:text-emerald-300">
                <p className="text-xs uppercase tracking-[0.3em] text-emerald-500">
                  Coverage
                </p>
                <p className="mt-2 text-base font-semibold">
                  Sector 13 · Sector 23 · Hansi · Loharu · Jui · Dhamana
                </p>
              </div>
              <div className="rounded-2xl border border-sky-200/80 bg-white/90 px-5 py-4 text-sm text-sky-700 shadow-inner dark:border-sky-900/50 dark:bg-zinc-900/80 dark:text-sky-300">
                <p className="text-xs uppercase tracking-[0.3em] text-sky-500">
                  Updated
                </p>
                <p className="mt-2 text-base font-semibold">
                  Week of 2 Dec 2024 · 12 live listings
                </p>
              </div>
            </div>
          </div>
          <div className="relative overflow-hidden rounded-[32px] border border-emerald-200/70 bg-gradient-to-br from-emerald-500 via-emerald-400 to-sky-400 p-8 text-emerald-50 dark:border-emerald-900/40 dark:from-emerald-600 dark:via-emerald-500 dark:to-sky-600">
            <div className="absolute -left-10 -top-12 h-48 w-48 rounded-full bg-white/15 blur-2xl" />
            <div className="absolute -bottom-16 -right-10 h-64 w-64 rounded-full bg-sky-200/30 blur-2xl" />
            <div className="relative flex flex-col gap-6">
              <h2 className="text-2xl font-semibold">
                PropBhiwani Stack Advantage
              </h2>
              <ul className="space-y-4 text-sm leading-relaxed">
                <li>
                  <strong>Geospatial precision:</strong> PostGIS-backed
                  micro-market boundaries with live infra overlays.
                </li>
                <li>
                  <strong>AI risk flags:</strong> Detect developer delays,
                  dispute history, and infra dependencies instantly.
                </li>
                <li>
                  <strong>Trusted network:</strong> Verified notaries, channel
                  partners, and escrow-ready advisors on call.
                </li>
              </ul>
              <div className="rounded-2xl border border-white/30 bg-white/20 px-4 py-3 text-xs font-semibold uppercase tracking-[0.3em] text-white shadow-lg shadow-emerald-900/20">
                Built for investors, families, and agri-preneurs.
              </div>
            </div>
          </div>
        </section>

        {/** Property Explorer */}
        <PropertyExplorer />

        {/** Market intelligence */}
        <MarketInsights />

        {/** Conversational AI agent */}
        <GuruChat />
      </main>
    </div>
  );
}
