"use client";
import React, { useRef, useLayoutEffect } from "react";
import {
  DollarSign,
  Globe,
  Award,
  Briefcase,
  Rocket,
  Zap,
  BarChart3,
  CheckCircle2,
  Users,
  Globe2,
} from "lucide-react";
import { gsap } from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";
import Marquee from "react-fast-marquee";

if (typeof window !== "undefined") {
  gsap.registerPlugin(ScrollTrigger);
}

const facts = [
  {
    title: "Guaranteed Earning",
    description:
      "Our earning program connects you with paid work once your training is complete.",
    icon: DollarSign,
  },
  {
    title: "Live Environment",
    description:
      "Learn by working on real client projects, not just slides and theory.",
    icon: Globe,
  },
  {
    title: "Professional Trainers",
    description:
      "Taught by industry practitioners who use these skills every day.",
    icon: Award,
  },
  {
    title: "Experienced Freelancers",
    description:
      "Get mentored by freelancers with established profiles and clients.",
    icon: Briefcase,
  },
  {
    title: "Startup Consultancy",
    description:
      "Guidance on turning your skill into your own business or agency.",
    icon: Rocket,
  },
  {
    title: "Jetlancing Program",
    description:
      "Our in-house program that routes live projects to trained students.",
    icon: Zap,
  },
  {
    title: "Business Panel",
    description:
      "Tools and support to manage your clients and grow your freelance business.",
    icon: BarChart3,
  },
  {
    title: "Online Skill Verification",
    description: "Verify your skills online so clients can trust your profile.",
    icon: CheckCircle2,
  },
  {
    title: "Freelancer's Community",
    description:
      "A network of peers to share work, tips and new opportunities.",
    icon: Users,
  },
  {
    title: "International Collaboration",
    description: "Work with clients and partners from around the world.",
    icon: Globe2,
  },
];

// Extracted card component used by both mobile marquee and desktop GSAP track
function FactCard({ item, idx }) {
  const IconComponent = item.icon;

  return (
    <div className="relative w-[270px] sm:w-[290px] md:w-[360px] h-[230px] md:h-[300px] rounded-[24px] p-6 md:p-8 bg-white border border-slate-200/80 shadow-[0_8px_30px_-12px_rgba(18,4,2,0.08)] transition-all duration-300 flex flex-col select-none group shrink-0 overflow-hidden hover:border-[#f41f11]/30 hover:shadow-[0_18px_40px_-16px_rgba(244,31,17,0.18)] hover:-translate-y-1">
      {/* Header: icon + step number */}
      <div className="flex justify-between items-start w-full">
        <div className="w-12 h-12 md:w-14 md:h-14 rounded-2xl flex items-center justify-center bg-[#f41f11]/8 text-[#f41f11] transition-all duration-300 group-hover:bg-[#f41f11] group-hover:text-white">
          <IconComponent className="w-5 h-5 md:w-6 md:h-6 stroke-[1.9]" />
        </div>
        <span className="text-[13px] font-extrabold text-[#120402]/20 tabular-nums tracking-wide transition-colors duration-300 group-hover:text-[#f41f11]/60">
          {String(idx + 1).padStart(2, "0")}
        </span>
      </div>

      {/* Title + description */}
      <div className="mt-auto">
        <h3 className="text-[18px] md:text-[21px] font-black text-[#120402] tracking-tight leading-tight">
          {item.title}
        </h3>
        <p className="text-[14px] md:text-[15px] text-[#4d403d]/80 mt-2 md:mt-3 leading-[1.6] font-medium">
          {item.description}
        </p>
      </div>

      {/* Accent line that grows on hover */}
      <span className="absolute left-0 bottom-0 h-[3px] w-0 bg-[#f41f11] transition-all duration-500 group-hover:w-full" />
    </div>
  );
}

export default function FactsSection() {
  const sectionRef = useRef(null);
  const pinWrapperRef = useRef(null);
  const trackRef = useRef(null);

  // useLayoutEffect runs cleanup SYNCHRONOUSLY before React mutates the DOM,
  // which prevents the "removeChild" error caused by GSAP's pin-spacer wrapper
  useLayoutEffect(() => {
    const section = sectionRef.current;
    const pinWrapper = pinWrapperRef.current;
    const track = trackRef.current;

    if (!section || !pinWrapper || !track) return;

    const ctx = gsap.context(() => {
      const mm = gsap.matchMedia();

      mm.add("(min-width: 768px)", () => {
        const getScrollAmount = () => {
          return Math.max(0, track.scrollWidth - window.innerWidth + 64);
        };

        gsap.to(track, {
          x: () => -getScrollAmount(),
          ease: "none",
          scrollTrigger: {
            // Pin the inner wrapper div, NOT the section itself.
            // This keeps React's DOM tree intact during page transitions.
            trigger: section,
            start: "top top",
            end: () => `+=${getScrollAmount()}`,
            pin: pinWrapper,
            scrub: 1,
            anticipatePin: 1,
            invalidateOnRefresh: true,
            pinSpacing: true,
          },
        });
      });
    }, sectionRef);

    return () => {
      ctx.revert();
    };
  }, []);

  return (
    <section
      ref={sectionRef}
      className="relative bg-[#fafaf9] overflow-hidden border-t border-slate-200/80"
    >
      {/* 
                Inner wrapper div that GSAP will pin. 
                By pinning this child instead of the <section>, React's parent-child 
                DOM relationship stays intact and avoids the removeChild error.
            */}
      <div
        ref={pinWrapperRef}
        className="relative py-24 md:py-0 md:pt-24 md:min-h-screen md:flex md:flex-col md:justify-center"
      >
        {/* Ambient Background Glows */}
        <div className="absolute top-[20%] left-[10%] w-[40%] aspect-square bg-[radial-gradient(circle_at_center,rgba(244,31,17,0.015)_0%,transparent_60%)] blur-[80px] pointer-events-none" />
        <div className="absolute bottom-[20%] right-[10%] w-[40%] aspect-square bg-[radial-gradient(circle_at_center,rgba(244,31,17,0.01)_0%,transparent_60%)] blur-[80px] pointer-events-none" />

        {/* Section Header */}
        <div className="text-center max-w-2xl mx-auto mb-16 md:mb-14 z-10 px-4">
          {/* <div className="inline-flex items-center gap-2 px-3.5 py-1.5 rounded-full bg-[#f41f11]/5 border border-[#f41f11]/15 text-[11px] font-extrabold text-[#f41f11] tracking-[0.15em] uppercase mb-4 shadow-sm">
                        <span className="w-1.5 h-1.5 rounded-full bg-[#f41f11] animate-pulse" />
                        THE JETNETIX DIFFERENCE
                    </div> */}
          <h2 className="text-3xl sm:text-4xl md:text-5xl font-black text-[#120402] leading-[1.1] tracking-tight">
            Some Important{" "}
            <span className="bg-gradient-to-r from-[#f41f11] to-[#b91c1c] bg-clip-text text-transparent">
              Facts About Us
            </span>
          </h2>
          <p className="text-[14px] sm:text-[15px] text-slate-500 mt-3 font-semibold">
            Actual infrastructure, networks, and benefits built directly into
            our ecosystem.
          </p>
        </div>

        {/* ═══ MOBILE: Auto-scrolling Marquee Carousel ═══ */}
        <div className="block md:hidden">
          <Marquee
            speed={40}
            gradient={true}
            gradientColor="#fafaf9"
            gradientWidth={40}
            pauseOnHover={true}
            className="overflow-visible py-6 -my-6"
          >
            {facts.map((item, idx) => (
              <div key={idx} className="mx-3">
                <FactCard item={item} idx={idx} />
              </div>
            ))}
          </Marquee>
        </div>

        {/* ═══ DESKTOP: GSAP Horizontal Pin-Scroll ═══ */}
        <div className="hidden md:block relative w-full overflow-hidden py-8 -my-8">
          <div
            ref={trackRef}
            className="flex gap-6 flex-nowrap pl-[12vw] pr-[20vw] overflow-visible will-change-transform"
          >
            {facts.map((item, idx) => (
              <FactCard key={idx} item={item} idx={idx} />
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}
