"use client";
import { Briefcase, MessageSquare, Code2, Users, Compass, Star } from "lucide-react";

const reasons = [
    {
        title: "Live Agency Projects",
        desc: "Build features for active clients. Get client-facing feedback and learn professional scoping models.",
        icon: Briefcase
    },
    {
        title: "1-on-1 Personal Mentorship",
        desc: "Direct communication channels and review sessions with founders and active senior engineers.",
        icon: MessageSquare
    },
    {
        title: "GitHub Pull Request Validation",
        desc: "No code gets pushed without code review. Learn production standards, clean syntax, and database security.",
        icon: Code2
    },
    {
        title: "Private Discord Network",
        desc: "Access our exclusive community of global developers, digital designers, and sales professionals.",
        icon: Users
    },
    {
        title: "Active Internship Tracks",
        desc: "Top performers get direct, high-paying engineering and design contract offers at Jetnetix Solutions.",
        icon: Compass
    },
    {
        title: "Client Acquisition Setup",
        desc: "Set up agency profiles, optimize cold pitches, and master calls to close contracts with confidence.",
        icon: Star
    }
];

export default function WhyUs() {
    return (
        <section className="py-24 bg-[#fafaf9] relative overflow-hidden border-t border-slate-200/80">
            {/* Glow effects */}
            <div className="absolute bottom-[20%] left-[10%] w-[35%] aspect-square bg-[radial-gradient(circle_at_center,rgba(244,31,17,0.02)_0%,transparent_60%)] blur-[40px] pointer-events-none" />

            <div className="w-[92%] md:w-[88%] mx-auto relative z-10">
                <div className="text-center max-w-2xl mx-auto mb-16">
                    <h2 className="text-3xl sm:text-4xl md:text-5xl font-extrabold text-[#120402]">
                        Why Jetnetix Academy?
                    </h2>
                    <p className="text-[16px] text-slate-500 mt-4 leading-[1.6]">
                        We focus strictly on the systems and workflows required to thrive in the modern tech ecosystem.
                    </p>
                </div>

                {/* Reason Grid */}
                <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
                    {reasons.map((item, idx) => {
                        const ReasonIcon = item.icon;
                        return (
                            <div
                                key={idx}
                                data-aos="fade-up"
                                data-aos-delay={idx * 100}
                                className="h-full"
                            >
                                <div className="h-full bg-slate-50/60 backdrop-blur-lg border border-slate-200/80 rounded-2xl p-6 md:p-8 hover:border-[#f41f11]/30 hover:bg-white hover:-translate-y-1 transition-all duration-300 group">
                                    <div className="w-12 h-12 rounded-xl bg-slate-100 border border-slate-200 flex items-center justify-center mb-6 text-slate-400 group-hover:scale-110 group-hover:bg-[#f41f11]/10 group-hover:border-[#f41f11]/20 group-hover:text-[#f41f11] transition-all duration-300">
                                        <ReasonIcon className="w-6 h-6 stroke-[1.8]" />
                                    </div>
                                    <h3 className="text-xl font-bold text-[#120402] mb-3">
                                        {item.title}
                                    </h3>
                                    <p className="text-[14px] text-slate-600 leading-[1.6]">
                                        {item.desc}
                                    </p>
                                </div>
                            </div>
                        );
                    })}
                </div>
            </div>
        </section>
    );
}
