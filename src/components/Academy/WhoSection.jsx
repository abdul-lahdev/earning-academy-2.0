"use client";
import { motion, MotionConfig } from "framer-motion";
import { CodeXml, GraduationCap, Lightbulb, PenTool, TrendingUp } from "lucide-react";

// One icon per badge, in the order the audience is listed in coursesData.js
const icons = [GraduationCap, CodeXml, PenTool, TrendingUp, Lightbulb];

export default function WhoSection({ audience }) {
    return (
        <MotionConfig reducedMotion="user">
            <section className="bg-[#0f1424] text-white pt-20 lg:pt-28 pb-24 lg:pb-32 overflow-hidden">
                <div className="w-[92%] md:w-[90%] mx-auto">
                    <h2 className="text-balance text-[34px] sm:text-[46px] xl:text-[56px] font-black tracking-[-0.03em] leading-[1.08]">
                        Who Should Consider <span className="text-[#ff4437]">This Training?</span>
                    </h2>

                    {/* Student ID badges hanging from a rail */}
                    <div className="mt-12 lg:mt-16">
                        <div aria-hidden="true" className="hidden lg:block h-1.5 rounded-full bg-white/20" />
                        <motion.ul
                            initial="hidden"
                            whileInView="visible"
                            viewport={{ once: true, amount: 0.2 }}
                            transition={{ staggerChildren: 0.1 }}
                            className="flex flex-wrap justify-center lg:flex-nowrap gap-x-4 xl:gap-x-6 gap-y-8"
                        >
                            {audience.map((who, i) => {
                                const Icon = icons[i % icons.length];
                                return (
                                    <motion.li
                                        key={who}
                                        variants={{
                                            hidden: { opacity: 0, rotate: i % 2 ? 9 : -9 },
                                            visible: {
                                                opacity: 1,
                                                rotate: 0,
                                                transition: {
                                                    rotate: { type: "spring", stiffness: 70, damping: 6 },
                                                    opacity: { duration: 0.3 },
                                                },
                                            },
                                        }}
                                        className={`flex flex-col w-[calc(50%-0.5rem)] sm:w-[calc(33.333%-0.75rem)] lg:w-auto lg:flex-1 origin-top ${
                                            i % 2 ? "lg:[--strap:112px]" : "lg:[--strap:64px]"
                                        } [--strap:36px]`}
                                    >
                                        <span aria-hidden="true" className="mx-auto w-6 h-[var(--strap)] bg-[#dc1a0e]" />
                                        <span aria-hidden="true" className="relative z-10 mx-auto -mb-3 w-10 h-6 rounded-md bg-[#c9ced9]" />
                                        <div className="flex-1 lg:flex-none lg:min-h-[270px] xl:min-h-[290px] 2xl:min-h-[370px] flex flex-col items-center rounded-2xl bg-white px-4 xl:px-6 pt-8 2xl:pt-12 pb-7 text-center">
                                            <span className="flex items-center justify-center w-16 h-16 xl:w-20 xl:h-20 2xl:w-28 2xl:h-28 rounded-full bg-[#fde8e6] text-[#dc1a0e]">
                                                <Icon className="w-8 h-8 xl:w-10 xl:h-10 2xl:w-14 2xl:h-14" strokeWidth={1.75} />
                                            </span>
                                            <p className="mt-5 text-balance text-[16px] sm:text-[17px] xl:text-[19px] 2xl:text-[23px] font-extrabold text-[#0f1424] tracking-[-0.01em] leading-[1.3]">
                                                {who}
                                            </p>
                                        </div>
                                    </motion.li>
                                );
                            })}
                        </motion.ul>
                    </div>
                </div>
            </section>
        </MotionConfig>
    );
}
