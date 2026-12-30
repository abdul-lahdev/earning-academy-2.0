"use client";
import { motion, MotionConfig } from "framer-motion";

const steps = ["Learn It.", "Practise It.", "Put It to Work."];

const paragraphs = [
    "Our approach combines instructor demonstrations, guided exercises, practical assignments and project development.",
    "During the training, you'll practise concepts covered in class, work with relevant tools, apply AI within professional workflows, build projects and receive guidance and feedback.",
    "The objective is to help you understand what you're doing, why you're doing it and how to improve the quality of your work.",
];

export default function PracticalSection() {
    return (
        <MotionConfig reducedMotion="user">
            <section className="bg-[#dc1a0e] text-white py-20 lg:py-28 overflow-hidden">
                <div className="w-[92%] md:w-[90%] mx-auto">
                    <h2 className="text-balance text-[30px] sm:text-[40px] xl:text-[46px] font-black tracking-[-0.03em] leading-[1.12]">
                        Practical Learning, Not Just Classroom Theory
                    </h2>

                    <div className="mt-10 lg:mt-16 grid lg:grid-cols-[1.25fr_1fr] gap-x-12 xl:gap-x-20 gap-y-12 lg:items-end">
                        <motion.p
                            initial="hidden"
                            whileInView="visible"
                            viewport={{ once: true, amount: 0.4 }}
                            transition={{ staggerChildren: 0.18 }}
                            className="text-[48px] min-[380px]:text-[52px] sm:text-[88px] lg:text-[70px] xl:text-[92px] 2xl:text-[124px] font-black tracking-[-0.05em] leading-[1]"
                        >
                            {steps.map((step) => (
                                <motion.span
                                    key={step}
                                    variants={{
                                        hidden: { opacity: 0, x: -40 },
                                        visible: { opacity: 1, x: 0, transition: { duration: 0.6, ease: [0.22, 1, 0.36, 1] } },
                                    }}
                                    className="block whitespace-nowrap"
                                >
                                    {step}{" "}
                                </motion.span>
                            ))}
                        </motion.p>

                        <div className="divide-y divide-white/35 border-t border-white/35 lg:border-t-0">
                            {paragraphs.map((text) => (
                                <p
                                    key={text}
                                    className="py-5 lg:first:pt-0 last:pb-0 text-[17px] sm:text-[18px] font-medium leading-[1.65]"
                                >
                                    {text}
                                </p>
                            ))}
                        </div>
                    </div>
                </div>
            </section>
        </MotionConfig>
    );
}
