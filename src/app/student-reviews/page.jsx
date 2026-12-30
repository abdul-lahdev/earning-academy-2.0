import Link from "next/link";
import { ArrowUpRight, ChevronRight } from "lucide-react";
import { reviews } from "@/components/Academy/reviewsData";
import ReviewCards from "@/components/Academy/ReviewCards";

export const metadata = {
    title: "Student Reviews",
    description:
        "Read what former Jetnetix Academy students say about their training, their trainers and where they are working now.",
};

export default function StudentReviewsPage() {
    return (
        <div className="bg-gradient-to-b from-[#fafaf9] via-[#f5f5f4] to-[#fafaf9] min-h-screen text-slate-800 pt-36 pb-24 relative overflow-hidden">
            {/* Grid overlay */}
            <div className="absolute inset-0 bg-[linear-gradient(to_right,#80808008_1px,transparent_1px),linear-gradient(to_bottom,#80808008_1px,transparent_1px)] bg-[size:14px_24px] [mask-image:radial-gradient(ellipse_60%_50%_at_50%_0%,#000_70%,transparent_100%)] pointer-events-none" />
            <div className="absolute top-[5%] left-[5%] w-[40%] aspect-square bg-[radial-gradient(circle_at_center,rgba(244,31,17,0.04)_0%,transparent_60%)] blur-[80px] pointer-events-none" />

            <div className="w-[92%] md:w-[88%] mx-auto relative z-10">
                {/* Breadcrumb */}
                <nav aria-label="Breadcrumb" className="flex items-center gap-1.5 text-[13px] font-semibold text-slate-500 mb-8">
                    <Link href="/" className="hover:text-[#f41f11] transition-colors">
                        Home
                    </Link>
                    <ChevronRight className="w-3.5 h-3.5" />
                    <span className="text-[#120402]">Student Reviews</span>
                </nav>

                {/* Hero */}
                <header className="max-w-3xl mb-14">
                    <h1 className="text-4xl sm:text-5xl md:text-6xl font-black text-[#120402] tracking-tight leading-[1.08]">
                        Hear it from our{" "}
                        <span className="text-[#f41f11]">
                            students.
                        </span>
                    </h1>
                    <p className="text-[16px] sm:text-lg text-slate-600 font-medium leading-[1.7] mt-5 max-w-2xl">
                        Former students on their training, their trainers, and what they went on to do after The Earning
                        Academy, in their own words.
                    </p>
                </header>

                <ReviewCards reviews={reviews} />

                {/* CTA */}
                <section className="relative mt-20 rounded-[32px] bg-[#120402] overflow-hidden px-8 py-12 md:px-14 md:py-14">
                    <div className="absolute -top-24 -right-24 w-80 h-80 rounded-full bg-[#f41f11]/20 blur-3xl pointer-events-none" />
                    <div className="relative flex flex-col md:flex-row md:items-center md:justify-between gap-8">
                        <div className="max-w-xl">
                            <h2 className="text-3xl md:text-4xl font-black text-white tracking-tight leading-tight">
                                Ready to write your own story?
                            </h2>
                            <p className="text-[15px] text-white/60 font-medium leading-[1.65] mt-3">
                                Join the next batch and train with professionals who work on real client projects.
                            </p>
                        </div>
                        <div className="flex flex-wrap gap-3 shrink-0">
                            <Link
                                href="/contact"
                                className="inline-flex items-center gap-2 px-6 py-3.5 rounded-full bg-[#f41f11] text-white text-[14px] font-extrabold hover:bg-[#d91a0d] transition-colors"
                            >
                                Apply now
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
