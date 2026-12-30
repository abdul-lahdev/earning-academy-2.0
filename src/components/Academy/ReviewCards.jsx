"use client";
import { useEffect, useState } from "react";
import Image from "next/image";
import { Play, X } from "lucide-react";

function initials(name) {
    return name
        .split(" ")
        .map((part) => part[0])
        .slice(0, 2)
        .join("")
        .toUpperCase();
}

function QuoteMark({ className }) {
    return (
        <svg viewBox="0 0 48 36" fill="currentColor" className={className} aria-hidden="true">
            <path d="M0 36V22.5C0 9.9 6.6 2.4 19.8 0l2.1 5.1C15.3 6.9 12 10.8 11.7 16.5H21V36H0zm27 0V22.5C27 9.9 33.6 2.4 46.8 0l2.1 5.1C42.3 6.9 39 10.8 38.7 16.5H48V36H27z" />
        </svg>
    );
}

function Avatar({ review, size }) {
    const big = size === "lg";
    const box = big ? "w-40 h-40 md:w-44 md:h-44" : "w-12 h-12";
    return (
        <div
            className={`relative ${box} shrink-0 rounded-full overflow-hidden bg-[#f41f11]/8 border-[3px] border-white shadow-[0_10px_30px_-12px_rgba(18,4,2,0.35)]`}
        >
            {review.photo ? (
                <Image src={review.photo} alt={review.name} fill sizes={big ? "176px" : "48px"} className="object-cover" />
            ) : (
                <span
                    className={`absolute inset-0 flex items-center justify-center font-black text-[#f41f11] ${big ? "text-4xl" : "text-[15px]"}`}
                >
                    {initials(review.name)}
                </span>
            )}
        </div>
    );
}

function Role({ review, className }) {
    return (
        <p className={className}>
            {review.role}
            {review.company && (
                <>
                    {" "}
                    <strong className="font-extrabold text-[#120402]/80">{review.company}</strong>
                </>
            )}
        </p>
    );
}

function VideoButton({ review, onPlay, dark }) {
    if (!review.video) return null;
    return (
        <button
            type="button"
            onClick={() => onPlay(review)}
            className={`inline-flex items-center gap-2 px-4 py-2 rounded-full text-[13px] font-extrabold transition-colors cursor-pointer ${
                dark
                    ? "bg-[#f41f11] text-white hover:bg-[#d91a0d]"
                    : "bg-[#f41f11]/8 text-[#f41f11] hover:bg-[#f41f11] hover:text-white"
            }`}
        >
            <Play className="w-3.5 h-3.5 fill-current" />
            Watch video
        </button>
    );
}

function FeaturedReview({ review, onPlay }) {
    return (
        <section className="relative bg-white border border-slate-200/80 rounded-[32px] p-8 md:p-12 shadow-[0_20px_50px_-25px_rgba(18,4,2,0.15)] overflow-hidden mb-12">
            <div className="absolute top-0 left-0 right-0 h-[3px] bg-[#f41f11]" />
            <div className="grid grid-cols-1 md:grid-cols-12 gap-8 md:gap-12 items-center">
                <div className="md:col-span-4 lg:col-span-3 flex flex-col items-center text-center">
                    <Avatar review={review} size="lg" />
                    <h2 className="text-[22px] font-black text-[#f41f11] tracking-tight mt-5">{review.name}</h2>
                    <Role review={review} className="text-[14px] text-slate-500 font-medium italic mt-1" />
                    {review.course && (
                        <span className="mt-3 px-3 py-1 rounded-full bg-slate-100 text-[11px] font-extrabold uppercase tracking-wider text-[#120402]/60">
                            {review.course}
                        </span>
                    )}
                </div>
                <div className="md:col-span-8 lg:col-span-9 relative">
                    <QuoteMark className="w-14 h-11 text-[#f41f11]/15 mb-4" />
                    <blockquote className="text-[18px] md:text-[22px] text-[#120402]/85 font-semibold leading-[1.6] tracking-tight">
                        {review.quote}
                    </blockquote>
                    <QuoteMark className="w-14 h-11 text-[#f41f11]/15 mt-4 ml-auto rotate-180" />
                    <div className="mt-2">
                        <VideoButton review={review} onPlay={onPlay} dark />
                    </div>
                </div>
            </div>
        </section>
    );
}

function ReviewCard({ review, onPlay }) {
    return (
        <article className="break-inside-avoid mb-6 relative bg-white border border-slate-200/80 rounded-[26px] p-7 shadow-[0_8px_30px_-14px_rgba(18,4,2,0.1)] transition-all duration-300 hover:border-[#f41f11]/30 hover:shadow-[0_18px_40px_-18px_rgba(244,31,17,0.2)]">
            <QuoteMark className="w-9 h-7 text-[#f41f11]/20" />
            <blockquote className="text-[15px] text-[#4d403d]/90 font-medium leading-[1.7] mt-4">{review.quote}</blockquote>

            {review.video && (
                <div className="mt-5">
                    <VideoButton review={review} onPlay={onPlay} />
                </div>
            )}

            <div className="flex items-center gap-3.5 mt-6 pt-5 border-t border-slate-100">
                <Avatar review={review} />
                <div className="min-w-0">
                    <h3 className="text-[15.5px] font-black text-[#f41f11] tracking-tight leading-tight">{review.name}</h3>
                    <Role review={review} className="text-[13px] text-slate-500 font-medium italic mt-0.5" />
                </div>
                {review.course && (
                    <span className="ml-auto shrink-0 px-2.5 py-1 rounded-full bg-slate-100 text-[10.5px] font-extrabold uppercase tracking-wider text-[#120402]/55">
                        {review.course}
                    </span>
                )}
            </div>
        </article>
    );
}

function VideoModal({ review, onClose }) {
    useEffect(() => {
        const onKey = (e) => e.key === "Escape" && onClose();
        window.addEventListener("keydown", onKey);
        const prev = document.body.style.overflow;
        document.body.style.overflow = "hidden";
        return () => {
            window.removeEventListener("keydown", onKey);
            document.body.style.overflow = prev;
        };
    }, [onClose]);

    return (
        <div
            className="fixed inset-0 z-[100] bg-[#120402]/80 backdrop-blur-sm flex items-center justify-center p-4"
            onClick={onClose}
            role="dialog"
            aria-modal="true"
            aria-label={`${review.name}'s video review`}
        >
            <div className="relative w-full max-w-4xl" onClick={(e) => e.stopPropagation()}>
                <button
                    type="button"
                    onClick={onClose}
                    aria-label="Close video"
                    className="absolute -top-12 right-0 w-10 h-10 rounded-full bg-white/10 text-white flex items-center justify-center hover:bg-white/20 transition-colors cursor-pointer"
                >
                    <X className="w-5 h-5" />
                </button>
                <div className="aspect-video rounded-2xl overflow-hidden bg-black">
                    <iframe
                        src={`https://www.youtube-nocookie.com/embed/${review.video}?autoplay=1&rel=0`}
                        title={`${review.name}'s video review`}
                        allow="autoplay; encrypted-media; picture-in-picture"
                        allowFullScreen
                        className="w-full h-full"
                    />
                </div>
            </div>
        </div>
    );
}

export default function ReviewCards({ reviews }) {
    const [playing, setPlaying] = useState(null);
    const featured = reviews.find((r) => r.featured);
    const rest = reviews.filter((r) => r !== featured);

    return (
        <>
            {featured && <FeaturedReview review={featured} onPlay={setPlaying} />}

            <div className="columns-1 md:columns-2 lg:columns-3 gap-6">
                {rest.map((review, idx) => (
                    <ReviewCard key={`${review.name}-${idx}`} review={review} onPlay={setPlaying} />
                ))}
            </div>

            {playing && <VideoModal review={playing} onClose={() => setPlaying(null)} />}
        </>
    );
}
