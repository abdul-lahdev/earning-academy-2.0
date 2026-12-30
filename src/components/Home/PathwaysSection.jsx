"use client";
import { motion, MotionConfig } from "framer-motion";

// Completes the sentence "…pathways may include"
const pathways = [
  "Employment",
  "Freelancing platforms",
  "Direct work with local or international clients",
  "Independent service businesses",
  "Agency work",
  "Building your own digital products",
];

// The fan is drawn on a grid 100 units per row, so each line ends at a row's centre
const ROW = 100;
const fanHeight = pathways.length * ROW;
const fanLines = pathways.map((_, i) => {
  const endY = (i + 0.5) * ROW;
  return `M 0 ${fanHeight / 2} C 55 ${fanHeight / 2}, 45 ${endY}, 100 ${endY}`;
});

const viewport = { once: true, amount: 0.2 };

const itemVariants = {
  hidden: { opacity: 0, y: 25 },
  visible: {
    opacity: 1,
    y: 0,
    transition: { type: "spring", stiffness: 80, damping: 17 },
  },
};

const pathwayVariants = {
  hidden: { opacity: 0, x: -20 },
  visible: (i) => ({
    opacity: 1,
    x: 0,
    transition: { delay: 0.5 + i * 0.09, duration: 0.4, ease: "easeOut" },
  }),
};

export default function PathwaysSection() {
  return (
    <MotionConfig reducedMotion="user">
      <section
        id="career-pathways"
        className="bg-[#dc1a0e] text-white py-20 lg:py-28 overflow-hidden">
        <div className="w-[92%] md:w-[90%] mx-auto">
          <motion.div
            initial="hidden"
            whileInView="visible"
            viewport={viewport}
            className="grid lg:grid-cols-[6fr_2fr_6fr] items-center"
          >
            <motion.div variants={itemVariants}>
              <h2 className="text-[34px] sm:text-[52px] lg:text-[40px] xl:text-[52px] 2xl:text-[62px] font-black tracking-[-0.03em] leading-[1.08] text-balance">
                Learn the Skill. Understand Where It Can Take You.
              </h2>
              <p className="mt-6 text-[17px] sm:text-[19px] font-medium leading-[1.7] max-w-xl">
                Professional skills can be applied in different ways. Depending
                on your chosen field, experience and performance, pathways may
                include:
              </p>
            </motion.div>

            {/* Lines from the copy to each pathway */}
            <div className="relative hidden lg:block self-stretch ml-6">
              <motion.svg
                variants={{
                  hidden: { clipPath: "inset(0 100% 0 0)" },
                  visible: {
                    clipPath: "inset(0 0% 0 0)",
                    transition: { delay: 0.2, duration: 0.8, ease: "easeInOut" },
                  },
                }}
                viewBox={`0 0 100 ${fanHeight}`}
                preserveAspectRatio="none"
                fill="none"
                aria-hidden="true"
                className="absolute inset-0 w-full h-full"
              >
                {fanLines.map((d) => (
                  <path
                    key={d}
                    d={d}
                    stroke="white"
                    strokeOpacity="0.7"
                    strokeWidth="2"
                    vectorEffect="non-scaling-stroke"
                  />
                ))}
              </motion.svg>
            </div>

            <ul className="mt-8 lg:mt-0 border-l-2 border-white/70 lg:border-l-0 grid lg:auto-rows-fr">
              {pathways.map((pathway, i) => (
                <motion.li
                  key={pathway}
                  custom={i}
                  variants={pathwayVariants}
                  className="flex items-center gap-4 lg:gap-5 py-3 lg:py-0 lg:min-h-[84px] xl:min-h-[92px]"
                >
                  <span className="-ml-[8px] lg:ml-0 w-3.5 h-3.5 shrink-0 rounded-full bg-white" />
                  <span className="text-[20px] sm:text-[24px] lg:text-[22px] xl:text-[28px] font-bold tracking-[-0.02em] leading-[1.2]">
                    {pathway}
                  </span>
                </motion.li>
              ))}
            </ul>
          </motion.div>

          <motion.div
            variants={itemVariants}
            initial="hidden"
            whileInView="visible"
            viewport={viewport}
            className="mt-14 lg:mt-20 border-t border-white/40 pt-8 lg:pt-10"
          >
            <p className="text-[18px] sm:text-[21px] xl:text-[24px] font-semibold leading-[1.55] max-w-5xl text-balance">
              The Earning Academy helps learners understand how skills connect to
              real markets — including how to present work, build a portfolio,
              approach opportunities and think commercially.
            </p>
          </motion.div>
        </div>
      </section>
    </MotionConfig>
  );
}
