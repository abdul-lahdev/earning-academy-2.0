"use client";
import { 
    Compass, 
    Code2, 
    Trophy, 
    HeartHandshake, 
    ArrowRight, 
    ArrowDown, 
    Sparkles, 
    GraduationCap, 
    Briefcase, 
    Users, 
    TrendingUp, 
    DollarSign,
    Layers,
    Flame,
    Users2,
    HelpCircle,
    CheckCircle2,
    Zap
} from "lucide-react";
import Link from "next/link";
import { motion } from "framer-motion";

const contrasts = [
    {
        icon: GraduationCap,
        from: "Academics & grades focus",
        to: "Practical, project-based education",
        desc: "We are not focused on academics; we are focused on actual education."
    },
    {
        icon: Flame,
        from: "Rule the Tech Industry",
        to: "Make you rule the industry",
        desc: "We’re not here to rule the Tech Industry; we’re here to make you rule."
    },
    {
        icon: Briefcase,
        from: "Job & resume oriented",
        to: "Business & scale oriented",
        desc: "We’re not Job Oriented; We’re Business Oriented."
    },
    {
        icon: HelpCircle,
        from: "Teaching interview answers",
        to: "Teaching hiring & team skills",
        desc: "We do not teach interview Skills; We teach hiring skills."
    },
    {
        icon: Users,
        from: "Treated as a regular student",
        to: "Treated as a key team member",
        desc: "We do not consider you our student; we consider you our team member."
    },
    {
        icon: TrendingUp,
        from: "Copying successful people",
        to: "Actively generating success stories",
        desc: "We do not involve ourselves in Successful people; We are busy in generating successful people."
    },
    {
        icon: Users2,
        from: "Outdated classroom teachers",
        to: "Active professional agency trainers",
        desc: "We don’t have outdated teachers; we have professional trainers."
    },
    {
        icon: DollarSign,
        from: "Temporary upfront discounts",
        to: "Empowering you to earn & pay",
        desc: "We do not provide temporary discounts; we’ll make you capable to earn and pay."
    },
    {
        icon: Layers,
        from: "Virtual theory simulators",
        to: "Real, hands-on production code",
        desc: "We’re not Virtual; We’re real."
    }
];

const roadmapSteps = [
    {
        step: "01",
        title: "Discover Your Passion",
        icon: Compass,
        desc: "Evaluate tech paths with professional SRO guidance to align with your personal goals."
    },
    {
        step: "02",
        title: "Get Skills",
        icon: Code2,
        desc: "Acquire hands-on technical skills from active trainers working on global agency projects."
    },
    {
        step: "03",
        title: "Earn Your Dreams",
        icon: Trophy,
        desc: "Start freelancing, closing international client contracts, and achieving financial independence."
    },
    {
        step: "04",
        title: "Support Others",
        icon: HeartHandshake,
        desc: "Join our Freelancers' Association to mentor incoming talent and scale collective agency deals."
    }
];

export default function About() {
    const containerVariants = {
        hidden: {},
        visible: { transition: { staggerChildren: 0.08 } }
    };

    const itemVariants = {
        hidden: { opacity: 0, y: 20 },
        visible: { 
            opacity: 1, 
            y: 0,
            transition: { type: "spring", stiffness: 100, damping: 16 }
        }
    };

    return (
        <div className="bg-gradient-to-b from-[#fafaf9] via-[#f5f5f4] to-[#e7e5e4] min-h-screen text-slate-800 pt-36 pb-24 relative overflow-hidden">
            {/* Grid overlay for tech look */}
            <div className="absolute inset-0 bg-[linear-gradient(to_right,#80808008_1px,transparent_1px),linear-gradient(to_bottom,#80808008_1px,transparent_1px)] bg-[size:14px_24px] [mask-image:radial-gradient(ellipse_60%_50%_at_50%_0%,#000_70%,transparent_100%)] pointer-events-none" />

            {/* Ambient glows */}
            <div className="absolute top-[10%] left-[5%] w-[40%] aspect-square bg-[radial-gradient(circle_at_center,rgba(244,31,17,0.03)_0%,transparent_60%)] blur-[80px] pointer-events-none" />
            <div className="absolute bottom-[20%] right-[5%] w-[35%] aspect-square bg-[radial-gradient(circle_at_center,rgba(255,177,172,0.03)_0%,transparent_60%)] blur-[80px] pointer-events-none" />

            {/* Section 1: Intro */}
            <div className="w-[92%] md:w-[88%] mx-auto relative z-10 mb-24">
                <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 items-center">
                    
                    {/* Left text */}
                    <div className="lg:col-span-7">
                        <div className="inline-flex items-center gap-2 px-3.5 py-1.5 rounded-full bg-[#f41f11]/8 border border-[#f41f11]/15 text-[11px] font-extrabold text-[#f41f11] tracking-[0.15em] uppercase mb-5 shadow-sm">
                            <Sparkles className="w-3.5 h-3.5 text-[#f41f11]" />
                            ABOUT THE ACADEMY
                        </div>
                        <h1 className="text-4xl sm:text-5xl md:text-6xl font-black text-[#120402] tracking-tight leading-[1.08]">
                            WHAT IS The{" "}
                            <span className="text-[#f41f11]">Earning Academy?</span>
                        </h1>
                        <p className="text-[16px] sm:text-lg text-slate-600 font-medium leading-[1.7] mt-6">
                            TheEarningAcademy, A business based IT-Training center in Pakistan with a motive to train the youth & to help them in getting Career growth and Financial stability. We are committed to provide quality education apart from just &ldquo;Academics&rdquo;. We&apos;re truly dedicated in creating the learning & earning paths for Freshers & Professionals.
                        </p>
                        <p className="text-[16px] sm:text-lg text-slate-600 font-medium leading-[1.7] mt-4">
                            Our Aim is to provide our students an umbrella of Professional Trainers instead of a mainstream Teacher and to open the door to our Very own Freelancers&apos; Association soon after the completion of training.
                        </p>
                    </div>

                    {/* Right glassmorphic statement card */}
                    <div className="lg:col-span-5">
                        <div className="relative overflow-hidden bg-white/70 backdrop-blur-md border border-slate-200/60 rounded-3xl p-8 shadow-[0_20px_50px_rgba(244,31,17,0.04)]">
                            <div className="absolute top-0 left-0 right-0 h-[3px] bg-[#f41f11]" />
                            
                            <h3 className="text-lg font-black text-[#120402] flex items-center gap-2 mb-4">
                                <Zap className="w-5 h-5 text-[#f41f11]" />
                                The Platform Mission
                            </h3>
                            <p className="text-[14.5px] text-slate-600 font-semibold leading-[1.65]">
                                The Earning Academy of Jetnetix is a platform for everyone to <strong>LEARN, EARN & SUCCEED</strong>. Our Mission is to Support the youth to achieve their goals and to take them out of their Boundaries.
                            </p>
                            <p className="text-[14.5px] text-slate-600 font-semibold leading-[1.65] mt-4">
                                We offer a number of Professional and Updated Trainings to enhance their worth in the Current Market. TheEarningAcademy of Jetnetix has a mission to provide quality education in less time. Our trainings are specifically designed in order to make our youth financially stable and Independent.
                            </p>
                        </div>
                    </div>
                </div>
            </div>

            {/* Section 2: Our Paradigm Shift (Comparison Grid) */}
            <div className="w-[92%] md:w-[88%] mx-auto relative z-10 mb-28">
                <div className="text-center max-w-2xl mx-auto mb-16">
                    <span className="text-[11px] font-extrabold text-[#f41f11] tracking-[0.15em] uppercase px-3 py-1 rounded-full bg-[#f41f11]/8 border border-[#f41f11]/15">
                        OUR PHILOSOPHY
                    </span>
                    <h2 className="text-3xl sm:text-4xl md:text-5xl font-black text-[#120402] mt-4 tracking-tight">
                        Our Paradigm Shift
                    </h2>
                    <p className="text-[15px] sm:text-[16px] text-slate-500 mt-4 leading-[1.65] font-medium">
                        How we break the mold of traditional academic programs to build self-sufficient creators.
                    </p>
                </div>

                <motion.div 
                    variants={containerVariants}
                    initial="hidden"
                    whileInView="visible"
                    viewport={{ once: true, margin: "-50px" }}
                    className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6"
                >
                    {contrasts.map((item, idx) => {
                        const Icon = item.icon;
                        return (
                            <motion.div
                                key={idx}
                                variants={itemVariants}
                                className="group block relative overflow-hidden bg-white/70 backdrop-blur-md hover:bg-white border border-slate-200/50 hover:border-[#f41f11]/30 rounded-2xl p-6 transition-all duration-300 hover:shadow-[0_15px_40px_rgba(244,31,17,0.05)] hover:-translate-y-1"
                            >
                                {/* Accent hover bar */}
                                <div className="absolute left-0 top-0 bottom-0 w-[3px] bg-[#f41f11] scale-y-0 group-hover:scale-y-100 origin-bottom transition-transform duration-300" />

                                <div className="flex items-center gap-3.5 mb-5">
                                    <div className="w-10 h-10 rounded-xl bg-[#f41f11]/5 border border-[#f41f11]/10 flex items-center justify-center text-[#f41f11] group-hover:scale-110 group-hover:rotate-3 transition-all duration-300">
                                        <Icon className="w-5 h-5 stroke-[1.8]" />
                                    </div>
                                    <span className="text-[11px] font-extrabold text-[#f41f11] bg-[#f41f11]/5 border border-[#f41f11]/10 px-2.5 py-0.5 rounded-full tracking-wider uppercase">
                                        Shift {idx + 1}
                                    </span>
                                </div>

                                <div className="space-y-2 mb-4">
                                    <div className="flex items-center gap-2 text-[12.5px] font-semibold text-slate-400 line-through">
                                        <span>{item.from}</span>
                                    </div>
                                    <div className="flex items-center gap-2 text-[15px] font-black text-slate-800">
                                        <CheckCircle2 className="w-4 h-4 text-[#f41f11] flex-shrink-0" />
                                        <span>{item.to}</span>
                                    </div>
                                </div>

                                <p className="text-[13.5px] text-slate-500 font-medium leading-relaxed pt-3 border-t border-slate-100/50">
                                    {item.desc}
                                </p>
                            </motion.div>
                        );
                    })}
                </motion.div>
            </div>

            {/* Section 3: Your Path To Success (Roadmap flow) */}
            <div className="w-[92%] md:w-[88%] mx-auto relative z-10">
                <div className="text-center max-w-2xl mx-auto mb-20">
                    <span className="text-[11px] font-extrabold text-[#f41f11] tracking-[0.15em] uppercase px-3 py-1 rounded-full bg-[#f41f11]/8 border border-[#f41f11]/15">
                        THE TRAJECTORY
                    </span>
                    <h2 className="text-3xl sm:text-4xl md:text-5xl font-black text-[#120402] mt-4 tracking-tight">
                        Your Path To Success
                    </h2>
                    <p className="text-[15px] sm:text-[16px] text-slate-500 mt-4 leading-[1.65] font-medium">
                        Follow our four-step strategic trajectory from self-discovery to active collective earning.
                    </p>
                </div>

                <div className="relative">
                    {/* SVG Connector line for Desktop */}
                    <div className="hidden lg:block absolute top-14 left-[10%] right-[10%] h-[2px] -z-10">
                        <svg className="w-full h-full" fill="none" preserveAspectRatio="none">
                            <path 
                                d="M 0 1 H 1000" 
                                stroke="#e2e8f0" 
                                strokeWidth="2" 
                                strokeDasharray="6 6"
                            />
                            <motion.path 
                                d="M 0 1 H 1000" 
                                stroke="url(#roadmap-gradient)" 
                                strokeWidth="3" 
                                strokeDasharray="8 8"
                                initial={{ strokeDashoffset: 0, pathLength: 0 }}
                                whileInView={{ pathLength: 1 }}
                                viewport={{ once: true }}
                                animate={{ strokeDashoffset: -20 }}
                                transition={{
                                    pathLength: { duration: 1.5, ease: "easeInOut" },
                                    strokeDashoffset: { duration: 2, repeat: Infinity, ease: "linear" }
                                }}
                            />
                            <defs>
                                <linearGradient id="roadmap-gradient" x1="0%" y1="0%" x2="100%" y2="0%">
                                    <stop offset="0%" stopColor="#f41f11" />
                                    <stop offset="50%" stopColor="#FFB1AC" />
                                    <stop offset="100%" stopColor="#f41f11" />
                                </linearGradient>
                            </defs>
                        </svg>
                    </div>

                    <div className="grid grid-cols-1 lg:grid-cols-4 gap-8">
                        {roadmapSteps.map((step, idx) => {
                            const StepIcon = step.icon;
                            return (
                                <div key={idx} className="relative group">
                                    {/* Vertical layout for each step */}
                                    <div className="flex flex-col items-center text-center">
                                        
                                        {/* Step Icon Container */}
                                        <div className="w-24 h-24 rounded-full bg-white hover:bg-slate-50 border-2 border-slate-200/80 group-hover:border-[#f41f11]/30 shadow-md group-hover:shadow-[0_12px_30px_rgba(244,31,17,0.06)] flex items-center justify-center relative transition-all duration-300 mb-6 group-hover:-translate-y-1.5 z-10">
                                            {/* Numeric tag */}
                                            <span className="absolute -top-1 -right-1 w-6 h-6 rounded-full bg-[#f41f11] text-[10px] font-black text-white flex items-center justify-center border border-white">
                                                {step.step}
                                            </span>
                                            
                                            <StepIcon className="w-9 h-9 text-[#f41f11] group-hover:scale-110 group-hover:rotate-3 transition-transform duration-300" />
                                        </div>

                                        {/* Step Content */}
                                        <h3 className="text-xl font-black text-slate-800 group-hover:text-[#f41f11] transition-colors duration-200">
                                            {step.title}
                                        </h3>
                                        <p className="text-[14px] text-slate-500 mt-2 font-medium leading-relaxed px-4">
                                            {step.desc}
                                        </p>
                                    </div>

                                    {/* Mobile/Tablet Arrow Spacer */}
                                    {idx < 3 && (
                                        <div className="lg:hidden flex items-center justify-center my-6">
                                            <div className="w-8 h-8 rounded-full bg-slate-100 border border-slate-200 flex items-center justify-center text-slate-400 animate-bounce">
                                                <ArrowDown className="w-4 h-4" />
                                            </div>
                                        </div>
                                    )}
                                </div>
                            );
                        })}
                    </div>
                </div>

                {/* Apply trigger */}
                <motion.div 
                    initial={{ opacity: 0 }}
                    whileInView={{ opacity: 1 }}
                    viewport={{ once: true }}
                    className="mt-20 text-center"
                >
                    <Link 
                        href="/contact"
                        className="group inline-flex items-center gap-2.5 px-8 py-4 rounded-2xl bg-[#120402] hover:bg-[#f41f11] transition-all duration-300 text-[14px] font-extrabold text-white shadow-lg shadow-black/5 hover:shadow-xl hover:shadow-[#f41f11]/15"
                    >
                        <span>Start Your Path To Success</span>
                        <ArrowRight className="w-4 h-4 group-hover:translate-x-1 transition-transform duration-300" />
                    </Link>
                </motion.div>
            </div>
        </div>
    );
}
