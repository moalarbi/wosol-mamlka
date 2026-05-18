"use client";

import { motion } from "framer-motion";
import { fadeUp, fadeUpItem, stagger, VIEWPORT } from "@/lib/motion";
import { RISKS } from "@/lib/data";

/**
 * PDF · PAGE 9 — Risks & mitigations
 * Verbatim table. What could go wrong, and how we handle it.
 */
const LIKELIHOOD_TONE = {
  Low: { chip: "text-[#0F7C5E] bg-[#D7F1E9] border border-[#6BC4A6]/40" },
  Medium: { chip: "text-[#B5651D] bg-[#FDEBD3] border border-[#E6B97A]/50" },
  High: { chip: "text-red-700 bg-red-100 border border-red-300" },
} as const;

export function RisksMitigations() {
  return (
    <section id="risks" className="section-rhythm relative">
      <div className="editorial-wrap">
        <motion.div
          variants={stagger(0, 0.14)}
          initial="hidden"
          whileInView="show"
          viewport={VIEWPORT}
        >
          <motion.div
            variants={fadeUpItem}
            className="flex items-baseline gap-5 mb-10"
          >
            <span className="font-en text-[11px] tracking-widest text-champagne">
              08
            </span>
            <div className="flex-1 hairline-sand opacity-50" aria-hidden />
            <span className="font-en text-[10px] tracking-widest uppercase text-text-light">
              Page Nine
            </span>
          </motion.div>

          <motion.h2 variants={fadeUp} className="font-en section-title">
            Risks &amp; mitigations
          </motion.h2>
          <motion.p
            variants={fadeUpItem}
            className="font-en mt-4 text-[14.5px] text-text-light max-w-2xl"
          >
            What could go wrong, and how we handle it.
          </motion.p>

          <motion.div
            variants={fadeUp}
            className="mt-14 border border-[color:var(--border)] overflow-hidden"
          >
            <div className="grid grid-cols-12 bg-navy-deep text-beige-warm py-4 px-5">
              <div className="col-span-5 font-en text-[10.5px] tracking-widest uppercase text-beige-sand">
                Risk
              </div>
              <div className="col-span-2 font-en text-[10.5px] tracking-widest uppercase text-beige-sand">
                Likelihood
              </div>
              <div className="col-span-5 font-en text-[10.5px] tracking-widest uppercase text-beige-sand">
                Mitigation
              </div>
            </div>

            <motion.ul
              variants={stagger(0.04, 0.1)}
              className="divide-y divide-[color:var(--border)]"
            >
              {RISKS.map((r) => (
                <motion.li
                  key={r.risk}
                  variants={fadeUpItem}
                  className="grid grid-cols-12 py-6 px-5 bg-white-soft hover:bg-white transition-colors duration-500 ease-luxury-out items-start"
                >
                  <div className="col-span-12 md:col-span-5 font-en text-[14px] text-navy-deep mb-3 md:mb-0">
                    {r.risk}
                  </div>
                  <div className="col-span-12 md:col-span-2 mb-3 md:mb-0">
                    <span
                      className={`inline-block font-en text-[11px] font-semibold tracking-wide px-3 py-1 ${LIKELIHOOD_TONE[r.likelihood].chip}`}
                    >
                      {r.likelihood}
                    </span>
                  </div>
                  <div className="col-span-12 md:col-span-5 font-en text-[13.5px] leading-[1.85] text-text-body">
                    {r.mitigation}
                  </div>
                </motion.li>
              ))}
            </motion.ul>
          </motion.div>
        </motion.div>
      </div>
    </section>
  );
}
