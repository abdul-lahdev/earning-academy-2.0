import Link from "next/link";
import Image from "next/image";
import { Calendar, ArrowUpRight, ChevronRight } from "lucide-react";
import { getCourse } from "@/components/Academy/coursesData";

export const metadata = {
    title: "Upcoming Batches",
    description:
        "Start dates, class timings and seat availability for the next Jetnetix Academy batches of Code & AI, Design & AI and Marketing & AI.",
};

// Course name, duration, timing, level and image come from coursesData.js.
// NOTE: start dates and seat counts below are placeholders — update them for each new intake.
const batches = [
    { courseSlug: "code-ai", startDate: "January 12, 2027", seats: 6 },
    { courseSlug: "design-ai", startDate: "January 13, 2027", seats: 9 },
    { courseSlug: "marketing-ai", startDate: "January 16, 2027", seats: 4 },
];

// "Mon, Wed & Fri (7:00 PM - 9:00 PM)" -> { days: "Mon, Wed & Fri", time: "7:00 PM – 9:00 PM" }
function splitTiming(timing) {
    const m = timing.match(/^(.*?)\s*\((.*)\)\s*$/);
    return m ? { days: m[1], time: m[2].replace(" - ", " – ") } : { days: timing, time: null };
}

function Row({ label, value }) {
    return (
        <div className="flex items-baseline justify-between gap-4 py-3 border-b border-dashed border-slate-200 last:border-0">
            <dt className="text-[13.5px] font-semibold text-slate-500 shrink-0">{label}</dt>
            <dd className="text-[14px] font-bold text-[#120402] text-right">{value}</dd>
        </div>
    );
}

export default function UpcomingBatches() {
    return (
        <div className="bg-gradient-to-b from-[#fafaf9] via-[#f5f5f4] to-[#fafaf9] min-h-screen text-slate-800 pt-36 pb-24 relative overflow-hidden">
            <div className="absolute inset-0 bg-[linear-gradient(to_right,#80808008_1px,transparent_1px),linear-gradient(to_bottom,#80808008_1px,transparent_1px)] bg-[size:14px_24px] [mask-image:radial-gradient(ellipse_60%_50%_at_50%_0%,#000_70%,transparent_100%)] pointer-events-none" />

            <div className="w-[92%] md:w-[88%] mx-auto relative z-10">
                <nav aria-label="Breadcrumb" className="flex items-center gap-1.5 text-[13px] font-semibold text-slate-500 mb-8">
                    <Link href="/" className="hover:text-[#f41f11] transition-colors">
                        Home
                    </Link>
                    <ChevronRight className="w-3.5 h-3.5" />
                    <span className="text-[#120402]">Upcoming Batches</span>
                </nav>

                <header className="max-w-3xl mb-14">
                    <h1 className="text-4xl sm:text-5xl md:text-6xl font-black text-[#120402] tracking-tight leading-[1.08]">
                        Upcoming <span className="text-[#f41f11]">batches.</span>
                    </h1>
                    <p className="text-[16px] sm:text-lg text-slate-600 font-medium leading-[1.7] mt-5 max-w-2xl">
                        Start dates, class timings and available seats for our next intake. All classes are taught live
                        by working professionals.
                    </p>
                </header>

                <div className="grid grid-cols-1 md:grid-cols-2 xl:grid-cols-3 gap-6 lg:gap-8">
                    {batches.map((batch) => {
                        const course = getCourse(batch.courseSlug);
                        if (!course) return null;
                        const fewSeats = batch.seats <= 5;
                        const timing = splitTiming(course.timing);
                        return (
                            <article
                                key={batch.courseSlug}
                                className="group flex flex-col bg-white border border-slate-200/80 rounded-[28px] overflow-hidden shadow-[0_8px_30px_-14px_rgba(18,4,2,0.1)] transition-all duration-300 hover:-translate-y-1 hover:border-[#f41f11]/30 hover:shadow-[0_20px_45px_-18px_rgba(244,31,17,0.22)]"
                            >
                                <div className="relative h-[190px] overflow-hidden bg-[#f41f11]/[0.05]">
                                    <Image
                                        src={course.image}
                                        alt=""
                                        fill
                                        sizes="(min-width: 1280px) 30vw, (min-width: 768px) 50vw, 100vw"
                                        className="object-cover transition-transform duration-700 group-hover:scale-105"
                                    />
                                    <span
                                        className={`absolute top-4 right-4 px-3 py-1 rounded-full text-[12px] font-extrabold ${
                                            fewSeats ? "bg-[#f41f11] text-white" : "bg-white/95 text-[#120402]"
                                        }`}
                                    >
                                        {batch.seats} seats left
                                    </span>
                                </div>

                                <div className="flex flex-col flex-grow p-7">
                                    <p className="text-[12px] font-extrabold uppercase tracking-[0.12em] text-[#f41f11]">
                                        {course.subtitle}
                                    </p>
                                    <h2 className="text-[24px] font-black text-[#120402] tracking-tight leading-tight mt-1.5">
                                        {course.name}
                                    </h2>

                                    <div className="flex items-center gap-3 mt-5 px-4 py-3 rounded-2xl bg-[#f41f11]/[0.05]">
                                        <Calendar className="w-[18px] h-[18px] text-[#f41f11] shrink-0" />
                                        <p className="text-[14px] font-semibold text-slate-600">
                                            Starts <span className="font-extrabold text-[#120402]">{batch.startDate}</span>
                                        </p>
                                    </div>

                                    <dl className="mt-3">
                                        <Row label="Duration" value={course.duration} />
                                        <Row label="Level" value={course.level} />
                                        <Row label="Days" value={timing.days} />
                                        {timing.time && <Row label="Time" value={timing.time} />}
                                    </dl>

                                    <div className="flex items-center gap-3 mt-auto pt-6">
                                        <Link
                                            href={`/contact?course=${course.slug}`}
                                            className="inline-flex items-center justify-center gap-2 flex-1 px-5 py-3 rounded-full bg-[#f41f11] text-white text-[14px] font-extrabold hover:bg-[#d91a0d] transition-colors"
                                        >
                                            Apply now
                                            <ArrowUpRight className="w-4 h-4" />
                                        </Link>
                                        <Link
                                            href={course.href}
                                            className="inline-flex items-center justify-center px-5 py-3 rounded-full border border-slate-200 text-[#120402] text-[14px] font-extrabold hover:border-[#f41f11]/40 hover:text-[#f41f11] transition-colors"
                                        >
                                            Details
                                        </Link>
                                    </div>
                                </div>
                            </article>
                        );
                    })}
                </div>

                <p className="text-[14px] text-slate-500 font-medium mt-10">
                    Fees are shared directly by our admissions team.{" "}
                    <Link href="/contact" className="font-extrabold text-[#120402] hover:text-[#f41f11] transition-colors">
                        Contact us
                    </Link>{" "}
                    or message us on WhatsApp for details.
                </p>
            </div>
        </div>
    );
}
