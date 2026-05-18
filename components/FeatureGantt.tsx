"use client";

import { motion } from "framer-motion";
import { fadeUp, fadeUpItem, stagger, VIEWPORT } from "@/lib/motion";
import { FEATURES, WEEK_ACCENTS } from "@/lib/data";

/**
 * PDF · PAGES 3–4 — 6-week feature Gantt
 * Verbatim list of 17 features across both flows, with the same week-by-week
 * occupancy as the source diagram. Front desk in amber, Mobile in teal.
 * Milestone weeks color-coded in headers per the PDF.
 */
const WEEK_HEADER_TONE: Record<string, string> = {
  neutral: "bg-navy-deep text-beige-warm",
  "milestone-design": "bg-[#5B4FCF] text-white",
  "milestone-build": "bg-[#7C3AED] text-white",
  "milestone-alpha": "bg-[#10B981] text-white",
  "milestone-launch": "bg-[#E11D48] text-white",
};

const FLOW_CHIP: Record<string, string> = {
  "Front desk": "bg-[#FDEBD3] text-[#B5651D] border border-[#E6B97A]/30",
  "Mobile (Mamlka)": "bg-[#D7F1E9] text-[#0F7C5E] border border-[#6BC4A6]/30",
};

const BAR_TONE: Record<string, string> = {
  "Front desk": "bg-[#F8C97D]",
  "Mobile (Mamlka)": "bg-[#6BC4A6]",
};

const WEEKS = [1, 2, 3, 4, 5, 6];

export function FeatureGantt() {
  const frontDesk = FEATURES.filter((f) => f.flow === "Front desk");
  const mobile = FEATURES.filter((f) => f.flow === "Mobile (Mamlka)");

  return (
    <section id="gantt" className="section-rhythm relative">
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
              03
            </span>
            <div className="flex-1 hairline-sand opacity-50" aria-hidden />
            <span className="font-en text-[10px] tracking-widest uppercase text-text-light">
              Pages Three & Four
            </span>
          </motion.div>

          <motion.h2 variants={fadeUp} className="font-en section-title">
            6-week feature Gantt
          </motion.h2>
          <motion.p
            variants={fadeUpItem}
            className="font-en mt-4 text-[14.5px] text-text-light max-w-3xl"
          >
            All features across both flows. Front desk in amber, Mobile in teal.
            Milestone weeks color-coded in headers.
          </motion.p>

          <motion.div
            variants={fadeUp}
            className="mt-14 border border-[color:var(--border)] overflow-x-auto"
          >
            {/* Header */}
            <div className="grid grid-cols-[minmax(260px,2.4fr)_minmax(150px,1fr)_repeat(6,minmax(90px,1fr))] min-w-[920px]">
              <div className="bg-navy-deep text-beige-warm py-4 px-5 font-en text-[10.5px] tracking-widest uppercase">
                Feature
              </div>
              <div className="bg-navy-deep text-beige-warm py-4 px-5 font-en text-[10.5px] tracking-widest uppercase">
                Flow
              </div>
              {WEEKS.map((w) => (
                <div
                  key={w}
                  className={`py-4 px-3 text-center font-en text-[10.5px] tracking-widest uppercase ${
                    WEEK_HEADER_TONE[WEEK_ACCENTS[w]]
                  }`}
                >
                  Week {w}
                </div>
              ))}
            </div>

            {/* FRONT DESK group label */}
            <GroupLabel
              tone="bg-[#FDEBD3]/60 text-[#B5651D]"
              label="▸ FRONT DESK FLOW · 8 features"
            />

            {frontDesk.map((f, i) => (
              <GanttRow key={`fd-${i}`} feature={f} />
            ))}

            {/* MOBILE group label */}
            <GroupLabel
              tone="bg-[#D7F1E9]/60 text-[#0F7C5E]"
              label="▸ MOBILE FLOW · 9 features"
            />

            {mobile.map((f, i) => (
              <GanttRow key={`mb-${i}`} feature={f} />
            ))}
          </motion.div>
        </motion.div>
      </div>
    </section>
  );

  function GroupLabel({ tone, label }: { tone: string; label: string }) {
    return (
      <div
        className={`grid grid-cols-[minmax(260px,2.4fr)_minmax(150px,1fr)_repeat(6,minmax(90px,1fr))] min-w-[920px] border-t border-[color:var(--border)]`}
      >
        <div
          className={`col-span-8 py-3 px-5 font-en text-[12px] font-semibold tracking-wide ${tone}`}
        >
          {label}
        </div>
      </div>
    );
  }

  function GanttRow({ feature }: { feature: (typeof FEATURES)[number] }) {
    return (
      <motion.div
        variants={fadeUpItem}
        className="grid grid-cols-[minmax(260px,2.4fr)_minmax(150px,1fr)_repeat(6,minmax(90px,1fr))] min-w-[920px] border-t border-[color:var(--border)] hover:bg-white transition-colors duration-500 ease-luxury-out bg-white-soft"
      >
        <div className="py-5 px-5">
          <div className="font-en font-semibold text-[14.5px] text-navy-deep">
            {feature.name}
          </div>
          <div className="font-en text-[12px] text-text-light mt-1">
            {feature.description}
          </div>
        </div>
        <div className="py-5 px-5 flex items-center">
          <span
            className={`font-en text-[11px] font-semibold tracking-wide px-3 py-1.5 ${
              FLOW_CHIP[feature.flow]
            }`}
          >
            {feature.flow}
          </span>
        </div>
        {WEEKS.map((w) => {
          const active =
            w >= feature.startsWeek &&
            w < feature.startsWeek + feature.durationWeeks;
          return (
            <div
              key={w}
              className="relative py-5 px-2 flex items-center justify-center border-l border-[color:var(--border-soft)]"
            >
              {active && (
                <motion.div
                  initial={{ scaleX: 0, opacity: 0 }}
                  whileInView={{ scaleX: 1, opacity: 1 }}
                  viewport={{ once: true, amount: 0.5 }}
                  transition={{ duration: 1.0, ease: [0.22, 1, 0.36, 1] }}
                  style={{ transformOrigin: "left" }}
                  className={`h-3 w-full ${BAR_TONE[feature.flow]}`}
                />
              )}
            </div>
          );
        })}
      </motion.div>
    );
  }
}
