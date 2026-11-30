"use client";

import { useSyncExternalStore } from "react";

function subscribe(cb: () => void) {
  const id = setInterval(cb, 1000);
  return () => clearInterval(id);
}

// Redondeado al segundo para que el snapshot sea estable entre renders.
const getNow = () => Math.floor(Date.now() / 1000) * 1000;
const getServerNow = () => null;

function parts(target: number, now: number) {
  const diff = Math.max(0, target - now);
  return [
    { v: Math.floor(diff / 86_400_000), l: "Días" },
    { v: Math.floor(diff / 3_600_000) % 24, l: "Horas" },
    { v: Math.floor(diff / 60_000) % 60, l: "Minutos" },
    { v: Math.floor(diff / 1000) % 60, l: "Segundos" },
  ];
}

const pad = (n: number) => String(n).padStart(2, "0");

export default function Countdown({
  target,
  variant = "large",
}: {
  target: string;
  variant?: "large" | "compact";
}) {
  const now = useSyncExternalStore(subscribe, getNow, getServerNow);
  const items = parts(new Date(target).getTime(), now ?? 0);

  if (variant === "compact") {
    return (
      <div className="flex items-center gap-1.5 font-display text-base tabular-nums text-gold-200 sm:text-lg" aria-label="Tiempo restante">
        {items.map((it, i) => (
          <span key={it.l} className="flex items-baseline gap-0.5">
            {now === null ? "--" : pad(it.v)}
            <span className="font-sans text-[10px] font-medium uppercase text-white/50">{it.l[0]}</span>
            {i < 3 && <span className="ml-1 text-white/25">:</span>}
          </span>
        ))}
      </div>
    );
  }

  return (
    <div className="grid grid-cols-4 gap-2 sm:gap-4" role="timer" aria-label="Tiempo restante para la Masterclass">
      {items.map((it) => (
        <div
          key={it.l}
          className="relative overflow-hidden rounded-xl border border-gold-400/30 bg-gradient-to-b from-white/[0.07] to-white/[0.01] px-2 py-4 text-center shadow-[0_0_40px_-12px_rgba(212,166,63,.45)] sm:px-6 sm:py-6"
        >
          <div className="pointer-events-none absolute inset-x-0 top-1/2 h-px bg-black/60" />
          <div className="font-display text-4xl leading-none tabular-nums text-gold sm:text-6xl">
            {now === null ? "--" : pad(it.v)}
          </div>
          <div className="mt-2 text-[9px] font-medium uppercase tracking-[0.12em] text-white/60 sm:text-xs sm:tracking-[0.25em]">
            {it.l}
          </div>
        </div>
      ))}
    </div>
  );
}
