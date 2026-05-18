"use client";

import { motion } from "framer-motion";
import { fadeUp, fadeUpItem, stagger, VIEWPORT } from "@/lib/motion";
import { EXEC_SUMMARY } from "@/lib/data";

/**
 * PDF · PAGE 2 — Executive summary
 * Verbatim table. Six rows: Scope · Duration · Approach · Key features · Risk · Outcome.
 */
export function ExecutiveSummary() {
  return (
    <section id="summary" className="section-rhythm relative">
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
              02
            </span>
            <div className="flex-1 hairline-sand opacity-50" aria-hidden />
            <span className="font-en text-[10px] tracking-widest uppercase text-text-light">
              Page Two
            </span>
          </motion.div>

          <motion.h2 variants={fadeUp} className="font-en section-title">
            {EXEC_SUMMARY.title}
          </motion.h2>

          <motion.p
            variants={fadeUpItem}
            className="font-en mt-4 text-[14.5px] text-text-light max-w-2xl"
          >
            {EXEC_SUMMARY.caption}
          </motion.p>

          <motion.div
            variants={fadeUp}
            className="mt-16 border border-[color:var(--border)] overflow-hidden"
          >
            <div className="grid grid-cols-12 bg-navy-deep text-beige-warm py-4 px-6">
              <div className="col-span-3 font-en text-[10.5px] tracking-widest uppercase text-beige-sand">
                Topic
              </div>
              <div className="col-span-9 font-en text-[10.5px] tracking-widest uppercase text-beige-sand">
                Detail
              </div>
            </div>
            <motion.ul
              variants={stagger(0.05, 0.1)}
              className="divide-y divide-[color:var(--border)]"
            >
              {EXEC_SUMMARY.rows.map((row) => (
                <motion.li
                  key={row.topic}
                  variants={fadeUpItem}
                  className="grid grid-cols-12 py-6 px-6 bg-white-soft hover:bg-white transition-colors duration-700 ease-luxury-out"
                >
                  <div className="col-span-12 md:col-span-3 font-en font-semibold text-[15px] text-navy-deep mb-2 md:mb-0">
                    {row.topic}
                  </div>
                  <div className="col-span-12 md:col-span-9 font-en text-[14px] leading-[1.85] text-text-body">
                    {row.detail}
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
