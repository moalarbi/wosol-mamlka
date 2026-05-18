"use client";

import { useEffect, useState } from "react";
import { Wordmark } from "@/components/ui/Wordmark";
import { cn } from "@/lib/utils";

export function Navigation() {
  const [scrolled, setScrolled] = useState(false);

  useEffect(() => {
    function onScroll() {
      setScrolled(window.scrollY > 24);
    }
    onScroll();
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  return (
    <header
      className={cn(
        "fixed top-0 inset-x-0 z-40 transition-all duration-700 ease-luxury-out",
        scrolled
          ? "py-3 bg-white-soft/82 backdrop-blur-xl border-b border-[color:var(--border-soft)]"
          : "py-7 bg-transparent",
      )}
      style={{
        WebkitBackdropFilter: scrolled ? "blur(20px) saturate(140%)" : undefined,
      }}
    >
      <div className="editorial-wrap flex items-center justify-between">
        <span className="font-en text-[10.5px] tracking-widest text-text-light uppercase">
          WOSOL · Mamlka · Fast-Track Plan
        </span>
        <Wordmark scale={scrolled ? "small" : "default"} />
        <a
          href="#milestones"
          className="font-en text-[10.5px] tracking-widest text-navy-light hover:text-navy-deep transition-colors hidden md:inline uppercase"
        >
          Milestones →
        </a>
      </div>
    </header>
  );
}
