"use client";
import Image from "next/image";
import { ArrowLeft, Calendar, Clock, Laptop, CheckCircle2 } from "lucide-react";
import Link from "next/link";

export default function CoursePageLayout({
    title,
    badge,
    duration,
    timing,
    level,
    description,
    syllabus = [],
    tools = [],
    projects = [],
    courseImage,
    hero, // replaces the default header below when given
    children, // replaces the default syllabus block below when given
}) {
    return (
        <div className={`bg-[#fafaf9] min-h-screen text-slate-800 pb-0 relative overflow-hidden ${hero ? "" : "pt-36"}`}>
            {/* Ambient Background Glow */}
            <div className="absolute top-[10%] left-[20%] w-[45%] aspect-square bg-[radial-gradient(circle_at_center,rgba(244,31,17,0.02)_0%,transparent_60%)] blur-[40px] pointer-events-none" />

            {/* Section 1: Light Header / Hero (Light Theme) */}
            {hero ?? (
            <div className="w-[92%] md:w-[88%] mx-auto relative z-10 mb-20">
                <Link
                    href="/"
                    className="inline-flex items-center gap-2 text-slate-500 hover:text-slate-900 transition-colors mb-8 group"
                >
                    <ArrowLeft className="w-4 h-4 group-hover:-translate-x-1 transition-transform" />
                    <span className="text-[14px] font-semibold">Back to Home</span>
                </Link>

                <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 items-start">
                    <div className="lg:col-span-8">
                        <span className="text-sm font-extrabold text-[#f41f11] tracking-widest uppercase">{badge}</span>
                        <h1 className="text-4xl sm:text-5xl md:text-6xl font-black mt-3 leading-[1.1] text-[#120402]">
                            {title}
                        </h1>
                        <p className="text-[16px] sm:text-lg text-slate-600 leading-[1.7] mt-6">
                            {description}
                        </p>

                        <div className="flex flex-wrap items-center gap-6 mt-8">
                            <div className="flex items-center gap-2 px-4 py-2 rounded-xl bg-white border border-slate-200/80 shadow-sm">
                                <Clock className="w-5 h-5 text-[#f41f11]" />
                                <span className="text-sm font-semibold text-slate-750">{duration}</span>
                            </div>
                            <div className="flex items-center gap-2 px-4 py-2 rounded-xl bg-white border border-slate-200/80 shadow-sm">
                                <Calendar className="w-5 h-5 text-[#6A4DFF]" />
                                <span className="text-sm font-semibold text-slate-750">{timing}</span>
                            </div>
                            <div className="flex items-center gap-2 px-4 py-2 rounded-xl bg-white border border-slate-200/80 shadow-sm">
                                <Laptop className="w-5 h-5 text-[#FFB1AC]" />
                                <span className="text-sm font-semibold text-slate-750">{level}</span>
                            </div>
                        </div>
                    </div>

                    <div className="lg:col-span-4 space-y-6">
                        {courseImage && (
                            <div className="relative w-full h-56 overflow-hidden rounded-2xl border border-slate-200/60 bg-white p-1.5 shadow-[0_10px_30px_rgba(0,0,0,0.02)] group">
                                <Image
                                    src={courseImage}
                                    alt={title}
                                    fill
                                    className="rounded-xl object-cover transition-transform duration-500 group-hover:scale-[1.02]"
                                    priority
                                />
                            </div>
                        )}
                        <div className="bg-white border border-slate-200/80 rounded-2xl p-6 shadow-lg shadow-slate-100/50">
                            <h3 className="text-lg font-bold text-[#120402] mb-4">Enrollment Status</h3>
                            <p className="text-sm text-slate-600 mb-6 leading-[1.6]">
                                Applications are reviewed on a rolling basis. Register now to reserve your seat in the next batch.
                            </p>
                            <Link
                                href="/contact"
                                className="w-full text-center lightButton py-3.5 rounded-[16px] text-[16px] font-bold block shadow-md"
                            >
                                Submit Application
                            </Link>
                        </div>
                    </div>
                </div>
            </div>
            )}

            {/* Section 2: Light Details / Syllabus (Light Theme using whiteGradientBackground.webp) */}
            {children ?? (
            <div className="bg-[url(/images/whiteGradientBackground.webp)] bg-cover bg-center py-20 border-t border-slate-200">
                <div className="w-[92%] md:w-[88%] mx-auto grid grid-cols-1 lg:grid-cols-12 gap-12 text-[#120402]">
                    
                    {/* Syllabus Column */}
                    <div className="lg:col-span-8">
                        <h2 className="text-2xl sm:text-3xl font-extrabold text-[#120402] mb-8">Course Syllabus</h2>
                        <div className="space-y-6">
                            {syllabus.map((item, idx) => (
                                <div
                                    key={idx}
                                    className="bg-white/80 backdrop-blur-md border border-slate-200/60 hover:border-slate-300 rounded-xl p-6 shadow-sm hover:shadow-md transition-all duration-300"
                                >
                                    <div className="flex items-start gap-4">
                                        <div className="w-8 h-8 rounded-lg bg-[#f41f11]/10 border border-[#f41f11]/20 flex items-center justify-center font-bold text-[#f41f11] text-sm shrink-0">
                                            {idx + 1}
                                        </div>
                                        <div>
                                            <h3 className="text-[17px] font-bold text-[#120402]">{item.week}</h3>
                                            <p className="text-[14px] text-[#4d403d] mt-2 leading-[1.6]">
                                                {item.topic}
                                            </p>
                                        </div>
                                    </div>
                                </div>
                            ))}
                        </div>
                    </div>

                    {/* Tools & Projects Column */}
                    <div className="lg:col-span-4 space-y-8">
                        {/* Core Tools */}
                        <div className="bg-white/80 backdrop-blur-md border border-slate-200/60 rounded-2xl p-6 shadow-sm">
                            <h3 className="text-lg font-bold text-[#120402] mb-4 border-b border-slate-100 pb-2">Core Tools Mastered</h3>
                            <div className="flex flex-wrap gap-2">
                                {tools.map((tool, idx) => (
                                    <span
                                        key={idx}
                                        className="px-3.5 py-1.5 rounded-lg bg-slate-100 border border-slate-200 text-sm font-semibold text-[#120402]/85"
                                    >
                                        {tool}
                                    </span>
                                ))}
                            </div>
                        </div>

                        {/* Projects Built */}
                        <div className="bg-white/80 backdrop-blur-md border border-slate-200/60 rounded-2xl p-6 shadow-sm">
                            <h3 className="text-lg font-bold text-[#120402] mb-4 border-b border-slate-100 pb-2">Projects You&apos;ll Build</h3>
                            <ul className="space-y-3">
                                {projects.map((proj, idx) => (
                                    <li key={idx} className="flex items-start gap-2.5">
                                        <CheckCircle2 className="w-4 h-4 text-[#f41f11] mt-0.5 shrink-0" />
                                        <span className="text-[14px] text-[#4d403d] leading-[1.5]">
                                            {proj}
                                        </span>
                                    </li>
                                ))}
                            </ul>
                        </div>
                    </div>

                </div>
            </div>
            )}
        </div>
    );
}
