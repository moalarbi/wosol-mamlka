"use client";

import { motion, useScroll, useTransform } from "framer-motion";
import { useRef } from "react";
import { fadeUp, fadeUpItem, stagger, VIEWPORT } from "@/lib/motion";
import { MILESTONES } from "@/lib/data";

/**
 * PDF · PAGE 8 — Key milestones
 * Verbatim five delivery gates across the 6-week plan.
 */
const MILESTONE_TONE = [
  "bg-navy-deep",
  "bg-navy-deep",
  "bg-navy-deep",
  "bg-navy-deep",
  "bg-navy-deep",
];

export function KeyMilestones() {
  const ref = useRef<HTMLDivElement>(null);
  const { scrollYProgress } = useScroll({
    target: ref,
    offset: ["start 80%", "end 30%"],
  });
  const lineHeight = useTransform(scrollYProgress, [0, 1], ["0%", "100%"]);

  return (
    <section id="milestones" className="section-rhythm relative">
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
              07
            </span>
            <div className="flex-1 hairline-sand opacity-50" aria-hidden />
            <span className="font-en text-[10px] tracking-widest uppercase text-text-light">
              Page Eight
            </span>
          </motion.div>

          <motion.h2 variants={fadeUp} className="font-en section-title">
            Key milestones
          </motion.h2>
          <motion.p
            variants={fadeUpItem}
            className="font-en mt-4 text-[14.5px] text-text-light max-w-2xl"
          >
            Five delivery gates across the 6-week plan.
          </motion.p>

          <div ref={ref} className="mt-16 relative">
            <span
              aria-hidden
              className="absolute left-[34px] top-0 bottom-0 w-px bg-[color:var(--border)]"
            />
            <motion.span
              aria-hidden
              style={{ height: lineHeight }}
              className="absolute left-[34px] top-0 w-px bg-gradient-to-b from-champagne via-navy-light to-navy-deep"
            />

            <motion.ol
              variants={stagger(0.06, 0.16)}
              className="space-y-10"
            >
              {MILESTONES.map((m, i) => (
                <motion.li
                  key={m.id}
                  variants={fadeUpItem}
                  className="relative pl-24 grid grid-cols-12 gap-x-8 items-start border border-[color:var(--border)] bg-white-soft p-6 md:p-8 hover:bg-white transition-colors duration-700 ease-luxury-out"
                >
                  <span
                    aria-hidden
                    className={`absolute left-6 top-6 w-12 h-12 flex items-center justify-center ${MILESTONE_TONE[i]} text-white rounded-sm`}
                  >
                    <span className="font-en text-[18px] font-bold">{m.id}</span>
                  </span>

                  <div className="col-span-12 md:col-span-4">
                    <span className="font-en text-[10px] tracking-widest uppercase text-text-light">
                      Milestone {String(m.id).padStart(2, "0")}
                    </span>
                    <h3 className="font-en text-[22px] md:text-[26px] font-bold text-navy-deep mt-2">
                      {m.name}
                    </h3>
                  </div>

                  <div className="col-span-12 md:col-span-3 mt-4 md:mt-2">
                    <span className="font-en text-[10px] tracking-widest uppercase text-text-light block">
                      When
                    </span>
                    <span className="font-en text-[14.5px] font-medium text-navy-deep mt-2 block">
                      {m.when}
                    </span>
                  </div>

                  <div className="col-span-12 md:col-span-5 mt-6 md:mt-0">
                    <span className="font-en text-[10px] tracking-widest uppercase text-text-light block">
                      What&rsquo;s delivered
                    </span>
                    <ul className="mt-3 space-y-2">
                      {m.delivers.map((d) => (
                        <li
                          key={d}
                          className="font-en text-[13.5px] text-text-body flex gap-3 items-start"
                        >
                          <span
                            aria-hidden
                            className="mt-2 w-1 h-1 rounded-full bg-champagne flex-shrink-0"
                          />
                          <span>{d}</span>
                        </li>
                      ))}
                    </ul>
                  </div>
                </motion.li>
              ))}
            </motion.ol>
          </div>
        </motion.div>
      </div>
    </section>
  );
}
