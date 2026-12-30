"use client";
import Image from "next/image";
import {
  BriefcaseBusiness,
  Compass,
  GraduationCap,
  Laptop,
  Rocket,
} from "lucide-react";
import { motion, MotionConfig } from "framer-motion";

const audiences = [
  {
    icon: GraduationCap,
    title: "Students and fresh graduates",
    text: "Build practical skills and explore professional directions.",
    dark: true,
  },
  {
    icon: Compass,
    title: "Career explorers",
    text: "Develop a marketable discipline and understand possible pathways.",
  },
  {
    icon: Laptop,
    title: "Aspiring freelancers",
    text: "Learn how professional services are delivered and presented to clients.",
  },
  {
    icon: BriefcaseBusiness,
    title: "Working professionals",
    text: "Strengthen existing capabilities and adapt to changing workflows.",
    dark: true,
  },
  {
    icon: Rocket,
    title: "Aspiring entrepreneurs",
    text: "Understand how a professional skill can become a service or business.",
  },
];

const itemVariants = {
  hidden: { opacity: 0, y: 25 },
  visible: {
    opacity: 1,
    y: 0,
    transition: { type: "spring", stiffness: 80, damping: 17 },
  },
};

const reveal = {
  variants: itemVariants,
  initial: "hidden",
  whileInView: "visible",
  viewport: { once: true, amount: 0.15 },
};

function AudienceTile({ icon: Icon, title, text, dark }) {
  return (
    <li
      className={`flex flex-col justify-between gap-12 lg:gap-16 p-7 sm:p-9 xl:p-11 ${
        dark ? "bg-[#0f1424] text-white" : "bg-[#f1f1ef] text-[#0f1424]"
      }`}
    >
      <Icon
        className={`w-10 h-10 xl:w-12 xl:h-12 stroke-[1.7] ${
          dark ? "text-[#ff4437]" : "text-[#f41f11]"
        }`}
      />
      <div>
        <h3 className="text-[24px] xl:text-[30px] font-black tracking-[-0.02em] leading-[1.15] text-balance">
          {title}
        </h3>
        <p
          className={`mt-3 text-[16px] xl:text-[18px] leading-[1.65] max-w-sm ${
            dark ? "text-slate-300" : "text-slate-600"
          }`}
        >
          {text}
        </p>
      </div>
    </li>
  );
}

export default function AudienceSection() {
  return (
    <MotionConfig reducedMotion="user">
      <section className="bg-white py-20 lg:py-28 overflow-hidden">
        <div className="w-[92%] md:w-[90%] mx-auto">
          <motion.h2
            {...reveal}
            className="text-[34px] sm:text-[52px] xl:text-[60px] 2xl:text-[68px] font-black text-[#0f1424] tracking-[-0.03em] leading-[1.08]"
          >
            <span className="block">Built for People</span>{" "}
            <span className="block text-[#f41f11]">Ready to Move Forward.</span>
          </motion.h2>

          <motion.ul
            {...reveal}
            className="mt-12 lg:mt-16 grid sm:grid-cols-2 lg:grid-cols-3 rounded-[28px] overflow-hidden"
          >
            {audiences.slice(0, 2).map((audience) => (
              <AudienceTile key={audience.title} {...audience} />
            ))}
            <li className="relative min-h-[260px]">
              <Image
                src="/images/lifeAtJetnetix/liftAtJetnetix11.webp"
                alt="Three people working on laptops together at the Jetnetix office"
                fill
                sizes="(min-width: 1024px) 30vw, (min-width: 640px) 45vw, 92vw"
                className="object-cover"
              />
            </li>
            {audiences.slice(2).map((audience) => (
              <AudienceTile key={audience.title} {...audience} />
            ))}
          </motion.ul>
        </div>
      </section>
    </MotionConfig>
  );
}
