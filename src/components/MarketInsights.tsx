'use client';

import { useMemo } from "react";
import {
  MARKET_INSIGHTS,
  UPCOMING_PROJECTS,
  PROPERTIES,
} from "@/lib/data/properties";
import {
  categoryBreakdown,
  computeAveragePrice,
  computeMedianPrice,
  spotlightProperties,
  topLocalities,
} from "@/lib/utils/property-analytics";
import {
  Area,
  AreaChart,
  CartesianGrid,
  ResponsiveContainer,
  Tooltip,
  XAxis,
} from "recharts";
import { BanknotesIcon, BuildingOfficeIcon } from "@heroicons/react/24/outline";

const absorptionData = [
  { quarter: "Q1 23", absorption: 42 },
  { quarter: "Q2 23", absorption: 58 },
  { quarter: "Q3 23", absorption: 61 },
  { quarter: "Q4 23", absorption: 69 },
  { quarter: "Q1 24", absorption: 73 },
  { quarter: "Q2 24", absorption: 81 },
  { quarter: "Q3 24", absorption: 87 },
];

export function MarketInsights() {
  const breakdown = useMemo(() => categoryBreakdown(), []);
  const hotspots = useMemo(() => topLocalities(4), []);
  const spotlights = useMemo(() => spotlightProperties(), []);
  const averageTicket = useMemo(() => computeAveragePrice(), []);

  return (
    <section className="space-y-8 rounded-[32px] border border-zinc-200 bg-white/90 p-10 shadow-[0_55px_80px_-60px_rgba(37,99,235,0.35)] backdrop-blur-md dark:border-zinc-800 dark:bg-zinc-900/80">
      <header className="flex flex-wrap items-end justify-between gap-4">
        <div>
          <p className="text-xs uppercase tracking-[0.35em] text-sky-500">
            Bhiwani Market Radar
          </p>
          <h2 className="mt-2 text-3xl font-semibold text-zinc-900 dark:text-zinc-100">
            Live intelligence for 127021 and growth corridors
          </h2>
          <p className="mt-3 max-w-2xl text-sm text-zinc-500 dark:text-zinc-400">
            Synthesised from RERA filings, satellite infra updates, and on-ground
            channel partner validations updated weekly.
          </p>
        </div>
        <div className="rounded-2xl border border-sky-200 bg-sky-50 px-4 py-3 text-xs font-semibold uppercase tracking-[0.3em] text-sky-600 dark:border-sky-900/40 dark:bg-sky-950/40 dark:text-sky-300">
          Avg Ticket: ₹{averageTicket} Lakhs
        </div>
      </header>

      <div className="grid gap-6 lg:grid-cols-[2fr_1fr]">
        <div className="rounded-3xl border border-zinc-100 bg-gradient-to-br from-sky-50 via-white to-emerald-50 p-6 dark:border-zinc-800/60 dark:from-sky-950/20 dark:via-zinc-900 dark:to-emerald-950/30">
          <div className="flex items-center justify-between">
            <div>
              <p className="text-xs uppercase tracking-[0.35em] text-sky-500">
                Quarterly Absorption
              </p>
              <h3 className="mt-2 text-xl font-semibold text-zinc-900 dark:text-zinc-100">
                Demand momentum across micro-markets
              </h3>
            </div>
            <div className="rounded-full border border-sky-200 bg-white px-4 py-1 text-xs font-semibold text-sky-600 dark:border-sky-900/50 dark:bg-zinc-900 dark:text-sky-300">
              Verified via channel checks
            </div>
          </div>
          <div className="mt-6 h-60">
            <ResponsiveContainer width="100%" height="100%">
              <AreaChart data={absorptionData}>
                <defs>
                  <linearGradient id="colorAbsorption" x1="0" y1="0" x2="0" y2="1">
                    <stop offset="5%" stopColor="#38bdf8" stopOpacity={0.8} />
                    <stop offset="95%" stopColor="#22c55e" stopOpacity={0.1} />
                  </linearGradient>
                </defs>
                <CartesianGrid strokeDasharray="3 3" stroke="#bae6fd" />
                <XAxis dataKey="quarter" tick={{ fontSize: 12 }} />
                <Tooltip
                  contentStyle={{
                    background: "rgba(15,23,42,0.9)",
                    borderRadius: 14,
                    border: "none",
                    color: "white",
                  }}
                />
                <Area
                  type="monotone"
                  dataKey="absorption"
                  stroke="#0ea5e9"
                  strokeWidth={3}
                  fill="url(#colorAbsorption)"
                />
              </AreaChart>
            </ResponsiveContainer>
          </div>
        </div>
        <div className="space-y-4 rounded-3xl border border-emerald-200 bg-white/90 p-6 dark:border-emerald-900/50 dark:bg-zinc-900">
          {MARKET_INSIGHTS.map((insight) => (
            <div
              key={insight.title}
              className="rounded-2xl border border-emerald-100 bg-emerald-50/80 p-4 shadow-inner dark:border-emerald-900/40 dark:bg-emerald-950/30"
            >
              <p className="text-xs font-semibold uppercase tracking-[0.3em] text-emerald-600">
                {insight.title}
              </p>
              <div className="mt-2 flex items-baseline gap-3">
                <span className="text-2xl font-semibold text-zinc-900 dark:text-zinc-100">
                  {insight.value}
                </span>
                <span
                  className={insight.trend === "down" ? "text-red-500" : "text-emerald-500"}
                >
                  {insight.change}
                </span>
              </div>
              <p className="mt-2 text-sm text-zinc-600 dark:text-zinc-400">
                {insight.description}
              </p>
            </div>
          ))}
        </div>
      </div>

      <div className="grid gap-6 lg:grid-cols-2">
        <div className="rounded-3xl border border-zinc-100 bg-white/80 p-6 dark:border-zinc-800 dark:bg-zinc-900">
          <p className="text-xs uppercase tracking-[0.3em] text-zinc-400">
            Category Distribution
          </p>
          <div className="mt-4 space-y-4">
            {Object.entries(breakdown).map(([key, value]) => (
              <div
                key={key}
                className="flex items-center justify-between rounded-2xl bg-zinc-100/80 p-3 text-sm font-medium text-zinc-700 dark:bg-zinc-800/60 dark:text-zinc-200"
              >
                <span>{key}</span>
                <span>{value} active listings</span>
              </div>
            ))}
          </div>
          <div className="mt-6 rounded-2xl border border-sky-100 bg-sky-50/60 p-4 text-sm text-sky-600 dark:border-sky-900/60 dark:bg-sky-950/30 dark:text-sky-300">
            Median ticket sizes: Residential ₹{computeMedianPrice("Residential")}L ·
            Commercial ₹{computeMedianPrice("Commercial")}L · Agricultural ₹
            {computeMedianPrice("Agricultural")}L
          </div>
        </div>

        <div className="rounded-3xl border border-zinc-100 bg-white/80 p-6 dark:border-zinc-800 dark:bg-zinc-900">
          <p className="text-xs uppercase tracking-[0.3em] text-zinc-400">
            Spotlight Assets
          </p>
          <div className="mt-4 space-y-4">
            {spotlights.map((property) => (
              <div
                key={property.id}
                className="rounded-2xl border border-emerald-100 bg-emerald-50/70 p-4 transition hover:translate-x-1 hover:shadow-lg dark:border-emerald-900/50 dark:bg-emerald-950/30"
              >
                <p className="text-sm font-semibold text-zinc-900 dark:text-zinc-100">
                  {property.title}
                </p>
                <p className="mt-1 text-xs uppercase tracking-[0.3em] text-emerald-500">
                  {property.category} · {property.locality}
                </p>
                <p className="mt-3 text-sm text-zinc-600 dark:text-zinc-400">
                  {property.description}
                </p>
              </div>
            ))}
          </div>
        </div>
      </div>

      <div className="grid gap-6 lg:grid-cols-[1.5fr_1fr]">
        <div className="rounded-3xl border border-zinc-100 bg-white/80 p-6 dark:border-zinc-800 dark:bg-zinc-900">
          <p className="text-xs uppercase tracking-[0.3em] text-zinc-400">
            Locality Hotspot Matrix
          </p>
          <div className="mt-4 grid gap-4 md:grid-cols-2">
            {hotspots.map((spot) => (
              <div
                key={spot.name}
                className="rounded-2xl border border-sky-100 bg-sky-50/70 p-4 dark:border-sky-900/40 dark:bg-sky-950/20"
              >
                <p className="text-sm font-semibold text-zinc-900 dark:text-zinc-100">
                  {spot.name}
                </p>
                <p className="mt-1 text-xs uppercase tracking-[0.3em] text-sky-500">
                  {spot.listings} curated assets
                </p>
                <p className="mt-2 text-sm text-zinc-600 dark:text-zinc-400">
                  Avg ticket ₹{spot.avgPrice}L; dominated by{" "}
                  {PROPERTIES.filter((property) => property.locality === spot.name)[0]?.category ??
                    "mixed-use"}{" "}
                  inventory.
                </p>
              </div>
            ))}
          </div>
        </div>
        <div className="rounded-3xl border border-zinc-100 bg-gradient-to-br from-emerald-50 via-white to-sky-50 p-6 dark:border-zinc-800 dark:from-emerald-950/20 dark:via-zinc-900 dark:to-sky-950/30">
          <p className="text-xs uppercase tracking-[0.3em] text-zinc-400">
            Infra Pipeline
          </p>
          <div className="mt-4 space-y-4">
            {UPCOMING_PROJECTS.map((item) => (
              <div
                key={item.title}
                className="flex gap-3 rounded-2xl border border-emerald-100 bg-white/80 p-4 dark:border-emerald-900/60 dark:bg-zinc-950/60"
              >
                <div className="mt-1 flex h-10 w-10 items-center justify-center rounded-full bg-emerald-500 text-white">
                  {item.title.includes("Metro") ? (
                    <BuildingOfficeIcon className="h-6 w-6" />
                  ) : (
                    <BanknotesIcon className="h-6 w-6" />
                  )}
                </div>
                <div>
                  <p className="text-sm font-semibold text-zinc-900 dark:text-zinc-100">
                    {item.title}
                  </p>
                  <p className="text-xs uppercase tracking-[0.3em] text-emerald-500">
                    {item.timeline}
                  </p>
                  <p className="mt-2 text-sm text-zinc-600 dark:text-zinc-400">
                    {item.impact}
                  </p>
                </div>
              </div>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}
