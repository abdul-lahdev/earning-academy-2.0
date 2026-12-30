"use client";
import { motion, MotionConfig } from "framer-motion";

// The same structure applies to every professional track
const details = [
    { label: "Total duration", big: "3", rest: "months", wide: true },
    { label: "Modules", big: "3", rest: "(one month each)" },
    { label: "Classes per module", big: "12" },
    { label: "Weekly schedule", big: "3", rest: "days per week" },
    { label: "Class duration", big: "2", rest: "hours" },
    { label: "Total classes", big: "36" },
    { label: "Total learning hours", big: "72" },
    { label: "Training format", text: "Physical / On-site only", wide: true, red: true },
    { label: "Location", text: "Karachi, Pakistan", wide: true },
];

export default function DetailsSection() {
    return (
        <MotionConfig reducedMotion="user">
            <section className="bg-[#f1f1ef] py-20 lg:py-28">
                <div className="w-[92%] md:w-[90%] mx-auto">
                    <h2 className="text-balance text-[34px] sm:text-[46px] xl:text-[56px] font-black text-[#0f1424] tracking-[-0.03em] leading-[1.08]">
                        Training Structure &amp; Details
                    </h2>
                    <p className="mt-4 text-[20px] sm:text-[24px] font-bold text-[#dc1a0e] leading-[1.35]">
                        A Three-Month Professional Learning Track
                    </p>

                    {/* The 1px gaps over a grey background draw the grid lines */}
                    <motion.dl
                        initial={{ opacity: 0, y: 32 }}
                        whileInView={{ opacity: 1, y: 0 }}
                        viewport={{ once: true, amount: 0.15 }}
                        transition={{ duration: 0.7, ease: [0.22, 1, 0.36, 1] }}
                        className="mt-10 lg:mt-14 grid grid-cols-2 md:grid-cols-3 gap-px rounded-3xl overflow-hidden bg-slate-300"
                    >
                        {details.map((d) => (
                            <div
                                key={d.label}
                                className={`flex flex-col justify-between gap-5 lg:gap-8 p-5 sm:p-7 xl:p-9 ${
                                    d.wide ? "col-span-2 md:col-span-1" : ""
                                } ${d.red ? "bg-[#dc1a0e] text-white" : "bg-white text-[#0f1424]"}`}
                            >
                                <dt className={`text-[16px] sm:text-[17px] font-semibold ${d.red ? "text-white" : "text-slate-600"}`}>
                                    {d.label}
                                </dt>
                                <dd className="flex flex-wrap items-baseline gap-x-2.5 font-black tracking-[-0.03em]">
                                    {d.big && (
                                        <span className="text-[56px] sm:text-[68px] xl:text-[84px] leading-[0.95] tracking-[-0.05em]">
                                            {d.big}
                                        </span>
                                    )}
                                    {d.rest && (
                                        <span className="text-[18px] sm:text-[21px] xl:text-[25px] font-extrabold tracking-[-0.02em]">
                                            {d.rest}
                                        </span>
                                    )}
                                    {d.text && (
                                        <span className="text-balance text-[28px] sm:text-[30px] xl:text-[38px] leading-[1.12]">
                                            {d.text}
                                        </span>
                                    )}
                                </dd>
                            </div>
                        ))}
                    </motion.dl>

                    <p className="mt-8 lg:mt-10 max-w-3xl text-[17px] sm:text-[19px] font-medium text-[#0f1424] leading-[1.65]">
                        Each module is one month long. Completing all three modules provides the complete professional
                        learning journey.
                    </p>
                </div>
            </section>
        </MotionConfig>
    );
}
