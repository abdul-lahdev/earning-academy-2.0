"use client";
import { MotionConfig } from "framer-motion";
import { Trophy } from "lucide-react";
import { WebsiteVisual, DataFlowVisual, ProductVisual } from "./ModuleVisuals";

const pad = (n) => String(n).padStart(2, "0");

// One drawing per module. Courses without drawings show the text only.
const VISUALS = {
    "code-ai": [WebsiteVisual, DataFlowVisual, ProductVisual],
};

// Each module has its own colours
const THEMES = [
    { card: "bg-[#0f1424] text-white", text: "text-white/85", line: "border-white/20", dot: "bg-[#ff4437]", outcome: "bg-white/10", icon: "text-[#ff6a5f]" },
    { card: "bg-[#e9ebf0] text-[#0f1424]", text: "text-slate-700", line: "border-[#0f1424]/15", dot: "bg-[#dc1a0e]", outcome: "bg-white", icon: "text-[#dc1a0e]" },
    { card: "bg-[#dc1a0e] text-white", text: "text-white", line: "border-white/30", dot: "bg-white", outcome: "bg-white text-[#0f1424]", outcomeText: "text-slate-700", icon: "text-[#dc1a0e]" },
];

// On tall desktop screens each module slides over the one before it
const STACK = "[@media(min-width:1024px)_and_(min-height:880px)]:sticky";
const STACK_TOP = ["top-[104px]", "top-[118px]", "top-[132px]"];

export default function ModulesSection({ modules, slug }) {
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
                        {modules.map((m, i) => {
                            const theme = THEMES[i % THEMES.length];
                            const Visual = VISUALS[slug]?.[i];
                            const flip = i % 2 === 1;
                            return (
                                <article
                                    key={m.name}
                                    className={`${STACK} ${STACK_TOP[i] ?? ""} flex flex-col lg:min-h-[680px] rounded-[28px] lg:rounded-[36px] p-6 sm:p-9 xl:px-14 xl:py-11 shadow-[0_-10px_40px_-12px_rgba(15,20,36,0.35)] ${theme.card}`}
                                >
                                    <div className={`grid gap-x-12 xl:gap-x-20 gap-y-9 items-center lg:pb-8 ${Visual ? "lg:grid-cols-2" : ""}`}>
                                        <div className={flip ? "lg:order-2" : ""}>
                                            <p className="text-[18px] font-bold">Module {pad(i + 1)}</p>
                                            <h3 className="mt-3 text-balance text-[30px] sm:text-[38px] xl:text-[46px] font-black tracking-[-0.035em] leading-[1.08]">
                                                {m.name}
                                            </h3>
                                            <p className={`mt-4 max-w-xl text-[16px] sm:text-[18px] leading-[1.6] ${theme.text}`}>
                                                {m.description}
                                            </p>
                                            <ul className="mt-6 flex flex-wrap gap-x-7 gap-y-2 text-[16px] font-bold">
                                                <li>Month {pad(i + 1)}</li>
                                                <li>12 Classes</li>
                                                <li>24 Learning Hours</li>
                                            </ul>
                                        </div>
                                        {Visual && (
                                            <div className="w-full max-w-[520px] mx-auto">
                                                <Visual />
                                            </div>
                                        )}
                                    </div>

                                    <div className={`mt-8 lg:mt-auto pt-7 border-t grid lg:grid-cols-[2.1fr_1fr] gap-x-12 gap-y-7 ${theme.line}`}>
                                        <div>
                                            <h4 className="text-[19px] font-extrabold tracking-[-0.02em]">Training Outline</h4>
                                            <ul className="mt-4 sm:columns-2 gap-x-10">
                                                {m.outline.map((item) => (
                                                    <li
                                                        key={item}
                                                        className={`break-inside-avoid flex gap-3 pb-2.5 text-[16px] font-medium leading-[1.45] ${theme.text}`}
                                                    >
                                                        <span aria-hidden="true" className={`mt-[9px] w-1.5 h-1.5 rounded-full shrink-0 ${theme.dot}`} />
                                                        {item}
                                                    </li>
                                                ))}
                                            </ul>
                                        </div>
                                        <div className={`self-start rounded-2xl p-5 sm:p-6 ${theme.outcome}`}>
                                            <Trophy className={`w-7 h-7 ${theme.icon}`} />
                                            <h4 className="mt-3 text-[18px] font-extrabold">Practical Outcome</h4>
                                            <p className={`mt-1.5 text-[16px] leading-[1.55] ${theme.outcomeText ?? theme.text}`}>
                                                {m.outcome}
                                            </p>
                                        </div>
                                    </div>
                                </article>
                            );
                        })}
                    </div>
                </div>
            </section>
        </MotionConfig>
    );
}
