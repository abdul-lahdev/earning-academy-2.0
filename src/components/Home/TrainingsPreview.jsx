"use client";
import Image from "next/image";
import { ArrowRight, Clock, Zap } from "lucide-react";
import Link from "next/link";
import { motion } from "framer-motion";
import { courses } from "@/components/Academy/coursesData";

export default function TrainingsPreview() {
  const containerVariants = {
    hidden: {},
    visible: { transition: { staggerChildren: 0.08 } },
  };

  const itemVariants = {
    hidden: { opacity: 0, y: 20 },
    visible: {
      opacity: 1,
      y: 0,
      transition: { type: "spring", stiffness: 100, damping: 16 },
    },
  };

  return (
    <section className="py-24 bg-gradient-to-b from-[#fafaf9] via-[#f5f5f4] to-[#e7e5e4] relative overflow-hidden">
      {/* Grid overlay for tech look */}
      <div className="absolute inset-0 bg-[linear-gradient(to_right,#80808008_1px,transparent_1px),linear-gradient(to_bottom,#80808008_1px,transparent_1px)] bg-[size:14px_24px] [mask-image:radial-gradient(ellipse_60%_50%_at_50%_0%,#000_70%,transparent_100%)] pointer-events-none" />

      {/* Ambient glows (matching theme orange/red & pink/coral) */}
      <div className="absolute top-[10%] left-[5%] w-[40%] aspect-square bg-[radial-gradient(circle_at_center,rgba(244,31,17,0.03)_0%,transparent_60%)] blur-[80px] pointer-events-none" />
      <div className="absolute bottom-[20%] right-[5%] w-[35%] aspect-square bg-[radial-gradient(circle_at_center,rgba(255,177,172,0.03)_0%,transparent_60%)] blur-[80px] pointer-events-none" />

      <div className="w-[92%] md:w-[88%] mx-auto relative z-10">
        {/* Section Header */}
        <div className="text-center max-w-2xl mx-auto mb-16">
          {/* <div className="inline-flex items-center gap-2 px-3.5 py-1.5 rounded-full bg-[#f41f11]/8 border border-[#f41f11]/15 text-[11px] font-extrabold text-[#f41f11] tracking-[0.15em] uppercase mb-4 shadow-sm">
                        <Zap className="w-3 h-3 text-[#f41f11]" />
                        OUR CURRICULUM
                    </div> */}
          <h2 className="text-3xl sm:text-4xl md:text-5xl font-black text-[#120402] tracking-tight">
            Our{" "}
            <span className="text-[#f41f11]">
              Courses
            </span>
          </h2>
          <p className="text-[15px] sm:text-[16px] text-slate-500 mt-4 leading-[1.65] max-w-lg mx-auto font-medium">
            Three focused programs, each built around AI. Pick the path that
            fits your goals: code, design or marketing.
          </p>
        </div>

        {/* ─── Courses ─── */}
        <motion.div
          variants={containerVariants}
          initial="hidden"
          whileInView="visible"
          viewport={{ once: true, margin: "-80px" }}
          className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6"
        >
          {courses.map((course) => (
            <motion.div
              key={course.slug}
              variants={itemVariants}
              className="h-full flex flex-col"
            >
              <Link
                href={course.href}
                className="group flex flex-col justify-between h-full relative overflow-hidden bg-white/80 backdrop-blur-xl border border-slate-200/60 hover:border-[#f41f11]/25 rounded-[28px] p-2.5 transition-all duration-500 hover:shadow-[0_25px_60px_-15px_rgba(244,31,17,0.12),0_0_0_1px_rgba(244,31,17,0.05)] hover:-translate-y-2"
              >
                {/* Image */}
                <div className="relative w-full h-56 overflow-hidden rounded-[20px]">
                  <Image
                    src={course.image}
                    alt={course.name}
                    fill
                    sizes="(max-width: 768px) 100vw, (max-width: 1200px) 50vw, 33vw"
                    className="object-cover transition-transform duration-700 ease-out group-hover:scale-110"
                  />
                  <div className="absolute inset-0 bg-gradient-to-t from-black/40 via-transparent to-transparent z-10" />

                  {/* Duration badge */}
                  <div className="absolute bottom-3 left-3 flex items-center gap-1.5 bg-white/90 backdrop-blur-md border border-white/60 px-3 py-1 rounded-full text-[10px] font-extrabold text-[#120402] shadow-lg z-20">
                    <Clock className="w-3 h-3 text-[#f41f11]" />
                    <span>{course.duration}</span>
                  </div>
                </div>

                {/* Content */}
                <div className="p-6 pt-5 flex-1 flex flex-col justify-between">
                  <div>
                    <h4 className="text-xl font-black text-[#120402] tracking-tight leading-tight group-hover:text-[#f41f11] transition-colors duration-300">
                      {course.name}
                    </h4>
                    <p className="text-[12px] font-extrabold text-[#f41f11] uppercase tracking-wider mt-1.5 mb-3">
                      {course.subtitle}
                    </p>
                    <p className="text-[13px] text-slate-500 font-medium leading-relaxed mb-5">
                      {course.shortDesc}
                    </p>
                  </div>

                  <div>
                    {/* Key topics */}
                    <div className="flex flex-wrap gap-1.5 mb-5">
                      {course.features.map((feature) => (
                        <span
                          key={feature}
                          className="inline-flex items-center gap-1.5 text-[10.5px] font-bold text-slate-500 bg-slate-50 border border-slate-200/60 px-2.5 py-0.5 rounded-lg transition-all duration-300 group-hover:bg-[#f41f11]/5 group-hover:border-[#f41f11]/15 group-hover:text-[#f41f11]"
                        >
                          <span className="w-1.5 h-1.5 rounded-full bg-[#f41f11]" />
                          {feature}
                        </span>
                      ))}
                    </div>

                    {/* CTA */}
                    <div className="w-full bg-[#120402] text-white py-3.5 rounded-2xl text-center text-sm font-extrabold transition-all duration-300 group-hover:bg-[#f41f11] flex items-center justify-center gap-1.5 shadow-lg shadow-[#120402]/10 group-hover:shadow-[#f41f11]/20">
                      <span>Explore Course</span>
                      <ArrowRight className="w-4 h-4 transition-transform duration-300 group-hover:translate-x-1" />
                    </div>
                  </div>
                </div>
              </Link>
            </motion.div>
          ))}
        </motion.div>

        {/* Bottom CTA */}
        <motion.div
          initial={{ opacity: 0 }}
          whileInView={{ opacity: 1 }}
          viewport={{ once: true }}
          className="mt-20 text-center"
        >
          <Link
            href="/upcoming-batches"
            className="group inline-flex items-center gap-2.5 px-8 py-4 rounded-2xl bg-[#120402] hover:bg-[#f41f11] transition-all duration-300 text-[14px] font-extrabold text-white shadow-lg shadow-black/5 hover:shadow-xl hover:shadow-[#f41f11]/15"
          >
            <span>Explore All Batches & Scheduling</span>
            <ArrowRight className="w-4 h-4 group-hover:translate-x-1 transition-transform duration-300" />
          </Link>
        </motion.div>
      </div>
    </section>
  );
}
