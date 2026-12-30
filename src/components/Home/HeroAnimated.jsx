"use client";
import { ArrowUpRight, Star } from "lucide-react";
import Link from "next/link";
import { motion, useReducedMotion } from "framer-motion";

// One S-curve, drawn in a 150 x 980 box: straight down, a soft S, then straight down again.
const CURVE = "M 130 0 V 380 C 130 430 105 465 75 490 C 45 515 20 550 20 600 V 980";

// Three copies per side, each shifted a little lower so they fan out through the S-bend.
const LINE_OFFSETS = [
  { top: 0, bottom: 0 },
  { top: 56, bottom: -31 },
  { top: 111, bottom: -61 },
];

// Frosted tile pattern (original artwork): a chevron facet and a flat block per cell,
// with every other column shifted half a cell down.
function TilePattern() {
  const cell = (
    <>
      <polygon points="0,0 75,45 150,0 150,55 75,100 0,55" fill="white" fillOpacity="0.2" />
      <rect x="0" y="100" width="150" height="50" fill="white" fillOpacity="0.08" />
      <polyline points="0,55 75,100 150,55" stroke="white" strokeOpacity="0.45" fill="none" />
      <rect x="0.5" y="0.5" width="149" height="149" stroke="white" strokeOpacity="0.3" fill="none" />
    </>
  );
  return (
    <svg className="absolute inset-0 w-full h-full" aria-hidden>
      <defs>
        <pattern id="hero-tiles" width="300" height="150" patternUnits="userSpaceOnUse" x="50%">
          {cell}
          <g transform="translate(150 75)">{cell}</g>
          <g transform="translate(150 -75)">{cell}</g>
        </pattern>
      </defs>
      <rect width="100%" height="100%" fill="url(#hero-tiles)" />
    </svg>
  );
}

function Brackets({ className = "" }) {
  const corner = "absolute w-3 h-3 border-slate-400/70";
  return (
    <span aria-hidden className={`pointer-events-none absolute inset-0 ${className}`}>
      <span className={`${corner} top-0 left-0 border-t border-l`} />
      <span className={`${corner} top-0 right-0 border-t border-r`} />
      <span className={`${corner} bottom-0 left-0 border-b border-l`} />
      <span className={`${corner} bottom-0 right-0 border-b border-r`} />
    </span>
  );
}

function LineSet({ side, reduce }) {
  return (
    <div
      className="absolute top-0 bottom-0 w-[143px]"
      style={side === "left" ? { left: 100, transform: "scaleX(-1)" } : { right: 100 }}
    >
      {LINE_OFFSETS.map((o, i) => (
        <div key={i} className="absolute left-0 right-0 overflow-hidden" style={{ top: o.top, bottom: o.bottom }}>
          <svg viewBox="0 0 150 980" className="w-full h-auto overflow-visible" fill="none">
            {/* Resting line: very light peach */}
            <path d={CURVE} stroke="rgba(255, 220, 208, 0.8)" strokeWidth="1" />
            {!reduce && (
              <>
                {/* Blurred copy underneath gives the drawn line its glow */}
                <motion.path
                  d={CURVE}
                  stroke="#fd8a6b"
                  strokeWidth="2.5"
                  filter="url(#hero-line-blur)"
                  initial={{ pathLength: 0, opacity: 0 }}
                  animate={{ pathLength: [0, 1, 1], opacity: [0.55, 0.55, 0] }}
                  transition={{ duration: 3.5, times: [0, 0.75, 1], ease: "easeInOut", repeat: Infinity, repeatDelay: 1.2, delay: i * 0.35 }}
                />
                {/* Sharp coral line that draws itself down the curve */}
                <motion.path
                  d={CURVE}
                  stroke="#fd8a6b"
                  strokeWidth="1"
                  initial={{ pathLength: 0, opacity: 0 }}
                  animate={{ pathLength: [0, 1, 1], opacity: [1, 1, 0] }}
                  transition={{ duration: 3.5, times: [0, 0.75, 1], ease: "easeInOut", repeat: Infinity, repeatDelay: 1.2, delay: i * 0.35 }}
                />
              </>
            )}
          </svg>
        </div>
      ))}
    </div>
  );
}

function HeroBackground() {
  const reduce = useReducedMotion();

  return (
    <div aria-hidden className="absolute inset-0 overflow-hidden pointer-events-none">
      {/* Shared blur filter for the line glow */}
      <svg width="0" height="0" className="absolute">
        <filter id="hero-line-blur" x="-200%" y="-10%" width="500%" height="120%">
          <feGaussianBlur stdDeviation="4" />
        </filter>
      </svg>

      {/* Warm glow across the top, fading to white about halfway down; drifts very slowly */}
      <motion.div
        className="absolute inset-x-[-10%] top-0 h-[75%]"
        style={{
          background: [
            "radial-gradient(55% 75% at 58% 0%, rgba(253, 128, 98, 0.8) 0%, rgba(253, 138, 107, 0.35) 45%, rgba(253, 138, 107, 0) 75%)",
            "radial-gradient(40% 65% at 18% 0%, rgba(255, 190, 150, 0.85) 0%, rgba(255, 190, 150, 0) 72%)",
            "radial-gradient(30% 55% at 92% 0%, rgba(244, 70, 40, 0.4) 0%, rgba(244, 70, 40, 0) 70%)",
          ].join(", "),
        }}
        animate={reduce ? undefined : { x: ["0%", "3%", "-2%", "0%"], opacity: [1, 0.9, 1, 1] }}
        transition={{ duration: 16, repeat: Infinity, ease: "easeInOut" }}
      />

      {/* Frosted tiles over the glow, fading out downwards */}
      <div
        className="absolute inset-0"
        style={{
          maskImage: "linear-gradient(to bottom, black 0%, black 20%, transparent 60%)",
          WebkitMaskImage: "linear-gradient(to bottom, black 0%, black 20%, transparent 60%)",
        }}
      >
        <TilePattern />
      </div>

      {/* Side lines: centred 1014px stage, faded at top and bottom like a spotlight */}
      <div
        className="absolute top-0 -bottom-[240px] left-1/2 -ml-[600px] w-[1200px] hidden md:block"
        style={{
          maskImage: "radial-gradient(97% 50% at 50% 50%, #000 8%, transparent 100%)",
          WebkitMaskImage: "radial-gradient(97% 50% at 50% 50%, #000 8%, transparent 100%)",
        }}
      >
        <LineSet side="left" reduce={reduce} />
        <LineSet side="right" reduce={reduce} />
      </div>
    </div>
  );
}

export default function HeroAnimated() {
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
    <section className="relative min-h-screen pt-36 pb-24 flex items-center justify-center bg-white overflow-hidden">
      <HeroBackground />

      <motion.div
        variants={containerVariants}
        initial="hidden"
        animate="visible"
        className="relative z-10 w-[92%] max-w-5xl mx-auto flex flex-col items-center text-center"
      >
        <motion.h1
          variants={itemVariants}
          className="text-4xl sm:text-6xl lg:text-[68px] font-black tracking-[-0.03em] leading-[1.05] text-[#120402]"
        >
          Where Talent <br />
          Turns into{" "}
          <span className="bg-gradient-to-r from-[#f41f11] to-[#b91c1c] bg-clip-text text-transparent">
            Tech Careers
          </span>
        </motion.h1>

        <motion.p
          variants={itemVariants}
          className="text-[16px] sm:text-[18px] text-slate-600 leading-[1.7] mt-7 max-w-3xl"
        >
          Learn SaaS development, AI integration, and freelancing from
          professionals with over a decade of UK/US agency experience.
        </motion.p>

        <motion.div variants={itemVariants} className="relative mt-10 p-5 sm:p-6 w-full sm:w-auto">
          <Brackets />
          <div className="flex flex-col sm:flex-row items-stretch sm:items-center gap-3.5">
            <Link
              href="/contact"
              className="lightButton px-9 py-4 rounded-2xl text-[16px] font-black flex items-center justify-center gap-2 shadow-lg"
            >
              <span>Apply to Join</span>
              <ArrowUpRight className="w-4.5 h-4.5 text-black stroke-[2.5]" />
            </Link>

            <Link
              href="/upcoming-batches"
              className="bg-[#120402] hover:bg-[#120402]/90 text-white px-9 py-4 rounded-2xl text-[16px] font-bold transition-all duration-300 flex items-center justify-center gap-2 shadow-lg"
            >
              <span>View Batches</span>
            </Link>
          </div>
        </motion.div>

        <motion.div variants={itemVariants} className="mt-8 flex items-center gap-4">
          <div className="flex items-center gap-1">
            {[...Array(5)].map((_, i) => (
              <Star key={i} className="w-4 h-4 fill-[#f41f11] text-[#f41f11]" />
            ))}
          </div>
          <span className="text-[14px] text-slate-500 font-medium">
            Trusted by 100+ graduates across Pakistan
          </span>
        </motion.div>
      </motion.div>
    </section>
  );
}
