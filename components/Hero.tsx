"use client";

import { motion, useScroll, useTransform } from "framer-motion";
import { useRef } from "react";
import { fadeUp, fadeUpItem, stagger, LUXURY_EASE } from "@/lib/motion";
import { COVER, HEADLINE_STATS } from "@/lib/data";

/**
 * PDF · PAGE 1 — Cover
 * Verbatim source content. Cinematic luxury presentation.
 */
export function Hero() {
  const ref = useRef<HTMLElement>(null);
  const { scrollYProgress } = useScroll({
    target: ref,
    offset: ["start start", "end start"],
  });
  const y = useTransform(scrollYProgress, [0, 1], [0, 120]);
  const opacity = useTransform(scrollYProgress, [0, 0.6], [1, 0]);

  return (
    <section
      ref={ref}
      id="hero"
      className="relative min-h-[100svh] flex items-end overflow-hidden pt-32 pb-24"
    >
      <div
        className="absolute inset-0 -z-10"
        aria-hidden
        style={{
          background:
            "radial-gradient(70% 50% at 16% 22%, rgba(196,168,117,0.10), transparent 60%), radial-gradient(60% 45% at 88% 78%, rgba(31,70,109,0.10), transparent 65%)",
        }}
      />

      <motion.div style={{ y, opacity }} className="editorial-wrap w-full">
        <motion.div
          variants={stagger(0.2, 0.18)}
          initial="hidden"
          animate="show"
        >
          <motion.span
            variants={fadeUpItem}
            className="doc-label inline-block font-en"
          >
            {COVER.eyebrow}
          </motion.span>

          <motion.h1
            variants={fadeUp}
            className="font-en page-title mt-10 max-w-[15ch]"
          >
            {COVER.title}
          </motion.h1>

          <motion.div
            variants={fadeUpItem}
            aria-hidden
            className="mt-8 w-24 h-px bg-gradient-to-r from-navy-light via-champagne to-transparent"
          />

          <motion.p
            variants={fadeUp}
            className="font-en mt-10 text-[22px] md:text-[26px] font-medium text-navy-deep"
          >
            {COVER.subtitle}
          </motion.p>

          <motion.p
            variants={fadeUpItem}
            className="font-en mt-3 text-[14px] tracking-wide text-text-light"
          >
            {COVER.tagline}
          </motion.p>

          <motion.div
            variants={fadeUpItem}
            className="mt-24 grid grid-cols-2 md:grid-cols-4 gap-6 md:gap-10 border-t border-[color:var(--border)] pt-12"
          >
            {HEADLINE_STATS.map((stat, i) => (
              <motion.div
                key={stat.label}
                initial={{ opacity: 0, y: 16 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{
                  delay: 1.0 + i * 0.18,
                  duration: 1.2,
                  ease: LUXURY_EASE,
                }}
              >
                <div className="font-en text-[56px] md:text-[88px] font-bold text-navy-deep leading-none">
                  {stat.value}
                </div>
                <div className="font-en text-[10px] tracking-widest uppercase text-text-light mt-3">
                  {stat.label}
                </div>
              </motion.div>
            ))}
          </motion.div>
        </motion.div>
      </motion.div>

      <motion.div
        initial={{ opacity: 0 }}
        animate={{ opacity: 1 }}
        transition={{ delay: 2.4, duration: 1.4, ease: LUXURY_EASE }}
        className="absolute bottom-10 left-1/2 -translate-x-1/2 flex flex-col items-center gap-3"
        aria-hidden
      >
        <span className="font-en text-[9px] tracking-widest text-navy-light">
          SCROLL
        </span>
        <div className="w-px h-12 bg-gradient-to-b from-navy-light to-transparent" />
      </motion.div>
    </section>
  );
}
