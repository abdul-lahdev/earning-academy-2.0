"use client";
import { motion, MotionConfig } from "framer-motion";
import { Trophy } from "lucide-react";

const pad = (n) => String(n).padStart(2, "0");

export default function ModulesSection({ modules }) {
    return (
        <MotionConfig reducedMotion="user">
            <section className="bg-white pt-16 lg:pt-20 pb-20 lg:pb-28">
                <div className="w-[92%] md:w-[90%] mx-auto">
                    <h2 className="text-[32px] sm:text-[42px] xl:text-[50px] font-black text-[#0f1424] tracking-[-0.03em] leading-[1.1]">
                        Three Focused Modules.{" "}
                        <span className="block text-[#f41f11]">One Complete Professional Track.</span>
                    </h2>
                    <p className="mt-5 max-w-3xl text-[16px] sm:text-[18px] text-slate-600 leading-[1.7]">
                        This professional track is divided into three focused, one-month modules. Each module builds on
                        the previous one, taking you from foundational knowledge to practical application and a larger
                        professional project.
                    </p>

                    <div className="mt-10 lg:mt-14 space-y-6 lg:space-y-8">
                        {modules.map((m, i) => (
                            <motion.article
                                key={m.name}
                                initial={{ opacity: 0, y: 32 }}
                                whileInView={{ opacity: 1, y: 0 }}
                                viewport={{ once: true, amount: 0.15 }}
                                transition={{ duration: 0.6, ease: [0.22, 1, 0.36, 1] }}
                                className="grid lg:grid-cols-[2fr_3fr] rounded-3xl overflow-hidden bg-[#f5f5f4]"
                            >
                                {/* The last module, the finished product, is the red one */}
                                <div
                                    className={`flex flex-col p-7 sm:p-9 xl:p-11 text-white ${
                                        i === modules.length - 1 ? "bg-[#dc1a0e]" : "bg-[#0f1424]"
                                    }`}
                                >
                                    <p className="text-[18px] font-bold">Module {pad(i + 1)}</p>
                                    <h3 className="mt-3 text-balance text-[27px] sm:text-[32px] xl:text-[38px] font-black tracking-[-0.03em] leading-[1.12]">
                                        {m.name}
                                    </h3>
                                    <p className="mt-5 text-[16px] sm:text-[17px] text-white/90 leading-[1.65]">
                                        {m.description}
                                    </p>
                                    <ul className="mt-auto pt-8 flex flex-wrap gap-x-7 gap-y-2 text-[16px] font-bold">
                                        <li>Month {pad(i + 1)}</li>
                                        <li>12 Classes</li>
                                        <li>24 Learning Hours</li>
                                    </ul>
                                </div>

                                <div className="flex flex-col p-7 sm:p-9 xl:p-11">
                                    <h4 className="text-[20px] font-extrabold text-[#0f1424] tracking-[-0.02em]">
                                        Training Outline
                                    </h4>
                                    <ul className="mt-5 mb-8 sm:columns-2 gap-x-10">
                                        {m.outline.map((item) => (
                                            <li
                                                key={item}
                                                className="break-inside-avoid flex gap-3 pb-3.5 text-[16px] font-medium text-slate-700 leading-[1.5]"
                                            >
                                                <span aria-hidden="true" className="mt-[9px] w-1.5 h-1.5 rounded-full bg-[#dc1a0e] shrink-0" />
                                                {item}
                                            </li>
                                        ))}
                                    </ul>
                                    <div className="mt-auto flex gap-4 rounded-2xl bg-white p-5 sm:p-6">
                                        <Trophy className="w-6 h-6 mt-0.5 shrink-0 text-[#dc1a0e]" />
                                        <div>
                                            <h4 className="text-[17px] font-extrabold text-[#0f1424]">Practical Outcome</h4>
                                            <p className="mt-1 text-[16px] text-slate-700 leading-[1.6]">{m.outcome}</p>
                                        </div>
                                    </div>
                                </div>
                            </motion.article>
                        ))}
                    </div>
                </div>
            </section>
        </MotionConfig>
    );
}
