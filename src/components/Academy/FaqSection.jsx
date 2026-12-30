"use client";
import { useId, useState } from "react";
import { motion, MotionConfig } from "framer-motion";
import { Plus } from "lucide-react";

const ease = [0.22, 1, 0.36, 1];

export default function FaqSection({ faqs }) {
    const [openIndex, setOpenIndex] = useState(0); // one answer open at a time
    const id = useId();

    return (
        <MotionConfig reducedMotion="user">
            <section className="bg-white py-20 lg:py-28">
                <div className="w-[92%] md:w-[90%] mx-auto grid lg:grid-cols-[1fr_1.7fr] gap-x-14 xl:gap-x-24 gap-y-10">
                    {/* Stays in place on desktop while the questions scroll past */}
                    <h2 className="lg:sticky lg:top-36 lg:self-start text-[34px] sm:text-[46px] xl:text-[56px] font-black text-[#0f1424] tracking-[-0.03em] leading-[1.08]">
                        Frequently Asked <span className="text-[#f41f11]">Questions</span>
                    </h2>

                    <motion.div
                        initial="hidden"
                        whileInView="visible"
                        viewport={{ once: true, amount: 0.15 }}
                        transition={{ staggerChildren: 0.09 }}
                        className="border-t border-slate-200"
                    >
                        {faqs.map((faq, i) => {
                            const open = openIndex === i;
                            return (
                                <motion.div
                                    key={faq.q}
                                    variants={{
                                        hidden: { opacity: 0, y: 28 },
                                        visible: { opacity: 1, y: 0, transition: { duration: 0.6, ease } },
                                    }}
                                    className="relative border-b border-slate-200"
                                >
                                    <h3>
                                        <button
                                            type="button"
                                            id={`${id}-q${i}`}
                                            aria-expanded={open}
                                            aria-controls={`${id}-a${i}`}
                                            onClick={() => setOpenIndex(open ? -1 : i)}
                                            className="group flex items-center justify-between gap-5 w-full py-6 lg:py-8 text-left cursor-pointer rounded-lg focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#dc1a0e]"
                                        >
                                            <span
                                                className={`text-[19px] sm:text-[22px] xl:text-[25px] font-semibold tracking-[-0.015em] leading-[1.3] transition-colors duration-300 group-hover:text-[#dc1a0e] ${
                                                    open ? "text-[#dc1a0e]" : "text-slate-600"
                                                }`}
                                            >
                                                {faq.q}
                                            </span>
                                            <span
                                                className={`flex items-center justify-center w-11 h-11 lg:w-12 lg:h-12 shrink-0 rounded-full transition-[background-color,color,rotate] duration-500 ease-[cubic-bezier(0.22,1,0.36,1)] motion-reduce:transition-none ${
                                                    open
                                                        ? "rotate-[135deg] bg-[#dc1a0e] text-white"
                                                        : "bg-[#f5f5f4] text-slate-500 group-hover:bg-[#fde8e6] group-hover:text-[#dc1a0e]"
                                                }`}
                                            >
                                                <Plus className="w-5 h-5 lg:w-6 lg:h-6" strokeWidth={2} />
                                            </span>
                                        </button>
                                    </h3>

                                    {/* The text stays in the page when closed, so search engines can read it */}
                                    <motion.div
                                        id={`${id}-a${i}`}
                                        role="region"
                                        aria-labelledby={`${id}-q${i}`}
                                        inert={!open}
                                        initial={false}
                                        animate={{ height: open ? "auto" : 0, opacity: open ? 1 : 0 }}
                                        transition={{ height: { duration: 0.5, ease }, opacity: { duration: open ? 0.45 : 0.2 } }}
                                        className="overflow-hidden"
                                    >
                                        <motion.p
                                            initial={false}
                                            animate={{ y: open ? 0 : -14 }}
                                            transition={{ duration: 0.5, ease }}
                                            className="max-w-3xl pb-8 lg:pb-10 sm:pr-14 text-[16px] sm:text-[18px] text-slate-600 leading-[1.75]"
                                        >
                                            {faq.a}
                                        </motion.p>
                                    </motion.div>

                                    {/* Red line that draws itself under the open question */}
                                    <motion.span
                                        aria-hidden="true"
                                        initial={false}
                                        animate={{ scaleX: open ? 1 : 0 }}
                                        transition={{ duration: 0.6, ease }}
                                        className="absolute inset-x-0 -bottom-px h-[2px] bg-[#dc1a0e] origin-left"
                                    />
                                </motion.div>
                            );
                        })}
                    </motion.div>
                </div>
            </section>
        </MotionConfig>
    );
}
