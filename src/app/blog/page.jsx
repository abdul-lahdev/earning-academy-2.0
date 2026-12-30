import Link from "next/link";
import { ChevronRight } from "lucide-react";
import { posts, blogCategories } from "@/components/Academy/blogData";
import BlogList from "@/components/Academy/BlogList";

export const metadata = {
    title: "Blog",
    description:
        "Practical guides on freelancing, development, design and digital marketing from the Jetnetix Academy team.",
};

export default function BlogPage() {
    const sorted = [...posts].sort((a, b) => b.date.localeCompare(a.date));

    return (
        <div className="bg-gradient-to-b from-[#fafaf9] via-[#f5f5f4] to-[#fafaf9] min-h-screen text-slate-800 pt-36 pb-24 relative overflow-hidden">
            <div className="absolute inset-0 bg-[linear-gradient(to_right,#80808008_1px,transparent_1px),linear-gradient(to_bottom,#80808008_1px,transparent_1px)] bg-[size:14px_24px] [mask-image:radial-gradient(ellipse_60%_50%_at_50%_0%,#000_70%,transparent_100%)] pointer-events-none" />

            <div className="w-[92%] md:w-[88%] mx-auto relative z-10">
                <nav aria-label="Breadcrumb" className="flex items-center gap-1.5 text-[13px] font-semibold text-slate-500 mb-8">
                    <Link href="/" className="hover:text-[#f41f11] transition-colors">
                        Home
                    </Link>
                    <ChevronRight className="w-3.5 h-3.5" />
                    <span className="text-[#120402]">Blog</span>
                </nav>

                <header className="max-w-3xl mb-10">
                    <h1 className="text-4xl sm:text-5xl md:text-6xl font-black text-[#120402] tracking-tight leading-[1.08]">
                        Learn, earn & <span className="text-[#f41f11]">grow.</span>
                    </h1>
                    <p className="text-[16px] sm:text-lg text-slate-600 font-medium leading-[1.7] mt-5 max-w-2xl">
                        Practical guides on freelancing, development, design and marketing, written by the people who
                        teach them.
                    </p>
                </header>

                <BlogList posts={sorted} categories={blogCategories} />
            </div>
        </div>
    );
}
