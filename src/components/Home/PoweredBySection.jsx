"use client";
import Image from "next/image";
import { motion, MotionConfig } from "framer-motion";

const brands = [
  {
    logo: "/logo/earning-academy-logo-2.webp",
    alt: "Earning Academy",
    width: 1000,
    height: 427,
    logoClass: "h-14 xl:h-16",
    line: "The Earning Academy develops talent.",
  },
  {
    logo: "/JetnetixSolution2.svg",
    alt: "Jetnetix AI & Software Solutions",
    width: 169,
    height: 36,
    logoClass: "h-9 xl:h-10",
    line: "Jetnetix brings the industry experience.",
  },
];

const reveal = {
  initial: { opacity: 0, y: 25 },
  whileInView: { opacity: 1, y: 0 },
  viewport: { once: true, amount: 0.2 },
  transition: { type: "spring", stiffness: 80, damping: 17 },
};

export default function PoweredBySection() {
  return (
    <MotionConfig reducedMotion="user">
      <section className="bg-[#0f1424] py-20 lg:py-28 overflow-hidden">
        <div className="w-[92%] md:w-[90%] mx-auto">
          <motion.div
            {...reveal}
            className="grid lg:grid-cols-2 gap-x-12 xl:gap-x-20 gap-y-6 xl:items-end"
          >
            <h2 className="text-[34px] sm:text-[52px] lg:text-[42px] xl:text-[56px] 2xl:text-[64px] font-black text-white tracking-[-0.03em] leading-[1.08] text-balance">
              Learn From People Who{" "}
              <span className="text-[#ff4437]">
                Build, Design, Market and Sell.
              </span>
            </h2>
            <p className="text-[16px] sm:text-[18px] text-slate-300 leading-[1.75] max-w-2xl">
              The Earning Academy is powered by Jetnetix Solutions, an AI &amp;
              Software Solutions company. Jetnetix teams work across software
              development, product and UI/UX design, digital marketing, sales
              and business development. This connection brings practical
              industry workflows, professional expectations and real project
              experience into the learning environment.
            </p>
          </motion.div>

          <motion.div
            {...reveal}
            className="relative mt-12 lg:mt-16 aspect-[4/3] sm:aspect-[16/9] lg:aspect-[21/9] w-full max-h-[620px] rounded-[20px] sm:rounded-[28px] overflow-hidden bg-white/5"
          >
            <Image
              src="/images/home/jetnetixLife7.webp"
              alt="Three Jetnetix team members in discussion around a table with laptops"
              fill
              sizes="(min-width: 768px) 90vw, 92vw"
              className="object-cover object-[50%_35%]"
            />
          </motion.div>

          <motion.div
            {...reveal}
            className="mt-10 lg:mt-14 grid md:grid-cols-2 gap-y-10"
          >
            {brands.map((brand) => (
              <div
                key={brand.alt}
                className="md:first:pr-10 md:last:pl-10 xl:last:pl-16 md:last:border-l md:last:border-white/20"
              >
                <div className="inline-flex h-20 xl:h-24 items-center rounded-2xl bg-white px-6">
                  <Image
                    src={brand.logo}
                    alt={brand.alt}
                    width={brand.width}
                    height={brand.height}
                    className={`w-auto ${brand.logoClass}`}
                  />
                </div>
                <p className="mt-5 text-[21px] sm:text-[24px] xl:text-[30px] font-bold text-white tracking-[-0.02em] leading-[1.25]">
                  {brand.line}
                </p>
              </div>
            ))}
          </motion.div>
        </div>
      </section>
    </MotionConfig>
  );
}
