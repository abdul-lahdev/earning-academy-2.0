"use client";
import { useState } from "react";
import Link from "next/link";
import Image from "next/image";
import { ArrowRight, Clock } from "lucide-react";
import { formatDate } from "./blogData";

function Meta({ post, light }) {
    return (
        <div className={`flex items-center gap-3 text-[12.5px] font-semibold ${light ? "text-white/70" : "text-slate-500"}`}>
            <span>{formatDate(post.date)}</span>
            <span className={`w-1 h-1 rounded-full ${light ? "bg-white/40" : "bg-slate-300"}`} />
            <span className="inline-flex items-center gap-1.5">
                <Clock className="w-3.5 h-3.5" />
                {post.readTime}
            </span>
        </div>
    );
}

function FeaturedPost({ post }) {
    return (
        <Link
            href={`/blog/${post.slug}`}
            className="group grid grid-cols-1 lg:grid-cols-12 bg-white border border-slate-200/80 rounded-[32px] overflow-hidden shadow-[0_20px_50px_-25px_rgba(18,4,2,0.15)] transition-all duration-300 hover:border-[#f41f11]/30 mb-14"
        >
            <div className="relative lg:col-span-7 h-[260px] sm:h-[340px] lg:h-[420px] overflow-hidden">
                <Image
                    src={post.cover}
                    alt=""
                    fill
                    priority
                    sizes="(min-width: 1024px) 58vw, 100vw"
                    className="object-cover transition-transform duration-700 group-hover:scale-105"
                />
            </div>
            <div className="lg:col-span-5 p-8 md:p-10 flex flex-col justify-center">
                <span className="text-[12px] font-extrabold uppercase tracking-[0.12em] text-[#f41f11]">
                    Featured · {post.category}
                </span>
                <h2 className="text-[28px] md:text-[34px] font-black text-[#120402] tracking-tight leading-[1.15] mt-3 group-hover:text-[#f41f11] transition-colors">
                    {post.title}
                </h2>
                <p className="text-[15.5px] text-[#4d403d]/85 font-medium leading-[1.65] mt-4">{post.excerpt}</p>
                <div className="mt-6">
                    <Meta post={post} />
                </div>
                <span className="inline-flex items-center gap-2 mt-8 text-[14px] font-extrabold text-[#120402] group-hover:text-[#f41f11] transition-colors">
                    Read article
                    <ArrowRight className="w-4 h-4 transition-transform duration-300 group-hover:translate-x-1" />
                </span>
            </div>
        </Link>
    );
}

function PostCard({ post }) {
    return (
        <Link
            href={`/blog/${post.slug}`}
            className="group flex flex-col bg-white border border-slate-200/80 rounded-[26px] overflow-hidden shadow-[0_8px_30px_-14px_rgba(18,4,2,0.1)] transition-all duration-300 hover:-translate-y-1 hover:border-[#f41f11]/30 hover:shadow-[0_18px_40px_-18px_rgba(244,31,17,0.2)]"
        >
            <div className="relative h-[210px] overflow-hidden">
                <Image
                    src={post.cover}
                    alt=""
                    fill
                    sizes="(min-width: 1024px) 33vw, (min-width: 640px) 50vw, 100vw"
                    className="object-cover transition-transform duration-700 group-hover:scale-105"
                />
                <span className="absolute top-4 left-4 px-3 py-1 rounded-full bg-white/95 text-[11px] font-extrabold uppercase tracking-wider text-[#f41f11]">
                    {post.category}
                </span>
            </div>
            <div className="flex flex-col flex-grow p-7">
                <h3 className="text-[20px] font-black text-[#120402] tracking-tight leading-[1.25] group-hover:text-[#f41f11] transition-colors">
                    {post.title}
                </h3>
                <p className="text-[14.5px] text-[#4d403d]/85 font-medium leading-[1.6] mt-3">{post.excerpt}</p>
                <div className="mt-auto pt-6">
                    <Meta post={post} />
                </div>
            </div>
        </Link>
    );
}

export default function BlogList({ posts, categories }) {
    const [active, setActive] = useState("All");
    const featured = posts.find((p) => p.featured);
    const filtered = posts.filter((p) => active === "All" || p.category === active);
    const showFeatured = featured && active === "All";
    const grid = showFeatured ? filtered.filter((p) => p !== featured) : filtered;

    return (
        <>
            {/* Category filter */}
            <div className="flex flex-wrap gap-2.5 mb-10">
                {["All", ...categories].map((cat) => {
                    const isActive = active === cat;
                    return (
                        <button
                            key={cat}
                            type="button"
                            onClick={() => setActive(cat)}
                            className={`px-4 py-2 rounded-full text-[13.5px] font-extrabold border transition-colors cursor-pointer ${
                                isActive
                                    ? "bg-[#120402] border-[#120402] text-white"
                                    : "bg-white border-slate-200 text-[#120402]/70 hover:border-[#f41f11]/40 hover:text-[#f41f11]"
                            }`}
                        >
                            {cat}
                        </button>
                    );
                })}
            </div>

            {showFeatured && <FeaturedPost post={featured} />}

            {grid.length > 0 ? (
                <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6 lg:gap-8">
                    {grid.map((post) => (
                        <PostCard key={post.slug} post={post} />
                    ))}
                </div>
            ) : (
                <p className="text-center text-slate-500 font-semibold py-16">No articles in this category yet.</p>
            )}
        </>
    );
}
