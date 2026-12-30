"use client";
import Image from "next/image";
import { BriefcaseBusiness, Compass, Hammer, LifeBuoy } from "lucide-react";
import { motion, MotionConfig } from "framer-motion";

const highlights = [
  {
    icon: Compass,
    title: "Clear direction",
    text: "1-on-1 mentorship with senior developers",
  },
  {
    icon: Hammer,
    title: "Practical learning",
    text: "Project-based syllabus built on active agency codebases",
  },
  {
    icon: BriefcaseBusiness,
    title: "Internships for top students",
    text: "Selected high performers can intern at Jetnetix Solutions",
  },
  {
    icon: LifeBuoy,
    title: "Support after you graduate",
    text: "Continued guidance and earning pathways",
  },
];

const photos = [
  {
    src: "/images/home/jetnetixLife3.webp",
    alt: "A trainer presenting at a screen to a group at Jetnetix",
    className: "row-span-2",
  },
  {
    src: "/images/home/jetnetixLife12.webp",
    alt: "A senior team member guiding a colleague at a laptop",
    className: "",
  },
  {
    src: "/images/home/jetnetixLife6.webp",
    alt: "Team members working on laptops in the Jetnetix office",
    className: "",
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
    transition: { type: "spring", stiffness: 80, damping: 16 },
  },
};

export default function IntroSection() {
  return (
    <MotionConfig reducedMotion="user">
      <section className="bg-white py-20 lg:py-28 overflow-hidden">
        <div className="w-[92%] md:w-[90%] mx-auto grid lg:grid-cols-2 gap-12 xl:gap-20 items-center">
          {/* Photos */}
          <motion.div
            variants={groupVariants}
            initial="hidden"
            whileInView="visible"
            viewport={{ once: true, amount: 0.25 }}
            className="order-last lg:order-first grid grid-cols-2 grid-rows-2 gap-3 sm:gap-4 h-[420px] sm:h-[560px] xl:h-[620px]"
          >
            {photos.map((photo) => (
              <motion.div
                key={photo.src}
                variants={itemVariants}
                className={`relative overflow-hidden rounded-[20px] sm:rounded-[28px] bg-slate-100 ${photo.className}`}
              >
                <Image
                  src={photo.src}
                  alt={photo.alt}
                  fill
                  sizes="(min-width: 1024px) 24vw, 46vw"
                  className="object-cover"
                />
              </motion.div>
            ))}
          </motion.div>

          {/* Copy */}
          <motion.div
            variants={groupVariants}
            initial="hidden"
            whileInView="visible"
            viewport={{ once: true, amount: 0.25 }}
          >
            <motion.h2
              variants={itemVariants}
              className="text-[32px] sm:text-5xl lg:text-[38px] xl:text-5xl 2xl:text-[56px] font-black text-[#0f1424] tracking-[-0.03em] leading-[1.1]"
            >
              <span className="block">What is The</span>{" "}
              <span className="block text-[#f41f11]">Earning Academy?</span>
            </motion.h2>

            <motion.p
              variants={itemVariants}
              className="text-[16px] sm:text-[18px] text-slate-600 leading-[1.75] mt-6 max-w-2xl"
            >
              The Earning Academy of Jetnetix is a training platform that helps
              students find a clear direction and build skills the market needs.
              Many students aren&apos;t sure what to learn next or where to
              start.
            </motion.p>

            <motion.p
              variants={itemVariants}
              className="text-[16px] sm:text-[18px] text-slate-600 leading-[1.75] mt-4 max-w-2xl"
            >
              We offer practical, up-to-date training connected to your own
              field, so you learn to work with AI instead of worrying about it.
              Our mission is to help young people{" "}
              <strong className="font-bold text-[#0f1424]">
                Learn, Earn &amp; Succeed
              </strong>
              .
            </motion.p>

            <motion.ul
              variants={groupVariants}
              className="mt-10 grid sm:grid-cols-2 gap-x-8 gap-y-7 border-t border-slate-200 pt-9"
            >
              {highlights.map(({ icon: Icon, title, text }) => (
                <motion.li
                  key={title}
                  variants={itemVariants}
                  className="flex items-start gap-3.5"
                >
                  <Icon className="w-6 h-6 mt-0.5 shrink-0 text-[#f41f11] stroke-[1.9]" />
                  <div>
                    <h3 className="text-[17px] font-bold text-[#0f1424] leading-snug">
                      {title}
                    </h3>
                    <p className="text-[15px] text-slate-600 leading-relaxed mt-1">
                      {text}
                    </p>
                  </div>
                </motion.li>
              ))}
            </motion.ul>
          </motion.div>
        </div>
      </section>
    </MotionConfig>
  );
}
