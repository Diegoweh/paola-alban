"use client";

import Image from "next/image";
import { useRef } from "react";

export type Testimonial = { name: string; quote: string; img: string; videoUrl?: string };

export default function Testimonials({ items }: { items: Testimonial[] }) {
  const track = useRef<HTMLDivElement>(null);
  const scroll = (dir: 1 | -1) => {
    const el = track.current;
    if (!el) return;
    const card = el.querySelector<HTMLElement>("[data-card]");
    el.scrollBy({ left: dir * ((card?.offsetWidth ?? 320) + 24), behavior: "smooth" });
  };

  return (
    <div className="relative">
      <div
        ref={track}
        className="no-scrollbar -mx-5 flex snap-x snap-mandatory gap-6 overflow-x-auto px-5 pb-4 sm:mx-0 sm:px-0"
      >
        {items.map((t) => (
          <figure
            key={t.name}
            data-card
            className="group relative flex w-[82%] shrink-0 snap-center flex-col rounded-2xl border border-white/10 bg-gradient-to-b from-white/[0.06] to-transparent p-7 transition-colors hover:border-gold-400/50 sm:w-[calc(50%-12px)] lg:w-[calc(33.333%-16px)]"
          >
            <div className="flex items-center gap-4">
              <div className="relative size-16 shrink-0 overflow-hidden rounded-full ring-2 ring-gold-400/70 ring-offset-2 ring-offset-black">
                <Image src={t.img} alt={`Foto de ${t.name}`} fill sizes="64px" className="scale-110 object-cover" />
              </div>
              <div>
                <figcaption className="font-display text-xl uppercase tracking-wide text-white">{t.name}</figcaption>
                <div className="text-gold-300" aria-label="5 de 5 estrellas">★★★★★</div>
              </div>
            </div>
            <blockquote className="mt-5 flex-1 font-serif text-xl italic leading-snug text-white/85">
              “{t.quote}”
            </blockquote>
            <a
              href={t.videoUrl ?? "#testimonios"}
              target={t.videoUrl ? "_blank" : undefined}
              rel="noopener"
              className="mt-6 inline-flex items-center gap-2 text-xs font-semibold uppercase tracking-[0.25em] text-gold-300 transition-colors hover:text-gold-100"
            >
              <span className="grid size-7 place-items-center rounded-full bg-gold-400 text-black">
                <svg viewBox="0 0 24 24" className="ml-0.5 size-3" fill="currentColor" aria-hidden><path d="M8 5v14l11-7z" /></svg>
              </span>
              Ver testimonio
            </a>
          </figure>
        ))}
      </div>
      <div className="mt-8 flex justify-center gap-3">
        {([-1, 1] as const).map((d) => (
          <button
            key={d}
            type="button"
            onClick={() => scroll(d)}
            aria-label={d < 0 ? "Testimonio anterior" : "Siguiente testimonio"}
            className="grid size-12 place-items-center rounded-full border border-gold-400/40 text-gold-300 transition hover:bg-gold-400 hover:text-black"
          >
            <svg viewBox="0 0 24 24" className="size-5" fill="none" stroke="currentColor" strokeWidth="2" aria-hidden>
              <path d={d < 0 ? "M15 18l-6-6 6-6" : "M9 6l6 6-6 6"} />
            </svg>
          </button>
        ))}
      </div>
    </div>
  );
}
