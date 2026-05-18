"use client";

import { useEffect, useState } from "react";

export function BackToTop() {
  const [visible, setVisible] = useState(false);

  useEffect(() => {
    function onScroll() {
      setVisible(window.scrollY > 800);
    }
    onScroll();
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  return (
    <button
      type="button"
      aria-label="Back to top"
      onClick={() => window.scrollTo({ top: 0, behavior: "smooth" })}
      className={`fixed bottom-7 right-7 z-50 w-11 h-11 rounded-full bg-white-soft border border-[color:var(--border)] shadow-card flex items-center justify-center text-navy-deep transition-all duration-700 ease-luxury-out ${
        visible
          ? "opacity-100 translate-y-0 pointer-events-auto"
          : "opacity-0 translate-y-3 pointer-events-none"
      } hover:bg-navy-deep hover:text-beige-warm hover:-translate-y-1`}
    >
      <span className="font-en text-[16px]">↑</span>
    </button>
  );
}
