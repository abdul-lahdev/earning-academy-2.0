"use client";
import Image from "next/image";
import { MapPin } from "lucide-react";
import { motion, MotionConfig } from "framer-motion";

const features = [
  {
    title: "Face-to-face instruction",
    src: "/images/lifeAtJetnetix/liftAtJetnetix18.webp",
    alt: "An instructor writing on a whiteboard in front of a full table",
  },
  {
    title: "Guided hands-on practice",
    src: "/images/home/jetnetixLife8.webp",
    alt: "One person guiding another who is working on a laptop",
  },
  {
    title: "Project work and feedback",
    src: "/images/lifeAtJetnetix/liftAtJetnetix15.webp",
    alt: "Three people reviewing work together on one laptop",
  },
  {
    title: "In-person support and peer learning",
    src: "/images/lifeAtJetnetix/liftAtJetnetix16.webp",
    alt: "A group in discussion around a large table",
  },
];

const groupVariants = {
  hidden: {},
  visible: { transition: { staggerChildren: 0.12 } },
};

const itemVariants = {
  hidden: { opacity: 0, y: 25 },
  visible: {
    opacity: 1,
    y: 0,
    transition: { type: "spring", stiffness: 80, damping: 17 },
  },
};

const reveal = {
  variants: groupVariants,
  initial: "hidden",
  whileInView: "visible",
  viewport: { once: true, amount: 0.2 },
};

export default function OnSiteSection() {
  return (
    <MotionConfig reducedMotion="user">
      <section
        id="learning-experience"
        className="bg-white py-20 lg:py-28 overflow-hidden">
        <div className="w-[92%] md:w-[90%] mx-auto">
          <motion.div
            {...reveal}
            className="grid lg:grid-cols-2 gap-x-12 xl:gap-x-20 gap-y-6 lg:items-end"
          >
            <motion.h2
              variants={itemVariants}
              className="text-[34px] sm:text-[52px] lg:text-[42px] xl:text-[56px] 2xl:text-[64px] font-black text-[#0f1424] tracking-[-0.03em] leading-[1.08]"
            >
              <span className="block">Physical Training.</span>{" "}
              <span className="block">Real People.</span>{" "}
              <span className="block text-[#f41f11]">
                Practical Experience.
              </span>
            </motion.h2>
            <motion.p
              variants={itemVariants}
              className="text-[16px] sm:text-[18px] text-slate-600 leading-[1.75] max-w-2xl"
            >
              Learn in person at The Earning Academy premises in Karachi. Work
              directly with instructors, take part in guided exercises, build
              practical projects and learn alongside other aspiring
              professionals.
            </motion.p>
          </motion.div>

          <motion.ul
            {...reveal}
            className="mt-12 lg:mt-16 grid grid-cols-2 lg:grid-cols-4 gap-x-3 sm:gap-x-5 gap-y-8"
          >
            {features.map((feature) => (
              <motion.li key={feature.title} variants={itemVariants}>
                <div className="relative aspect-[4/5] rounded-[20px] sm:rounded-[28px] overflow-hidden bg-slate-100">
                  <Image
                    src={feature.src}
                    alt={feature.alt}
                    fill
                    sizes="(min-width: 1024px) 23vw, 46vw"
                    className="object-cover"
                  />
                </div>
                <h3 className="mt-4 text-[16px] sm:text-[20px] font-bold text-[#0f1424] tracking-[-0.01em] leading-[1.3]">
                  {feature.title}
                </h3>
              </motion.li>
            ))}
          </motion.ul>

          <motion.div
            {...reveal}
            className="mt-12 lg:mt-16"
          >
            <motion.div
              variants={itemVariants}
              className="flex flex-col sm:flex-row sm:items-center gap-4 sm:gap-6 rounded-[20px] sm:rounded-[28px] bg-[#dc1a0e] text-white px-6 py-7 sm:px-10 sm:py-9"
            >
              <MapPin className="w-9 h-9 sm:w-11 sm:h-11 shrink-0 stroke-[1.9]" />
              <p className="text-[21px] sm:text-[26px] xl:text-[32px] font-black tracking-[-0.02em] leading-[1.25]">
                <span className="block">
                  All training is 100% physical / on-site.
                </span>{" "}
                <span className="block">Online batches are not offered.</span>
              </p>
            </motion.div>
          </motion.div>
        </div>
      </section>
    </MotionConfig>
  );
}
