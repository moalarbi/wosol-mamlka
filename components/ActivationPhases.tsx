"use client";

import { motion } from "framer-motion";
import { fadeUp, fadeUpItem, stagger, VIEWPORT } from "@/lib/motion";
import { WEEK_BREAKDOWN } from "@/lib/data";

/**
 * PDF · PAGE 5 — Week-by-week breakdown
 * Verbatim table. What each flow delivers each week — with milestones marked.
 */
export function WeekBreakdown() {
  return (
    <section id="breakdown" className="section-rhythm relative">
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
              04
            </span>
            <div className="flex-1 hairline-sand opacity-50" aria-hidden />
            <span className="font-en text-[10px] tracking-widest uppercase text-text-light">
              Page Five
            </span>
          </motion.div>

          <motion.h2 variants={fadeUp} className="font-en section-title">
            Week-by-week breakdown
          </motion.h2>
          <motion.p
            variants={fadeUpItem}
            className="font-en mt-4 text-[14.5px] text-text-light max-w-2xl"
          >
            What each flow delivers each week — with milestones marked.
          </motion.p>

          <motion.div
            variants={fadeUp}
            className="mt-14 border border-[color:var(--border)] overflow-hidden"
          >
            {/* Header */}
            <div className="grid grid-cols-12 bg-navy-deep text-beige-warm py-4">
              <div className="col-span-1 px-4 font-en text-[10.5px] tracking-widest uppercase text-beige-sand">
                Week
              </div>
              <div className="col-span-2 px-4 font-en text-[10.5px] tracking-widest uppercase text-beige-sand">
                Theme
              </div>
              <div className="col-span-2 px-4 font-en text-[10.5px] tracking-widest uppercase text-beige-sand">
                Milestone
              </div>
              <div className="col-span-3.5 px-4 font-en text-[10.5px] tracking-widest uppercase bg-[#D87A2A] py-1 -my-1 text-white">
                Front desk flow
              </div>
              <div className="col-span-3.5 px-4 font-en text-[10.5px] tracking-widest uppercase bg-[#0F9B8E] py-1 -my-1 text-white">
                Mobile flow
              </div>
            </div>

            <motion.ul
              variants={stagger(0.05, 0.1)}
              className="divide-y divide-[color:var(--border)]"
            >
              {WEEK_BREAKDOWN.map((row) => (
                <motion.li
                  key={row.week}
                  variants={fadeUpItem}
                  className="grid grid-cols-12 py-7 bg-white-soft hover:bg-white transition-colors duration-700 ease-luxury-out"
                >
                  <div className="col-span-1 px-4">
                    <div className="font-en font-semibold text-[14.5px] text-navy-deep">
                      Week {row.week}
                    </div>
                  </div>
                  <div className="col-span-2 px-4">
                    <div className="font-en text-[13.5px] text-text-body">
                      {row.theme}
                    </div>
                  </div>
                  <div className="col-span-2 px-4">
                    {row.milestone === "—" ? (
                      <span className="font-en text-[13px] text-text-light">
                        —
                      </span>
                    ) : (
                      <span className="font-en text-[12.5px] font-semibold text-champagne tracking-wide">
                        {row.milestone}
                      </span>
                    )}
                  </div>
                  <div className="col-span-3.5 px-4">
                    <ul className="space-y-1.5">
                      {row.frontDesk.map((item) => (
                        <li
                          key={item}
                          className="font-en text-[13px] text-text-body flex gap-2 items-start"
                        >
                          <span
                            aria-hidden
                            className="mt-2 w-1 h-1 rounded-full bg-[#D87A2A] flex-shrink-0"
                          />
                          <span>{item}</span>
                        </li>
                      ))}
                    </ul>
                  </div>
                  <div className="col-span-3.5 px-4">
                    <ul className="space-y-1.5">
                      {row.mobile.map((item) => (
                        <li
                          key={item}
                          className="font-en text-[13px] text-text-body flex gap-2 items-start"
                        >
                          <span
                            aria-hidden
                            className="mt-2 w-1 h-1 rounded-full bg-[#0F9B8E] flex-shrink-0"
                          />
                          <span>{item}</span>
                        </li>
                      ))}
                    </ul>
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
