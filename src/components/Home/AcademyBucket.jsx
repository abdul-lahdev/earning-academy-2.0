"use client";
import { motion, MotionConfig } from "framer-motion";
import { GraduationCap } from "lucide-react";

// Adobe Creative Cloud Styled Cards
const AdobeCard = ({ letters, bg, border, textColor }) => (
  <div
    style={{ backgroundColor: bg, borderColor: border }}
    className="w-12 h-12 rounded-xl border-2 flex items-center justify-center shadow-md select-none shrink-0"
  >
    <span
      style={{ color: textColor }}
      className="text-[17px] font-black tracking-tight font-sans"
    >
      {letters}
    </span>
  </div>
);

// Figma SVG logo
const FigmaIcon = () => (
  <svg
    viewBox="0 0 12 18"
    className="w-6 h-9 shrink-0"
    fill="none"
    xmlns="http://www.w3.org/2000/svg"
  >
    <path d="M3 0C1.34 0 0 1.34 0 3C0 4.66 1.34 6 3 6H6V0H3Z" fill="#F24E1E" />
    <path
      d="M3 6C1.34 6 0 7.34 0 9C0 10.66 1.34 12 3 12H6V6H3Z"
      fill="#A259FF"
    />
    <path
      d="M3 12C1.34 12 0 13.34 0 15C0 16.66 1.34 18 3 18C4.66 18 6 16.66 6 15V12H3Z"
      fill="#0ACF83"
    />
    <path
      d="M9 6C10.66 6 12 4.66 12 3C12 1.34 10.66 0 9 0C7.34 0 6 1.34 6 3C6 4.66 7.34 6 9 6Z"
      fill="#FF7262"
    />
    <path
      d="M9 12C10.66 12 12 10.66 12 9C12 7.34 10.66 6 9 6C7.34 6 6 7.34 6 9C6 10.66 7.34 12 9 12Z"
      fill="#1ABCFE"
    />
  </svg>
);

// Next.js SVG logo
const NextIcon = () => (
  <svg
    viewBox="0 0 180 180"
    className="w-8 h-8 shrink-0"
    fill="none"
    xmlns="http://www.w3.org/2000/svg"
  >
    <circle cx="90" cy="90" r="90" fill="black" />
    <path
      d="M149.508 157.52L69.142 54H54v72h13.568V69.756l72.24 93.184c3.488-1.576 6.784-3.388 9.7-5.42z"
      fill="white"
    />
    <rect x="112.5" y="54" width="13.5" height="72" fill="white" />
  </svg>
);

// React.js SVG logo
const ReactIcon = () => (
  <svg
    viewBox="-11.5 -10.23174 23 20.46348"
    className="w-8 h-8 shrink-0"
    fill="none"
    stroke="#61dafb"
    strokeWidth="1.2"
    xmlns="http://www.w3.org/2000/svg"
  >
    <circle cx="0" cy="0" r="2.05" fill="#61dafb" />
    <g stroke="#61dafb">
      <ellipse rx="11" ry="4.2" />
      <ellipse rx="11" ry="4.2" transform="rotate(60)" />
      <ellipse rx="11" ry="4.2" transform="rotate(120)" />
    </g>
  </svg>
);

// Python SVG logo
const PythonIcon = () => (
  <svg
    viewBox="0 0 24 24"
    className="w-8 h-8 shrink-0"
    xmlns="http://www.w3.org/2000/svg"
  >
    <path
      d="M14.25.18l.9.2.73.26.59.3.45.32.34.34.25.34.16.33.1.3.04.26.02.2-.01.13V8.5l-.05.63-.13.55-.21.46-.26.38-.3.31-.33.25-.35.19-.35.14-.33.1-.3.07-.26.04-.21.02H8.77l-.69.05-.59.14-.5.22-.41.27-.33.32-.27.35-.2.36-.15.37-.1.35-.07.32-.04.27-.02.21v3.06H3.17l-.21-.03-.28-.07-.32-.12-.35-.18-.36-.26-.36-.36-.35-.46-.32-.59-.28-.73-.21-.88-.14-1.05-.05-1.23.06-1.22.16-1.04.24-.87.32-.71.36-.57.4-.44.42-.33.42-.24.4-.16.36-.1.32-.05.24-.01h.16l.06.01h8.16v-.83H6.18l-.01-2.75-.02-.37.05-.34.11-.31.17-.28.25-.26.31-.23.38-.2.44-.18.51-.15.58-.12.64-.1.71-.06.77-.04.84-.02 1.27.05zm-6.3 1.98l-.23.33-.08.41.08.41.23.34.33.22.41.09.41-.09.33-.22.23-.34.08-.41-.08-.41-.23-.33-.33-.22-.41-.09-.41.09z"
      fill="#3776AB"
    />
    <path
      d="M21.1 6.11l.28.06.32.12.35.18.36.27.36.35.35.47.32.59.28.73.21.88.14 1.04.05 1.23-.06 1.23-.16 1.04-.24.86-.32.71-.36.57-.4.45-.42.33-.42.24-.4.16-.36.09-.32.05-.24.02-.16-.01h-8.22v.82h5.84l.01 2.76.02.36-.05.34-.11.31-.17.29-.25.25-.31.24-.38.2-.44.17-.51.15-.58.13-.64.09-.71.07-.77.04-.84.01-1.27-.04-1.07-.14-.9-.2-.73-.25-.59-.3-.45-.33-.34-.34-.25-.34-.16-.33-.1-.3-.04-.25-.02-.2.01-.13v-5.34l.05-.64.13-.54.21-.46.26-.38.3-.32.33-.24.35-.2.35-.14.33-.1.3-.06.26-.04.21-.02.13-.01h5.84l.69-.05.59-.14.5-.21.41-.28.33-.32.27-.35.2-.36.15-.36.1-.35.07-.32.04-.28.02-.21V6.07h2.09l.14.01zm-6.47 14.25l-.23.33-.08.41.08.41.23.33.33.23.41.08.41-.08.33-.23.23-.33.08-.41-.08-.41-.23-.33-.33-.23-.41-.08-.41.08z"
      fill="#FFD43B"
    />
  </svg>
);

// Tailwind SVG logo
const TailwindIcon = () => (
  <svg
    viewBox="0 0 24 24"
    className="w-8 h-8 shrink-0"
    fill="#38bdf8"
    xmlns="http://www.w3.org/2000/svg"
  >
    <path d="M12.001 4.8c-3.2 0-5.2 1.6-6 4.8 1.2-1.6 2.6-2.2 4.2-1.8.913.228 1.565.89 2.288 1.624C13.666 10.618 15.027 12 18.001 12c3.2 0 5.2-1.6 6-4.8-1.2 1.6-2.6 2.2-4.2 1.8-.913-.228-1.565-.89-2.288-1.624C16.337 6.182 14.976 4.8 12.001 4.8zm-6 7.2c-3.2 0-5.2 1.6-6 4.8 1.2-1.6 2.6-2.2 4.2-1.8.913.228 1.565.89 2.288 1.624 1.177 1.194 2.538 2.576 5.512 2.576 3.2 0 5.2-1.6 6-4.8-1.2 1.6-2.6 2.2-4.2 1.8-.913-.228-1.565-.89-2.288-1.624C10.337 13.382 8.976 12 6.001 12z" />
  </svg>
);

// The box holds two rows: the front row lands first, then the back row stacks on it
const frontRow = [
  {
    name: "Photoshop",
    render: (
      <AdobeCard letters="Ps" bg="#001829" border="#31a8ff" textColor="#31a8ff" />
    ),
    rotate: 6,
  },
  {
    name: "Next.js",
    render: <NextIcon />,
    rotate: -6,
  },
  {
    name: "Illustrator",
    render: (
      <AdobeCard letters="Ai" bg="#261300" border="#ff9a00" textColor="#ff9a00" />
    ),
    rotate: 4,
  },
  {
    name: "Tailwind CSS",
    render: <TailwindIcon />,
    rotate: -5,
  },
  {
    name: "Adobe XD",
    render: (
      <AdobeCard letters="Xd" bg="#2e001f" border="#ff2bc2" textColor="#ff2bc2" />
    ),
    rotate: 7,
  },
  {
    name: "Flutter",
    render: (
      <AdobeCard letters="Fl" bg="#00223c" border="#00d2ff" textColor="#00d2ff" />
    ),
    rotate: -4,
  },
];

const backRow = [
  {
    name: "Premiere Pro",
    render: (
      <AdobeCard letters="Pr" bg="#001c22" border="#00e5ff" textColor="#00e5ff" />
    ),
    rotate: -7,
  },
  {
    name: "Figma",
    render: <FigmaIcon />,
    rotate: 5,
  },
  {
    name: "React.js",
    render: <ReactIcon />,
    rotate: -4,
  },
  {
    name: "Python",
    render: <PythonIcon />,
    rotate: 6,
  },
  {
    name: "After Effects",
    render: (
      <AdobeCard letters="Ae" bg="#18002a" border="#d696ff" textColor="#d696ff" />
    ),
    rotate: -5,
  },
];

const rowVariants = (delay) => ({
  hidden: {},
  visible: { transition: { staggerChildren: 0.09, delayChildren: delay } },
});

const toolVariants = {
  hidden: { opacity: 0, y: -260, rotate: 0 },
  visible: (rotate) => ({
    opacity: 1,
    y: 0,
    rotate,
    transition: { type: "spring", stiffness: 110, damping: 14 },
  }),
};

const ToolRow = ({ tools, delay, className = "" }) => (
  <motion.div
    variants={rowVariants(delay)}
    className={`relative flex justify-center gap-1.5 sm:gap-3 ${className}`}
  >
    {tools.map((tool) => (
      <motion.div
        key={tool.name}
        title={tool.name}
        custom={tool.rotate}
        variants={toolVariants}
        whileHover={{ y: -10 }}
        className="w-12 h-12 sm:w-[72px] sm:h-[72px] lg:w-14 lg:h-14 xl:w-[72px] xl:h-[72px] 2xl:w-20 2xl:h-20 shrink-0 bg-white border border-slate-200/80 rounded-xl sm:rounded-2xl flex items-center justify-center shadow-[0_8px_20px_-6px_rgba(18,4,2,0.18)]"
      >
        <div className="scale-[0.68] sm:scale-100 lg:scale-[0.8] xl:scale-100">{tool.render}</div>
      </motion.div>
    ))}
  </motion.div>
);

export default function AcademyBucket() {
  return (
    <MotionConfig reducedMotion="user">
      <section className="relative overflow-hidden bg-[#fafaf9] border-t border-slate-200/80 py-20 lg:py-32">
        <div className="w-[92%] md:w-[90%] mx-auto grid lg:grid-cols-2 gap-x-12 gap-y-14 items-center">
          {/* Message */}
          <motion.div
            initial={{ opacity: 0, y: 25 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, margin: "-80px" }}
            transition={{ type: "spring", stiffness: 80, damping: 16 }}
            className="max-w-2xl"
          >
            <h2 className="text-[32px] sm:text-5xl lg:text-[38px] xl:text-5xl 2xl:text-[56px] font-black text-[#0f1424] tracking-[-0.03em] leading-[1.1]">
                <span className="block">The World Is Changing.</span>{" "}
                <span className="block text-[#f41f11]">
                  Your Skills Should Too.
                </span>
              </h2>
              <p className="text-[16px] sm:text-[18px] text-slate-600 leading-[1.75] mt-6 max-w-xl">
                AI is changing the way many industries work. For students and
                professionals, the opportunity is not simply to learn another tool —
                it is to build a strong professional skill and understand how new
                technology can help put that skill to work.
              </p>
              <p className="mt-8 border-l-4 border-[#f41f11] pl-5 text-[18px] sm:text-[21px] font-bold text-[#0f1424] leading-[1.5]">
                <span className="block">Learn the profession.</span>{" "}
                <span className="block">Understand the tools.</span>{" "}
                <span className="block">Know how to adapt.</span>
              </p>
          </motion.div>

          {/* Tools drop into the box and stay there */}
          <motion.div
            initial="hidden"
            whileInView="visible"
            viewport={{ once: true, amount: 0.4 }}
            className="relative w-full max-w-[560px] 2xl:max-w-[640px] mx-auto"
          >
            {/* Inside of the box, behind the tools */}
            <div className="absolute inset-x-3 bottom-4 h-[250px] sm:h-[300px] rounded-[32px] bg-[#f41f11]/10 border border-[#f41f11]/15" />

            <ToolRow tools={backRow} delay={0.75} />
            <ToolRow tools={frontRow} delay={0.1} className="mt-2 sm:mt-3" />

            {/* Front of the box, covering the bottom edge of the front row */}
            <div className="relative z-10 -mt-1 sm:-mt-2 lg:-mt-1 xl:-mt-2 bg-white border border-slate-200/80 rounded-[32px] shadow-[0_24px_60px_-12px_rgba(18,4,2,0.14)] flex flex-col items-center px-6 py-9 sm:py-11 text-center">
              <div className="w-14 h-14 rounded-2xl bg-[#f41f11]/10 border border-[#f41f11]/20 flex items-center justify-center text-[#f41f11] mb-4">
                <GraduationCap className="w-7 h-7 stroke-[1.8]" />
              </div>
              <span className="text-[13px] font-bold text-[#f41f11]">
                Jetnetix Academy
              </span>
              <h3 className="text-[22px] sm:text-[26px] font-black text-[#0f1424] tracking-tight mt-1">
                Your Courses
              </h3>
              <p className="text-[14px] sm:text-[15px] text-slate-500 font-medium mt-2 max-w-[340px] leading-relaxed">
                Learn, Build & Deliver with tools verified by global industry
                agencies.
              </p>
            </div>
          </motion.div>
        </div>
      </section>
    </MotionConfig>
  );
}
