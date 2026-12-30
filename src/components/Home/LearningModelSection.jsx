"use client";
import { motion, MotionConfig } from "framer-motion";

// On desktop the three stages form rising steps; the heading sits above the first two
const stages = [
  {
    number: "01",
    title: "Professional Skill",
    text: "Learn the discipline, tools, techniques, workflows and quality standards of your chosen profession.",
    block:
      "bg-white border border-slate-200 text-[#0f1424] lg:col-start-1 lg:row-start-2 lg:mt-20 lg:rounded-r-none lg:border-r-0",
    numberColor: "text-[#f41f11]",
    textColor: "text-slate-600",
  },
  {
    number: "02",
    title: "AI-Powered Execution",
    text: "Learn where AI can support research, creation, analysis, automation and productivity within that profession.",
    block:
      "bg-[#0f1424] text-white lg:col-start-2 lg:row-start-2 lg:rounded-r-none lg:rounded-bl-none",
    numberColor: "text-[#ff4437]",
    textColor: "text-slate-300",
  },
  {
    number: "03",
    title: "Earning & Business Opportunities",
    text: "Understand who needs the skill, how to demonstrate your ability, find opportunities, price services and develop your career or business.",
    block:
      "bg-[#dc1a0e] text-white lg:col-start-3 lg:row-start-1 lg:row-span-2 lg:rounded-bl-none",
    numberColor: "text-white",
    textColor: "text-white",
  },
];

const groupVariants = {
  hidden: {},
  visible: { transition: { staggerChildren: 0.15 } },
};

const itemVariants = {
  hidden: { opacity: 0, y: 40 },
  visible: {
    opacity: 1,
    y: 0,
    transition: { type: "spring", stiffness: 80, damping: 17 },
  },
};

export default function LearningModelSection() {
  return (
    <MotionConfig reducedMotion="user">
      <section className="bg-[#f5f5f4] py-20 lg:py-28 overflow-hidden">
        <motion.div
          variants={groupVariants}
          initial="hidden"
          whileInView="visible"
          viewport={{ once: true, amount: 0.2 }}
          className="w-[92%] md:w-[90%] mx-auto grid gap-4 lg:gap-0 lg:grid-cols-3"
        >
          <motion.h2
            variants={itemVariants}
            className="lg:col-span-2 lg:row-start-1 mb-8 lg:mb-14 lg:pr-14 text-[28px] sm:text-[40px] lg:text-[36px] xl:text-[46px] 2xl:text-[54px] font-black text-[#0f1424] tracking-[-0.03em] leading-[1.15]"
          >
            A practical learning model that connects what you learn with how
            work gets done —{" "}
            <span className="text-[#f41f11]">
              and where the skill can take you.
            </span>
          </motion.h2>

          {stages.map((stage) => (
            <motion.div
              key={stage.number}
              variants={itemVariants}
              className={`flex flex-col justify-between gap-10 lg:gap-14 rounded-[28px] p-7 sm:p-9 xl:p-11 ${stage.block}`}
            >
              <span
                className={`text-[48px] xl:text-[64px] font-black tracking-[-0.04em] leading-none ${stage.numberColor}`}
              >
                {stage.number}
              </span>
              <div>
                <h3 className="text-[24px] xl:text-[30px] font-black tracking-[-0.02em] leading-[1.15]">
                  {stage.title}
                </h3>
                <p
                  className={`mt-4 text-[16px] xl:text-[17px] leading-[1.7] ${stage.textColor}`}
                >
                  {stage.text}
                </p>
              </div>
            </motion.div>
          ))}
        </motion.div>
      </section>
    </MotionConfig>
  );
}
