"use client";
import Image from "next/image";
import Link from "next/link";
import { ArrowUpRight, MapPin } from "lucide-react";
import { motion, MotionConfig } from "framer-motion";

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

export default function NextChapterSection() {
  return (
    <MotionConfig reducedMotion="user">
      <section className="relative bg-[#0f1424] text-white overflow-hidden">
        <div className="w-[92%] md:w-[90%] mx-auto">
          <motion.div
            variants={groupVariants}
            initial="hidden"
            whileInView="visible"
            viewport={{ once: true, amount: 0.25 }}
            className="lg:w-[56%] py-20 lg:py-32 lg:pr-12"
          >
            <motion.h2
              variants={itemVariants}
              className="text-[36px] sm:text-[56px] lg:text-[46px] xl:text-[62px] 2xl:text-[74px] font-black tracking-[-0.03em] leading-[1.06] text-balance"
            >
              Your Next Chapter Starts With{" "}
              <span className="text-[#ff4437]">What You Choose to Learn.</span>
            </motion.h2>

            <motion.p
              variants={itemVariants}
              className="mt-6 text-[17px] sm:text-[20px] text-slate-300 leading-[1.7] max-w-xl"
            >
              Explore the training tracks, ask about upcoming on-site batches
              or arrange a visit to The Earning Academy in Karachi.
            </motion.p>

            <motion.div
              variants={itemVariants}
              className="mt-10 flex flex-col sm:flex-row sm:flex-wrap sm:items-center gap-4"
            >
              <Link
                href="#training-tracks"
                className="inline-flex items-center justify-center gap-2 bg-[#f41f11] hover:bg-[#d91a0e] px-7 py-4 rounded-2xl text-[16px] font-bold transition-colors duration-300"
              >
                Explore Trainings
                <ArrowUpRight className="w-4.5 h-4.5 stroke-[2.5]" />
              </Link>
              <Link
                href="/contact"
                className="inline-flex items-center justify-center bg-white hover:bg-slate-200 text-[#0f1424] px-7 py-4 rounded-2xl text-[16px] font-bold transition-colors duration-300"
              >
                Enquire About Admissions
              </Link>
              <Link
                href="/contact#location"
                className="inline-flex items-center justify-center gap-2 px-3 py-4 text-[16px] font-bold underline decoration-white/40 decoration-2 underline-offset-[6px] hover:decoration-[#ff4437] transition-colors duration-300"
              >
                <MapPin className="w-4.5 h-4.5" />
                Plan a Visit
              </Link>
            </motion.div>
          </motion.div>
        </div>

        {/* Runs to the right edge of the screen on desktop, below the copy on smaller screens */}
        <div className="relative aspect-[4/3] sm:aspect-[16/9] lg:aspect-auto lg:absolute lg:inset-y-0 lg:right-0 lg:w-[40%]">
          <Image
            src="/images/home/jetnetixLife13.webp"
            alt="A learner with headphones working on a laptop with a notebook beside it"
            fill
            sizes="(min-width: 1024px) 40vw, 100vw"
            className="object-cover object-[50%_70%]"
          />
        </div>
      </section>
    </MotionConfig>
  );
}
