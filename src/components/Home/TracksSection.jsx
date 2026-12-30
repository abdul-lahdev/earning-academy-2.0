"use client";
import Link from "next/link";
import { ArrowRight, ArrowUpRight } from "lucide-react";
import { motion, MotionConfig } from "framer-motion";

// Tracks with an `href` link to their course page.
// Sales & AI has no course page yet: add its `href` once there is one.
const tracks = [
  {
    name: "Code",
    href: "/courses/code-ai",
    trainings: [
      "AI-Powered Web Design & Frontend Development",
      "AI-Powered Web Development",
      "AI-Powered Application & SaaS Development",
    ],
  },
  {
    name: "Design",
    href: "/courses/design-ai",
    trainings: [
      "Graphic Design & Creative AI",
      "UI/UX & Product Design",
      "Web & Digital Experience Design",
    ],
  },
  {
    name: "Marketing",
    href: "/courses/marketing-ai",
    trainings: [
      "SEO & Organic Growth",
      "Advanced SEO & Content Marketing",
      "Paid Advertising & Performance Marketing",
    ],
  },
  {
    name: "Sales",
    trainings: [
      "B2B Prospecting & Lead Generation",
      "Freelancing Platforms & Multichannel Sales",
      "Sales Conversion, Proposals & Business Automation",
    ],
  },
];

const rowVariants = {
  hidden: { opacity: 0, y: 25 },
  visible: {
    opacity: 1,
    y: 0,
    transition: { type: "spring", stiffness: 80, damping: 17 },
  },
};

function TrackName({ name }) {
  return (
    <>
      {name} <span className="text-[#f41f11]">&amp; AI</span>
    </>
  );
}

export default function TracksSection() {
  return (
    <MotionConfig reducedMotion="user">
      <section
        id="training-tracks"
        className="bg-white py-20 lg:py-28 overflow-hidden"
      >
        <div className="w-[92%] md:w-[90%] mx-auto">
          <h2 className="text-[20px] sm:text-[24px] font-bold text-slate-600 mb-8 lg:mb-10">
            Training Tracks
          </h2>

          <div className="border-b border-slate-200">
            {tracks.map((track) => (
              <motion.div
                key={track.name}
                variants={rowVariants}
                initial="hidden"
                whileInView="visible"
                viewport={{ once: true, amount: 0.3 }}
                className="grid lg:grid-cols-[5fr_8fr] gap-x-10 gap-y-6 lg:items-center border-t border-slate-200 py-9 lg:py-12"
              >
                <h3 className="text-[36px] sm:text-[48px] lg:text-[38px] xl:text-[52px] 2xl:text-[64px] font-black text-[#0f1424] tracking-[-0.03em] leading-[1.05]">
                  {track.href ? (
                    <Link
                      href={track.href}
                      className="group inline-flex items-center gap-3"
                    >
                      <span>
                        <TrackName name={track.name} />
                      </span>
                      <ArrowUpRight className="w-7 h-7 xl:w-9 xl:h-9 shrink-0 text-slate-400 stroke-[2.2] transition-all duration-300 group-hover:text-[#f41f11] group-hover:translate-x-1 group-hover:-translate-y-1" />
                    </Link>
                  ) : (
                    <TrackName name={track.name} />
                  )}
                </h3>

                <ul className="grid sm:grid-cols-3 gap-x-8 gap-y-4">
                  {track.trainings.map((training) => (
                    <li
                      key={training}
                      className="border-l-[3px] border-[#f41f11] pl-4 text-[17px] sm:text-[16px] xl:text-[18px] font-bold text-[#0f1424] leading-[1.4]"
                    >
                      {training}
                    </li>
                  ))}
                </ul>
              </motion.div>
            ))}
          </div>

          <div className="mt-12 lg:mt-14">
            <Link
              href="/upcoming-batches"
              className="group inline-flex w-full sm:w-auto items-center justify-center gap-2.5 bg-[#f41f11] hover:bg-[#d91a0e] text-white px-8 py-4 rounded-2xl text-[16px] font-bold shadow-[0_10px_30px_-8px_rgba(244,31,17,0.6)] transition-colors duration-300"
            >
              View All Trainings
              <ArrowRight className="w-4.5 h-4.5 stroke-[2.5] transition-transform duration-300 group-hover:translate-x-1" />
            </Link>
          </div>
        </div>
      </section>
    </MotionConfig>
  );
}
