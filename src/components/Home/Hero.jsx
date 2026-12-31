"use client";
import { ArrowUpRight, BriefcaseBusiness, Hammer, MapPin } from "lucide-react";
import Image from "next/image";
import Link from "next/link";
import { motion } from "framer-motion";

const proofPoints = [
  { icon: BriefcaseBusiness, text: "Industry-connected instructors" },
  { icon: Hammer, text: "Practical, project-based learning" },
  { icon: MapPin, text: "100% on-site training in Karachi" },
];

export default function Hero() {
  const containerVariants = {
    hidden: {},
    visible: { transition: { staggerChildren: 0.12 } },
  };

  const itemVariants = {
    hidden: { opacity: 0, y: 25 },
    visible: {
      opacity: 1,
      y: 0,
      transition: { type: "spring", stiffness: 80, damping: 16 },
    },
  };

  return (
    <section className="relative min-h-[calc(100vh-2.5rem)] pt-36 pb-24 flex items-center bg-[#f7f7f8] overflow-hidden">
      {/* Background photo in a right-hand panel, so the whole scene stays in view */}
      <div className="absolute inset-y-0 right-0 w-full lg:w-[72%] pointer-events-none select-none">
        <Image
          src="/EarningAcademyHeroFinal.png"
          alt=""
          fill
          priority
          sizes="(min-width: 1024px) 72vw, 100vw"
          className="object-cover object-center"
        />
        {/* Blend the photo's left edge into the page */}
        <div className="absolute inset-y-0 left-0 w-1/3 bg-gradient-to-r from-[#f7f7f8] to-transparent hidden lg:block" />
      </div>

      {/* Fade the photo out behind the text column so the copy stays readable */}
      <div className="absolute inset-y-0 left-0 w-[880px] bg-gradient-to-r from-[#f7f7f8] from-40% via-[#f7f7f8]/90 via-70% to-transparent hidden lg:block pointer-events-none" />

      {/* On smaller screens the text sits over the photo, so wash it out */}
      <div className="absolute inset-0 bg-white/80 lg:hidden pointer-events-none" />
      <div className="absolute inset-x-0 bottom-0 h-32 bg-gradient-to-b from-transparent to-[#f7f7f8] pointer-events-none" />

      <motion.div
        variants={containerVariants}
        initial="hidden"
        animate="visible"
        className="relative z-10 w-[92%] md:w-[90%] mx-auto"
      >
        <div className="max-w-2xl flex flex-col items-start text-left">
          {/* Badge */}
          {/* <motion.div
            variants={itemVariants}
            className="inline-flex items-center gap-2.5 px-4 py-2 rounded-full bg-[#f41f11]/10 mb-7"
          >
            <span className="w-2 h-2 rounded-full bg-[#f41f11]" />
            <span className="text-[15px] font-medium text-[#120402]">
              Learn • Grow • Build Your Career
            </span>
          </motion.div> */}

          <motion.h1
            variants={itemVariants}
            className="text-[36px] sm:text-[56px] xl:text-[62px] 2xl:text-[68px] font-black tracking-[-0.03em] leading-[1.05] text-[#0f1424]"
          >
            <span className="block">Learn a Profession.</span>{" "}
            <span className="block">Build a Business.</span>{" "}
            <span className="block text-[#f41f11]">
              Create Your Earning Opportunities.
            </span>
          </motion.h1>

          <motion.p
            variants={itemVariants}
            className="text-[18px] sm:text-[21px] font-bold text-[#0f1424] leading-snug mt-5 max-w-xl"
          >
            Not just training. A pathway from learning a skill to putting it to
            work.
          </motion.p>

          <motion.p
            variants={itemVariants}
            className="text-[16px] sm:text-[17px] text-slate-600 leading-[1.7] mt-3 max-w-xl"
          >
            The world of work is changing. Build practical professional skills,
            learn to use AI effectively, and explore how to turn your abilities
            into career and earning opportunities.
          </motion.p>

          <motion.div
            variants={itemVariants}
            className="flex flex-col sm:flex-row items-stretch sm:items-center gap-4 mt-8 w-full sm:w-auto"
          >
            <Link
              href="#training-tracks"
              className="bg-[#f41f11] hover:bg-[#d91a0e] text-white px-7 py-4 rounded-2xl text-[16px] font-bold flex items-center justify-center gap-2 shadow-[0_10px_30px_-8px_rgba(244,31,17,0.6)] transition-colors duration-300"
            >
              <span>Explore Training Tracks</span>
              <ArrowUpRight className="w-4.5 h-4.5 stroke-[2.5]" />
            </Link>

            <Link
              href="/contact#location"
              className="bg-white/70 hover:bg-white backdrop-blur-sm border border-slate-200 text-[#120402] px-7 py-4 rounded-2xl text-[16px] font-bold flex items-center justify-center gap-2.5 transition-colors duration-300"
            >
              <MapPin className="w-4.5 h-4.5" />
              <span>Visit the Training Center</span>
            </Link>
          </motion.div>

          <motion.ul
            variants={itemVariants}
            className="mt-8 flex flex-col sm:flex-row sm:flex-wrap 2xl:flex-nowrap 2xl:w-max gap-x-6 gap-y-3"
          >
            {proofPoints.map(({ icon: Icon, text }) => (
              <li
                key={text}
                className="flex items-center gap-2 text-[14px] text-slate-700 font-semibold"
              >
                <Icon className="w-4.5 h-4.5 shrink-0 text-[#f41f11]" />
                {text}
              </li>
            ))}
          </motion.ul>
        </div>
      </motion.div>
    </section>
  );
}
