"use client";
import { motion, MotionConfig } from "framer-motion";

// `line` styles the stretch of timeline that leads out of each chapter
const chapters = [
  {
    label: "2015",
    text: "The Earning Academy began in 2015 with a mission to help people learn practical skills and pursue new opportunities.",
    labelColor: "text-white",
    line: "border-solid border-white/35",
    dot: "bg-white",
  },
  {
    label: "2020",
    text: "Training activities paused during the COVID period as the team focused on building Jetnetix Solutions.",
    labelColor: "text-white/45",
    line: "border-dashed border-white/35",
    dot: "bg-[#0f1424] border-2 border-white/60",
  },
  {
    label: "2.0",
    text: "Now, The Earning Academy returns as version 2.0 — bringing together professional training, practical AI adoption and real-world industry experience.",
    labelColor: "text-[#ff4437]",
    line: "border-solid border-[#f41f11]",
    dot: "bg-[#f41f11] ring-8 ring-[#f41f11]/20",
  },
];

const listVariants = {
  hidden: {},
  visible: { transition: { staggerChildren: 0.2 } },
};

const itemVariants = {
  hidden: { opacity: 0, y: 25 },
  visible: {
    opacity: 1,
    y: 0,
    transition: { type: "spring", stiffness: 80, damping: 16 },
  },
};

export default function SinceSection() {
  return (
    <MotionConfig reducedMotion="user">
      <section className="bg-[#0f1424] py-20 lg:py-28 overflow-hidden">
        <motion.div
          variants={listVariants}
          initial="hidden"
          whileInView="visible"
          viewport={{ once: true, amount: 0.25 }}
          className="w-[92%] md:w-[90%] mx-auto"
        >
          <motion.div
            variants={itemVariants}
            className="grid lg:grid-cols-3 gap-y-5 lg:items-end"
          >
            <h2 className="lg:col-span-2 text-[36px] sm:text-[56px] xl:text-[68px] font-black text-white tracking-[-0.03em] leading-[1.05]">
              <span className="block">Since 2015.</span>{" "}
              <span className="block text-[#ff4437]">A New Chapter.</span>
            </h2>
            <p className="text-[18px] sm:text-[22px] font-bold text-white/85 leading-snug lg:pb-2">
              <span className="block">A Decade of Experience.</span>{" "}
              <span className="block">A New Vision for the Future.</span>
            </p>
          </motion.div>

          <ol className="mt-14 lg:mt-20 grid lg:grid-cols-3">
            {chapters.map((chapter) => (
              <motion.li
                key={chapter.label}
                variants={itemVariants}
                className={`relative border-l-2 lg:border-l-0 lg:border-t-2 pl-8 lg:pl-0 pb-12 last:pb-0 lg:pb-0 lg:pt-10 lg:pr-12 ${chapter.line}`}
              >
                <span
                  className={`absolute -left-[8px] top-2 lg:left-0 lg:-top-[8px] w-3.5 h-3.5 rounded-full ${chapter.dot}`}
                />
                <div className="flex items-end gap-2">
                  <h3
                    className={`text-[40px] lg:text-[56px] font-black tracking-[-0.03em] leading-none ${chapter.labelColor}`}
                  >
                    {chapter.label}
                  </h3>
                  {chapter.label === "2020" && (
                    <span className="text-white/45">( COVID )</span>
                  )}
                </div>

                <p className="mt-4 text-[16px] sm:text-[17px] text-slate-300 leading-[1.7] max-w-md">
                  {chapter.text}
                </p>
              </motion.li>
            ))}
          </ol>
        </motion.div>
      </section>
    </MotionConfig>
  );
}
