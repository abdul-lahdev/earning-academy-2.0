"use client";
import Image from "next/image";
import { motion, MotionConfig } from "framer-motion";

const pillars = [
    {
        title: "Professional Skill",
        text: "Build a strong foundation in your chosen profession. Understand its concepts, tools, techniques, workflows and quality standards.",
        image: "/images/home/jetnetixLife3.webp",
        position: "object-[50%_66%]",
    },
    {
        title: "AI-Powered Execution",
        text: "Learn how to use AI to support research, creation, analysis, problem-solving, automation and productivity within your profession. Develop the judgement to review and validate AI outputs.",
        image: "/images/home/jetnetixLife12.webp",
        position: "object-[50%_58%]",
    },
    {
        title: "Earning & Business Opportunities",
        text: "Understand how your skills are used in the market. Explore professional services, project delivery, portfolios, pricing, client opportunities, freelancing and business pathways.",
        image: "/images/home/jetnetixLife7.webp",
        position: "object-[50%_60%]",
    },
];

export default function PillarsSection() {
    return (
        <MotionConfig reducedMotion="user">
            <section className="bg-[#0f1424] text-white py-20 lg:py-28">
                <div className="w-[92%] md:w-[90%] mx-auto">
                    <h2 className="text-balance text-[34px] sm:text-[46px] xl:text-[56px] font-black tracking-[-0.03em] leading-[1.08]">
                        More Than Learning a Profession
                    </h2>
                    <p className="mt-4 text-[20px] sm:text-[24px] font-bold text-[#ff4437]">
                        Our Three-Pillar Learning Approach
                    </p>

                    <ol className="mt-10 lg:mt-14 grid lg:grid-cols-3 gap-5">
                        {pillars.map((p, i) => (
                            <motion.li
                                key={p.title}
                                initial={{ opacity: 0, y: 48 }}
                                whileInView={{ opacity: 1, y: 0 }}
                                viewport={{ once: true, amount: 0.2 }}
                                transition={{ delay: i * 0.12, duration: 0.7, ease: [0.22, 1, 0.36, 1] }}
                                className="flex flex-col rounded-3xl overflow-hidden bg-white text-[#0f1424]"
                            >
                                <div className="relative aspect-[4/3]">
                                    <Image
                                        src={p.image}
                                        alt=""
                                        fill
                                        sizes="(min-width: 1024px) 31vw, 92vw"
                                        className={`object-cover ${p.position}`}
                                    />
                                </div>
                                <div className="flex-1 border-t-[6px] border-[#dc1a0e] px-6 xl:px-8 pt-7 pb-8 xl:pb-9">
                                    <p className="text-[18px] font-extrabold text-[#dc1a0e]">0{i + 1}</p>
                                    <h3 className="mt-1.5 text-balance text-[25px] xl:text-[29px] font-black tracking-[-0.03em] leading-[1.15]">
                                        {p.title}
                                    </h3>
                                    <p className="mt-3 text-[16px] text-slate-600 leading-[1.65]">{p.text}</p>
                                </div>
                            </motion.li>
                        ))}
                    </ol>
                </div>
            </section>
        </MotionConfig>
    );
}
