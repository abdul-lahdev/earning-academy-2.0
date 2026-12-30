"use client";
import { motion, MotionConfig } from "framer-motion";

const trackTotals = [
  { value: "3", label: "months" },
  { value: "3", label: "modules" },
  { value: "36", label: "classes" },
  { value: "72", label: "total learning hours" },
];

const moduleFacts = [
  { value: "1", label: "month" },
  { value: "12", label: "classes" },
  { value: "3", label: "days per week" },
  { value: "2", label: "hours per class" },
  { value: "24", label: "learning hours" },
];

// Each module is drawn as 4 weeks (rows) of 3 classes
const modules = [
  { name: "Module 1", cell: "bg-[#ff8a80]" },
  { name: "Module 2", cell: "bg-[#ff4437]" },
  { name: "Module 3", cell: "bg-[#dc1a0e]" },
];
const CLASSES_PER_MODULE = 12;

const itemVariants = {
  hidden: { opacity: 0, y: 25 },
  visible: {
    opacity: 1,
    y: 0,
    transition: { type: "spring", stiffness: 80, damping: 17 },
  },
};

const cellVariants = {
  hidden: { opacity: 0, scale: 0.4 },
  visible: (index) => ({
    opacity: 1,
    scale: 1,
    transition: { delay: 0.3 + index * 0.03, duration: 0.25 },
  }),
};

export default function StructureSection() {
  return (
    <MotionConfig reducedMotion="user">
      <section className="bg-[#f5f5f4] py-20 lg:py-28 overflow-hidden">
        <motion.div
          initial="hidden"
          whileInView="visible"
          viewport={{ once: true, amount: 0.2 }}
          transition={{ staggerChildren: 0.12 }}
          className="w-[92%] md:w-[90%] mx-auto grid lg:grid-cols-[5fr_7fr] gap-12 xl:gap-20 items-center"
        >
          {/* Copy and what one module contains */}
          <motion.div variants={itemVariants}>
            <h2 className="text-[34px] sm:text-[52px] lg:text-[42px] xl:text-[56px] 2xl:text-[64px] font-black text-[#0f1424] tracking-[-0.03em] leading-[1.08]">
              Training <span className="text-[#f41f11]">Structure</span>
            </h2>
            <p className="mt-6 text-[16px] sm:text-[18px] text-slate-600 leading-[1.75] max-w-2xl">
              Each professional track is organized into three focused modules.
              Learners can follow the complete track for a broader learning
              journey. Individual module enrollment may be available depending
              on prerequisites and batch scheduling.
            </p>

            <h3 className="mt-10 text-[20px] sm:text-[22px] font-black text-[#0f1424]">
              Each module
            </h3>
            <ul className="mt-3 border-t border-slate-300">
              {moduleFacts.map((fact) => (
                <li
                  key={fact.label}
                  className="flex items-baseline gap-4 border-b border-slate-300 py-3"
                >
                  <span className="w-10 shrink-0 text-[24px] font-black text-[#f41f11] tracking-[-0.02em] leading-none">
                    {fact.value}
                  </span>
                  <span className="text-[17px] font-semibold text-[#0f1424]">
                    {fact.label}
                  </span>
                </li>
              ))}
            </ul>
          </motion.div>

          {/* The full track, one square per class */}
          <motion.div
            variants={itemVariants}
            className="rounded-[28px] bg-[#0f1424] text-white p-6 sm:p-10 xl:p-12"
          >
            <h3 className="text-[20px] sm:text-[22px] font-black">
              Full track
            </h3>
            <ul className="mt-6 grid grid-cols-2 sm:grid-cols-4 gap-x-6 gap-y-7">
              {trackTotals.map((total) => (
                <li key={total.label}>
                  <span className="block text-[52px] xl:text-[68px] font-black tracking-[-0.04em] leading-none">
                    {total.value}
                  </span>
                  <span className="mt-2 block text-[15px] sm:text-[16px] font-semibold text-slate-300 leading-snug">
                    {total.label}
                  </span>
                </li>
              ))}
            </ul>

            <div
              role="img"
              aria-label="The full track shown as 36 classes: three modules of 12 classes each"
              className="mt-10 grid grid-cols-3 gap-4 sm:gap-8 border-t border-white/15 pt-8"
            >
              {modules.map((module, m) => (
                <div key={module.name}>
                  <p className="text-[14px] sm:text-[17px] font-bold mb-3 sm:mb-4">
                    {module.name}
                  </p>
                  <div className="grid grid-cols-3 gap-1.5 sm:gap-2">
                    {Array.from({ length: CLASSES_PER_MODULE }, (_, i) => (
                      <motion.span
                        key={i}
                        custom={m * CLASSES_PER_MODULE + i}
                        variants={cellVariants}
                        className={`aspect-square sm:aspect-[4/3] rounded-md sm:rounded-lg ${module.cell}`}
                      />
                    ))}
                  </div>
                </div>
              ))}
            </div>
            <p className="mt-5 text-[14px] sm:text-[15px] text-slate-300">
              Each square is one 2-hour class. Each row is one week.
            </p>
          </motion.div>
        </motion.div>
      </section>
    </MotionConfig>
  );
}
