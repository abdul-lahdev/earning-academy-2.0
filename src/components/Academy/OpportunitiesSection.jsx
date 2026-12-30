"use client";
import { motion, MotionConfig } from "framer-motion";
import { BriefcaseBusiness, Handshake, Info, Rocket } from "lucide-react";

export default function OpportunitiesSection({ opportunities }) {
    const paths = [
        { title: "Employment", Icon: BriefcaseBusiness, items: opportunities.employment },
        { title: "Freelancing & Client Projects", Icon: Handshake, items: opportunities.freelancing },
        { title: "Business & Entrepreneurship", Icon: Rocket, items: opportunities.business },
    ];

    return (
        <MotionConfig reducedMotion="user">
            <section className="bg-white py-20 lg:py-28">
                <div className="w-[92%] md:w-[90%] mx-auto">
                    <h2 className="text-balance text-[34px] sm:text-[46px] xl:text-[56px] font-black text-[#0f1424] tracking-[-0.03em] leading-[1.08]">
                        Where Can This Training Take You?
                    </h2>
                    <p className="mt-4 text-[20px] sm:text-[24px] font-bold text-[#dc1a0e] leading-[1.35]">
                        Turn Your Skills Into Professional Opportunities.
                    </p>

                    <div className="mt-10 lg:mt-14 border-t-2 border-[#0f1424]">
                        {paths.map(({ title, Icon, items }) => (
                            <motion.div
                                key={title}
                                initial={{ opacity: 0, y: 28 }}
                                whileInView={{ opacity: 1, y: 0 }}
                                viewport={{ once: true, amount: 0.3 }}
                                transition={{ duration: 0.6, ease: [0.22, 1, 0.36, 1] }}
                                className="grid lg:grid-cols-[1fr_1.5fr] gap-x-12 gap-y-6 py-9 lg:py-12 border-b border-slate-300"
                            >
                                <div className="flex items-start gap-4 sm:gap-5">
                                    <span className="flex items-center justify-center w-12 h-12 sm:w-14 sm:h-14 shrink-0 rounded-2xl bg-[#dc1a0e] text-white">
                                        <Icon className="w-6 h-6 sm:w-7 sm:h-7" />
                                    </span>
                                    <h3 className="text-balance text-[25px] sm:text-[30px] xl:text-[34px] font-black text-[#0f1424] tracking-[-0.03em] leading-[1.15] pt-1.5">
                                        {title}
                                    </h3>
                                </div>
                                <ul className="grid sm:grid-cols-2 gap-x-10 gap-y-3.5 sm:gap-y-5 content-center">
                                    {items.map((item) => (
                                        <li
                                            key={item}
                                            className="flex gap-3 text-[17px] sm:text-[19px] font-semibold text-[#0f1424] leading-[1.4]"
                                        >
                                            <span aria-hidden="true" className="mt-[9px] sm:mt-[11px] w-1.5 h-1.5 rounded-full bg-[#dc1a0e] shrink-0" />
                                            {item}
                                        </li>
                                    ))}
                                </ul>
                            </motion.div>
                        ))}
                    </div>

                    <div className="mt-10 flex gap-4 rounded-2xl bg-[#f1f1ef] p-5 sm:p-7">
                        <Info className="w-6 h-6 mt-0.5 shrink-0 text-[#0f1424]" />
                        <p className="text-[16px] sm:text-[17px] text-slate-700 leading-[1.65]">
                            Your progress and opportunities depend on your ability, practice, portfolio, performance and
                            market demand.{" "}
                            <strong className="font-bold text-[#0f1424]">
                                Training does not guarantee employment, clients or income.
                            </strong>
                        </p>
                    </div>
                </div>
            </section>
        </MotionConfig>
    );
}
