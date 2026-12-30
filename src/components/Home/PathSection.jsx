"use client";
import { motion } from "framer-motion";
import { Compass, Code2, Trophy, ArrowRight } from "lucide-react";

const paths = [
  {
    step: "01",
    phase: "Step One",
    title: "Discover your Passion",
    description:
      "Choose the best field for you with the guidance of our expert SRO. Evaluate the fields and select the best for yourself.",
    icon: Compass,
    color: "#f41f11",
    badgeBg: "bg-[#f41f11]/8 border-[#f41f11]/20 text-[#f41f11]",
    hoverGlow:
      "group-hover:shadow-[0_20px_50px_rgba(244,31,17,0.12)] group-hover:border-[#f41f11]/30",
    glowBg: "from-[#f41f11]/8 to-transparent",
    strokeColor: "group-hover:[-webkit-text-stroke:1px_rgba(244,31,17,0.08)]",
    titleHover: "group-hover:text-[#f41f11]",
    btnHover: "group-hover:bg-[#f41f11]/10 group-hover:text-[#f41f11]",
  },
  {
    step: "02",
    phase: "Step Two",
    title: "Get Skills",
    description:
      "TheEarningAcademy offers a number of professional trainings. Get skills and start working for international clients independently.",
    icon: Code2,
    color: "#f41f11",
    badgeBg: "bg-[#f41f11]/8 border-[#f41f11]/20 text-[#f41f11]",
    hoverGlow:
      "group-hover:shadow-[0_20px_50px_rgba(244,31,17,0.12)] group-hover:border-[#f41f11]/30",
    glowBg: "from-[#f41f11]/8 to-transparent",
    strokeColor: "group-hover:[-webkit-text-stroke:1px_rgba(244,31,17,0.08)]",
    titleHover: "group-hover:text-[#f41f11]",
    btnHover: "group-hover:bg-[#f41f11]/10 group-hover:text-[#f41f11]",
  },
  {
    step: "03",
    phase: "Step Three",
    title: "Earn your Dreams",
    description:
      "We offer a Guaranteed Earning program to all our students so that they can work and earn as much as they need. #GetSetEARN",
    icon: Trophy,
    color: "#f41f11",
    badgeBg: "bg-[#f41f11]/8 border-[#f41f11]/20 text-[#f41f11]",
    hoverGlow:
      "group-hover:shadow-[0_20px_50px_rgba(244,31,17,0.12)] group-hover:border-[#f41f11]/30",
    glowBg: "from-[#f41f11]/8 to-transparent",
    strokeColor: "group-hover:[-webkit-text-stroke:1px_rgba(244,31,17,0.08)]",
    titleHover: "group-hover:text-[#f41f11]",
    btnHover: "group-hover:bg-[#f41f11]/10 group-hover:text-[#f41f11]",
  },
];

export default function PathSection() {
  // Framer motion variants for stagger fade-in
  const containerVariants = {
    hidden: {},
    visible: {
      transition: {
        staggerChildren: 0.2,
      },
    },
  };

  const cardVariants = {
    hidden: { opacity: 0, y: 40 },
    visible: {
      opacity: 1,
      y: 0,
      transition: {
        type: "spring",
        stiffness: 100,
        damping: 15,
        duration: 0.6,
      },
    },
  };

  return (
    <section className="py-24 bg-[url(/images/whiteGradientBackground.webp)] bg-cover bg-center relative overflow-hidden border-t border-slate-200/80">
      {/* Ambient Background Glow Blobs (Static for optimal scroll performance) */}
      <div className="absolute top-1/4 left-[5%] w-96 h-96 bg-[#f41f11]/5 rounded-full blur-3xl pointer-events-none" />
      <div className="absolute bottom-1/4 right-[5%] w-96 h-96 bg-[#f41f11]/5 rounded-full blur-3xl pointer-events-none" />

      <div className="w-[92%] md:w-[88%] mx-auto relative z-10">
        <div className="text-center max-w-2xl mx-auto mb-20">
          {/* <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-[#f41f11]/8 border border-[#f41f11]/15 text-[11px] font-extrabold text-[#f41f11] tracking-widest uppercase mb-4 shadow-sm">
                        <span className="w-1.5 h-1.5 rounded-full bg-[#f41f11] animate-pulse" />
                        THE ROADMAP
                    </div> */}
          <h2 className="text-3xl sm:text-4xl md:text-5xl font-black text-[#120402] tracking-tight mt-2">
            Choose Your{" "}
            <span className="text-[#f41f11]">
              Path
            </span>
          </h2>
          <p className="text-[16px] sm:text-lg text-[#4d403d]/90 mt-4 leading-[1.6] max-w-xl mx-auto">
            Follow our three-step trajectory designed to build complete
            technical skills and financial independence.
          </p>
        </div>

        {/* Horizontal Flow Container */}
        <div className="relative">
          {/* SVG Animated Connector Line for Desktop */}
          <div className="hidden md:block absolute top-[52px] left-[15%] right-[15%] h-[4px] -z-10 overflow-visible">
            <svg
              className="w-full h-full"
              viewBox="0 0 100 10"
              fill="none"
              preserveAspectRatio="none"
            >
              {/* Static Background Dash Path */}
              <path
                d="M 0 5 L 100 5"
                stroke="#e2e8f0"
                strokeWidth="2"
                strokeDasharray="3 3"
              />
              {/* Animated Glowing path on scroll */}
              <motion.path
                d="M 0 5 L 100 5"
                stroke="url(#flow-gradient)"
                strokeWidth="3"
                strokeDasharray="6 6"
                initial={{ strokeDashoffset: 0, pathLength: 0 }}
                whileInView={{ pathLength: 1 }}
                viewport={{ once: true, margin: "-100px" }}
                animate={{ strokeDashoffset: -20 }}
                transition={{
                  pathLength: { duration: 1.5, ease: "easeInOut" },
                  strokeDashoffset: {
                    duration: 2,
                    repeat: Infinity,
                    ease: "linear",
                  },
                }}
              />
              <defs>
                <linearGradient
                  id="flow-gradient"
                  x1="0%"
                  y1="0%"
                  x2="100%"
                  y2="0%"
                >
                  <stop offset="0%" stopColor="#f41f11" />
                  <stop offset="50%" stopColor="#f41f11" />
                  <stop offset="100%" stopColor="#f41f11" />
                </linearGradient>
              </defs>
            </svg>
          </div>

          <motion.div
            variants={containerVariants}
            initial="hidden"
            whileInView="visible"
            viewport={{ once: true, margin: "-50px" }}
            className="grid grid-cols-1 md:grid-cols-3 gap-8 lg:gap-10"
          >
            {paths.map((item, idx) => {
              const IconComponent = item.icon;
              return (
                <motion.div
                  key={idx}
                  variants={cardVariants}
                  className={`relative bg-white/40 backdrop-blur-xl border border-white/60 rounded-[32px] p-8 shadow-[0_10px_30px_-15px_rgba(0,0,0,0.03)] transition-all duration-500 group overflow-hidden min-h-[340px] flex flex-col justify-between cursor-pointer ${item.hoverGlow} hover:-translate-y-2`}
                >
                  {/* Subtle internal glowing backdrop that activates on hover */}
                  <div
                    className={`absolute -right-20 -bottom-20 w-52 h-52 rounded-full bg-gradient-to-tr ${item.glowBg} blur-3xl group-hover:scale-125 transition-transform duration-700 pointer-events-none z-0`}
                  />

                  {/* Giant Outline Watermark Step Number */}
                  <span
                    className={`absolute -right-6 -bottom-10 text-[180px] font-black text-transparent [-webkit-text-stroke:1px_rgba(18,4,2,0.03)] transition-all duration-500 z-0 select-none pointer-events-none ${item.strokeColor} group-hover:scale-105`}
                  >
                    {item.step}
                  </span>

                  {/* Top Section: Badge & Phase Tag */}
                  <div className="flex justify-between items-center relative z-10">
                    {/* Styled Icon Badge */}
                    <div
                      className={`w-14 h-14 rounded-2xl flex items-center justify-center relative shadow-inner ${item.badgeBg} group-hover:scale-110 group-hover:rotate-6 transition-all duration-500`}
                    >
                      <IconComponent className="w-6 h-6 stroke-[2]" />
                    </div>

                    {/* Phase Indicator */}
                    <span
                      className={`text-[11px] font-extrabold uppercase tracking-widest px-3 py-1 rounded-full ${item.badgeBg}`}
                    >
                      {item.phase}
                    </span>
                  </div>

                  {/* Content & Action Trigger */}
                  <div className="relative z-10 mt-8 flex-grow flex flex-col justify-between">
                    <div>
                      <h3
                        className={`text-2xl font-black text-[#120402] tracking-tight transition-colors duration-300 ${item.titleHover}`}
                      >
                        {item.title}
                      </h3>
                      <p className="text-[15px] text-[#4d403d]/90 mt-3 leading-[1.6] font-medium">
                        {item.description}
                      </p>
                    </div>

                    {/* Bottom Action Button */}
                    <div className="flex items-center gap-2 mt-8">
                      <div
                        className={`w-8 h-8 rounded-full bg-slate-100/80 border border-slate-200/50 flex items-center justify-center transition-all duration-300 ${item.btnHover}`}
                      >
                        <ArrowRight className="w-4 h-4 transition-transform duration-300 group-hover:translate-x-0.5" />
                      </div>
                      <span className="text-[13px] font-extrabold text-[#120402]/85 tracking-wide group-hover:text-[#120402] transition-colors duration-300">
                        Discover Details
                      </span>
                    </div>
                  </div>
                </motion.div>
              );
            })}
          </motion.div>
        </div>
      </div>
    </section>
  );
}
