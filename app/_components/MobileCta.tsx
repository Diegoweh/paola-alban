"use client";

import { useEffect, useState } from "react";

// Barra CTA fija en móvil; aparece al pasar el hero y se oculta al llegar a los planes.
export default function MobileCta() {
  const [show, setShow] = useState(false);

  useEffect(() => {
    const hero = document.getElementById("inicio");
    const plans = document.getElementById("planes");
    if (!hero || !plans) return;
    let heroVisible = true;
    let plansVisible = false;
    const io = new IntersectionObserver((entries) => {
      for (const e of entries) {
        if (e.target === hero) heroVisible = e.isIntersecting;
        if (e.target === plans) plansVisible = e.isIntersecting;
      }
      setShow(!heroVisible && !plansVisible);
    });
    io.observe(hero);
    io.observe(plans);
    return () => io.disconnect();
  }, []);

  return (
    <div
      className={`fixed inset-x-0 bottom-0 z-50 border-t border-gold-400/30 bg-black/90 p-3 backdrop-blur-md transition-transform duration-300 md:hidden ${
        show ? "translate-y-0" : "translate-y-full"
      }`}
      aria-hidden={!show}
    >
      <a href="#planes" tabIndex={show ? 0 : -1} className="btn-gold w-full text-base">
        Reservar mi lugar
      </a>
    </div>
  );
}
