import Link from "next/link";
import Image from "next/image";
import {
  ArrowRight,
  ArrowUpRight,
  Briefcase,
  ChevronRight,
} from "lucide-react";
import { instructors } from "@/components/Academy/instructorsData";
import { getCourse } from "@/components/Academy/coursesData";

export const metadata = {
  title: "Instructors",
  description:
    "Meet the Jetnetix Academy instructors: working professionals who teach the skills they use every day on real client projects.",
};

function LinkedinIcon({ className }) {
  return (
    <svg
      viewBox="0 0 24 24"
      fill="currentColor"
      className={className}
      aria-hidden="true"
    >
      <path d="M20.45 20.45h-3.56v-5.57c0-1.33-.02-3.04-1.85-3.04-1.86 0-2.14 1.45-2.14 2.94v5.67H9.35V9h3.41v1.56h.05c.48-.9 1.64-1.85 3.37-1.85 3.6 0 4.27 2.37 4.27 5.46v6.28zM5.34 7.43a2.06 2.06 0 1 1 0-4.13 2.06 2.06 0 0 1 0 4.13zM7.12 20.45H3.56V9h3.56v11.45zM22.22 0H1.77C.79 0 0 .77 0 1.73v20.54C0 23.23.79 24 1.77 24h20.45c.98 0 1.78-.77 1.78-1.73V1.73C24 .77 23.2 0 22.22 0z" />
    </svg>
  );
}

function initials(name) {
  return name
    .split(" ")
    .map((part) => part[0])
    .slice(0, 2)
    .join("")
    .toUpperCase();
}

function InstructorCard({ instructor }) {
  const course = getCourse(instructor.courseSlug);

  return (
    <article className="group relative flex flex-col bg-white border border-slate-200/80 rounded-[28px] overflow-hidden shadow-[0_8px_30px_-12px_rgba(18,4,2,0.08)] transition-all duration-300 hover:-translate-y-1 hover:border-[#f41f11]/30 hover:shadow-[0_20px_45px_-18px_rgba(244,31,17,0.22)]">
      {/* Portrait area */}
      <div className="relative h-[280px] bg-[#f41f11]/[0.06] overflow-hidden">
        <div className="absolute inset-0 bg-[radial-gradient(circle_at_30%_20%,rgba(244,31,17,0.12),transparent_60%)]" />
        {instructor.photo ? (
          <Image
            src={instructor.photo}
            alt={instructor.name}
            fill
            sizes="(min-width: 1024px) 33vw, (min-width: 640px) 50vw, 100vw"
            className="object-cover object-[center_30%] transition-transform duration-500 group-hover:scale-105"
          />
        ) : (
          <div className="absolute inset-0 flex items-center justify-center">
            <div className="w-28 h-28 rounded-full bg-white border border-[#f41f11]/15 shadow-[0_10px_30px_-10px_rgba(244,31,17,0.35)] flex items-center justify-center text-3xl font-black text-[#f41f11] tracking-tight transition-transform duration-500 group-hover:scale-105">
              {initials(instructor.name)}
            </div>
          </div>
        )}

        {course && (
          <span className="absolute top-4 left-4 px-3 py-1 rounded-full bg-white/90 backdrop-blur-sm border border-[#f41f11]/15 text-[11px] font-extrabold uppercase tracking-wider text-[#f41f11]">
            {course.name}
          </span>
        )}
      </div>

      {/* Details */}
      <div className="flex flex-col flex-grow p-7">
        <p className="text-[12px] font-extrabold uppercase tracking-[0.12em] text-[#f41f11]">
          {instructor.role}
        </p>
        <h3 className="text-[22px] font-black text-[#120402] tracking-tight leading-tight mt-1.5">
          {instructor.name}
        </h3>
        <p className="text-[14.5px] text-[#4d403d]/85 leading-[1.6] font-medium mt-3">
          {instructor.bio}
        </p>

        <div className="flex items-center gap-2 mt-4 mb-6 text-[13px] font-bold text-[#120402]/70">
          <Briefcase className="w-4 h-4 text-[#f41f11]" />
          {instructor.experience}
        </div>

        {/* Actions */}
        <div className="flex items-center justify-between gap-3 mt-auto pt-6 border-t border-slate-100">
          {course ? (
            <Link
              href={course.href}
              className="inline-flex items-center gap-2 text-[13.5px] font-extrabold text-[#120402] hover:text-[#f41f11] transition-colors"
            >
              View course
              <ArrowRight className="w-4 h-4 transition-transform duration-300 group-hover:translate-x-0.5" />
            </Link>
          ) : (
            <span />
          )}
          <a
            href={instructor.linkedin}
            target="_blank"
            rel="noopener noreferrer"
            aria-label={`${instructor.name} on LinkedIn`}
            className="w-9 h-9 rounded-full bg-slate-100 border border-slate-200/60 flex items-center justify-center text-[#120402]/70 hover:bg-[#f41f11] hover:border-[#f41f11] hover:text-white transition-colors"
          >
            <LinkedinIcon className="w-4 h-4" />
          </a>
        </div>
      </div>
    </article>
  );
}

export default function InstructorPage() {
  return (
    <div className="bg-gradient-to-b from-[#fafaf9] via-[#f5f5f4] to-[#fafaf9] min-h-screen text-slate-800 pt-36 pb-24 relative overflow-hidden">
      {/* Grid overlay */}
      <div className="absolute inset-0 bg-[linear-gradient(to_right,#80808008_1px,transparent_1px),linear-gradient(to_bottom,#80808008_1px,transparent_1px)] bg-[size:14px_24px] [mask-image:radial-gradient(ellipse_60%_50%_at_50%_0%,#000_70%,transparent_100%)] pointer-events-none" />
      <div className="absolute top-[5%] right-[5%] w-[40%] aspect-square bg-[radial-gradient(circle_at_center,rgba(244,31,17,0.04)_0%,transparent_60%)] blur-[80px] pointer-events-none" />

      <div className="w-[92%] md:w-[88%] mx-auto relative z-10">
        {/* Breadcrumb */}
        <nav
          aria-label="Breadcrumb"
          className="flex items-center gap-1.5 text-[13px] font-semibold text-slate-500 mb-8"
        >
          <Link href="/" className="hover:text-[#f41f11] transition-colors">
            Home
          </Link>
          <ChevronRight className="w-3.5 h-3.5" />
          <span className="text-[#120402]">Instructors</span>
        </nav>

        {/* Hero */}
        <header className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-end mb-16">
          <div className="lg:col-span-8">
            {/* <span className="text-[11px] font-extrabold text-[#f41f11] tracking-[0.15em] uppercase px-3 py-1 rounded-full bg-[#f41f11]/8 border border-[#f41f11]/15">
                            The people behind the learning
                        </span> */}
            <h1 className="text-4xl sm:text-5xl md:text-6xl font-black text-[#120402] tracking-tight leading-[1.08] mt-5">
              Meet your{" "}
              <span className="text-[#f41f11]">
                instructors.
              </span>
            </h1>
            <p className="text-[16px] sm:text-lg text-slate-600 font-medium leading-[1.7] mt-5 max-w-2xl">
              Our trainers are working professionals, not career teachers. Pick
              the skill you want to build, then meet the person who will guide
              you through it.
            </p>
          </div>
          <div className="lg:col-span-4 lg:justify-self-end">
            <div className="flex items-center gap-6">
              <div>
                <p className="text-4xl font-black text-[#120402] tabular-nums">
                  {String(instructors.length).padStart(2, "0")}
                </p>
                <p className="text-[12px] font-bold uppercase tracking-wider text-slate-500 mt-1">
                  Instructors
                </p>
              </div>
              <div className="w-px h-12 bg-slate-200" />
              <div>
                <p className="text-4xl font-black text-[#120402] tabular-nums">
                  {String(
                    new Set(instructors.map((i) => i.courseSlug)).size,
                  ).padStart(2, "0")}
                </p>
                <p className="text-[12px] font-bold uppercase tracking-wider text-slate-500 mt-1">
                  Courses
                </p>
              </div>
            </div>
          </div>
        </header>

        {/* Instructor grid */}
        <section className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6 lg:gap-8">
          {instructors.map((instructor) => (
            <InstructorCard key={instructor.slug} instructor={instructor} />
          ))}
        </section>

        {/* CTA */}
        <section className="relative mt-24 rounded-[32px] bg-[#120402] overflow-hidden px-8 py-12 md:px-14 md:py-14">
          <div className="absolute -top-24 -right-24 w-80 h-80 rounded-full bg-[#f41f11]/20 blur-3xl pointer-events-none" />
          <div className="relative flex flex-col md:flex-row md:items-center md:justify-between gap-8">
            <div className="max-w-xl">
              <h2 className="text-3xl md:text-4xl font-black text-white tracking-tight leading-tight">
                Not sure which course is right for you?
              </h2>
              <p className="text-[15px] text-white/60 font-medium leading-[1.65] mt-3">
                Talk to our team and we&apos;ll help you choose a field based on
                your goals, then connect you with the instructor who teaches it.
              </p>
            </div>
            <div className="flex flex-wrap gap-3 shrink-0">
              <Link
                href="/contact"
                className="inline-flex items-center gap-2 px-6 py-3.5 rounded-full bg-[#f41f11] text-white text-[14px] font-extrabold hover:bg-[#d91a0d] transition-colors"
              >
                Talk to us
                <ArrowUpRight className="w-4 h-4" />
              </Link>
              <Link
                href="/upcoming-batches"
                className="inline-flex items-center gap-2 px-6 py-3.5 rounded-full border border-white/15 text-white text-[14px] font-extrabold hover:bg-white/10 transition-colors"
              >
                Upcoming batches
              </Link>
            </div>
          </div>
        </section>
      </div>
    </div>
  );
}
