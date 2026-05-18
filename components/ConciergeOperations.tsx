"use client";

import { motion } from "framer-motion";
import { fadeUp, fadeUpItem, stagger, VIEWPORT } from "@/lib/motion";
import { FEATURES } from "@/lib/data";

interface CatalogProps {
  id: string;
  num: string;
  pageRef: string;
  title: string;
  caption: string;
  flow: "Front desk" | "Mobile (Mamlka)";
  headerTone: string;
}

function CatalogTable({ id, num, pageRef, title, caption, flow, headerTone }: CatalogProps) {
  const rows = FEATURES.filter((f) => f.flow === flow);

  return (
    <section id={id} className="section-rhythm relative">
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
              {num}
            </span>
            <div className="flex-1 hairline-sand opacity-50" aria-hidden />
            <span className="font-en text-[10px] tracking-widest uppercase text-text-light">
              {pageRef}
            </span>
          </motion.div>

          <motion.h2 variants={fadeUp} className="font-en section-title">
            {title}
          </motion.h2>
          <motion.p
            variants={fadeUpItem}
            className="font-en mt-4 text-[14.5px] text-text-light max-w-2xl"
          >
            {caption}
          </motion.p>

          <motion.div
            variants={fadeUp}
            className="mt-14 border border-[color:var(--border)] overflow-hidden"
          >
            <div className={`grid grid-cols-12 ${headerTone} text-white py-4 px-5`}>
              <div className="col-span-3 font-en text-[10.5px] tracking-widest uppercase">
                Feature
              </div>
              <div className="col-span-6 font-en text-[10.5px] tracking-widest uppercase">
                What it does
              </div>
              <div className="col-span-1.5 font-en text-[10.5px] tracking-widest uppercase">
                Starts
              </div>
              <div className="col-span-1.5 font-en text-[10.5px] tracking-widest uppercase">
                Duration
              </div>
            </div>
            <motion.ul
              variants={stagger(0.04, 0.08)}
              className="divide-y divide-[color:var(--border)]"
            >
              {rows.map((row) => (
                <motion.li
                  key={row.name + row.startsWeek}
                  variants={fadeUpItem}
                  className="grid grid-cols-12 py-5 px-5 bg-white-soft hover:bg-white transition-colors duration-500 ease-luxury-out"
                >
                  <div className="col-span-12 md:col-span-3 font-en font-semibold text-[14.5px] text-navy-deep mb-1 md:mb-0">
                    {row.name}
                  </div>
                  <div className="col-span-12 md:col-span-6 font-en text-[13.5px] text-text-body leading-[1.7]">
                    {row.description}
                  </div>
                  <div className="col-span-6 md:col-span-1.5 font-en text-[13px] text-text-body mt-2 md:mt-0">
                    Week {row.startsWeek}
                  </div>
                  <div className="col-span-6 md:col-span-1.5 font-en text-[13px] text-text-body mt-2 md:mt-0">
                    {row.durationWeeks} {row.durationWeeks === 1 ? "week" : "weeks"}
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

export function FrontDeskCatalog() {
  return (
    <CatalogTable
      id="frontdesk"
      num="05"
      pageRef="Page Six"
      title="Front desk — feature catalog"
      caption="All front desk features with timing."
      flow="Front desk"
      headerTone="bg-[#D87A2A]"
    />
  );
}

export function MobileCatalog() {
  return (
    <CatalogTable
      id="mobile"
      num="06"
      pageRef="Page Seven"
      title="Mobile — feature catalog"
      caption="All mobile features with timing."
      flow="Mobile (Mamlka)"
      headerTone="bg-[#0F9B8E]"
    />
  );
}
