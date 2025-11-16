'use client';

import { useState } from "react";
import clsx from "clsx";
import { PaperAirplaneIcon, SparklesIcon } from "@heroicons/react/24/solid";

interface Message {
  role: "user" | "assistant";
  content: string;
}

export function GuruChat() {
  const [messages, setMessages] = useState<Message[]>([
    {
      role: "assistant",
      content:
        "Namaste! I'm your Bhiwani Property Guru. Tell me your budget, segment, or favourite locality and I'll shortlist certified options instantly.",
    },
  ]);
  const [input, setInput] = useState("");
  const [loading, setLoading] = useState(false);

  const handleSubmit = async (event: React.FormEvent<HTMLFormElement>) => {
    event.preventDefault();
    if (!input.trim()) return;

    const userMessage: Message = {
      role: "user",
      content: input.trim(),
    };

    setMessages((prev) => [...prev, userMessage]);
    setInput("");
    setLoading(true);

    try {
      const response = await fetch("/api/guru", {
        method: "POST",
        headers: {
          "Content-Type": "application/json",
        },
        body: JSON.stringify({
          message: userMessage.content,
          history: [...messages, userMessage],
        }),
      });

      const data = await response.json();
      const assistantMessage: Message = {
        role: "assistant",
        content:
          data?.message ??
          "I'm calibrating my data feeds. Please nudge me again in a moment.",
      };

      setMessages((prev) => [...prev, assistantMessage]);
    } catch (error) {
      setMessages((prev) => [
        ...prev,
        {
          role: "assistant",
          content:
            error instanceof Error
              ? `Encountered a network snag: ${error.message}`
              : "Temporary outage on the guru desk. Try again shortly.",
        },
      ]);
    } finally {
      setLoading(false);
    }
  };

  return (
    <section className="rounded-[32px] border border-emerald-200 bg-gradient-to-br from-emerald-50 via-white to-sky-50 p-8 shadow-[0_45px_60px_-45px_rgba(16,185,129,0.55)] dark:border-emerald-900/60 dark:from-emerald-950/30 dark:via-zinc-900 dark:to-sky-950/30">
      <header className="flex flex-wrap items-center justify-between gap-4">
        <div>
          <p className="text-xs uppercase tracking-[0.35em] text-emerald-500">
            Conversational Analyst
          </p>
          <h2 className="mt-2 text-2xl font-semibold text-zinc-900 dark:text-zinc-100">
            Property Guru · Bhiwani Edition
          </h2>
          <p className="mt-2 max-w-xl text-sm text-zinc-600 dark:text-zinc-400">
            Purpose-built agent trained on Bhiwani RERA filings, local zoning,
            and weekly on-ground verifications. Ask for bespoke curation, risk
            scans, or infra-readiness grades.
          </p>
        </div>
        <div className="inline-flex items-center gap-2 rounded-full border border-emerald-200 bg-white px-4 py-2 text-xs font-semibold uppercase tracking-[0.3em] text-emerald-600 dark:border-emerald-900/60 dark:bg-zinc-900 dark:text-emerald-300">
          <SparklesIcon className="h-5 w-5" />
          Live beta · 2024 winter dataset
        </div>
      </header>

      <div className="mt-6 grid gap-6 lg:grid-cols-[minmax(0,1fr)_360px]">
        <div className="flex h-[460px] flex-col rounded-3xl border border-emerald-200/60 bg-white/90 p-6 shadow-inner dark:border-emerald-900/40 dark:bg-zinc-900/70">
          <div className="flex-1 space-y-4 overflow-y-auto pr-2">
            {messages.map((message, index) => (
              <div
                key={index}
                className={clsx("max-w-2xl rounded-2xl px-4 py-3 text-sm leading-relaxed shadow transition", {
                  "ml-auto bg-emerald-500 text-white shadow-emerald-500/40":
                    message.role === "user",
                  "bg-zinc-100/80 text-zinc-700 shadow-zinc-300/40 dark:bg-zinc-800/60 dark:text-zinc-200":
                    message.role === "assistant",
                })}
              >
                {message.content.split("\n").map((line, lineIndex) => (
                  <p key={lineIndex} className="whitespace-pre-wrap">
                    {line}
                  </p>
                ))}
              </div>
            ))}
            {loading && (
              <div className="flex items-center gap-3 text-xs font-semibold tracking-[0.3em] text-emerald-500">
                <span className="h-2 w-2 animate-ping rounded-full bg-emerald-500" />
                Calibrating recommendation lattice...
              </div>
            )}
          </div>
          <form onSubmit={handleSubmit} className="mt-4 flex items-center gap-3">
            <input
              value={input}
              onChange={(event) => setInput(event.target.value)}
              placeholder="e.g. Need organic farmland near Jui under 80L with irrigation"
              className="w-full rounded-2xl border border-emerald-200 bg-white px-4 py-3 text-sm focus:border-emerald-500 focus:outline-none focus:ring-2 focus:ring-emerald-200/50 dark:border-emerald-900/60 dark:bg-zinc-900 dark:text-zinc-100"
            />
            <button
              type="submit"
              disabled={loading}
              className="inline-flex h-12 w-12 items-center justify-center rounded-2xl bg-emerald-500 text-white shadow-lg shadow-emerald-500/40 transition hover:bg-emerald-600 disabled:opacity-60"
            >
              <PaperAirplaneIcon className="h-5 w-5 -translate-x-[1px]" />
            </button>
          </form>
        </div>

        <aside className="space-y-4 rounded-3xl border border-emerald-200 bg-white/80 p-6 text-sm text-zinc-600 shadow-inner dark:border-emerald-900/40 dark:bg-zinc-950/60 dark:text-zinc-300">
          <div>
            <p className="text-xs font-semibold uppercase tracking-[0.3em] text-zinc-400">
              Sample Prompts
            </p>
            <ul className="mt-3 space-y-2">
              <li className="rounded-2xl bg-zinc-100/80 p-3 transition hover:bg-zinc-200/80 dark:bg-zinc-800/60 dark:hover:bg-zinc-700/60">
                “Compare commercial yields between Sector 23 and Hansi Road high
                streets under 3 Cr.”
              </li>
              <li className="rounded-2xl bg-zinc-100/80 p-3 transition hover:bg-zinc-200/80 dark:bg-zinc-800/60 dark:hover:bg-zinc-700/60">
                “Shortlist managed farm parcels near Jui with solar irrigation
                and crop advisory.”
              </li>
              <li className="rounded-2xl bg-zinc-100/80 p-3 transition hover:bg-zinc-200/80 dark:bg-zinc-800/60 dark:hover:bg-zinc-700/60">
                “Which ready-to-move premium villas in Sector 23 support EV and
                rooftop solar?”
              </li>
            </ul>
          </div>
          <div className="rounded-2xl border border-emerald-200 bg-emerald-50/70 p-4 text-xs font-medium uppercase tracking-[0.3em] text-emerald-600 dark:border-emerald-900/40 dark:bg-emerald-950/30">
            Response synthesised using curated dataset · No external APIs.
          </div>
        </aside>
      </div>
    </section>
  );
}
