"use client";
import { useEffect, useState } from "react";
import { Check, Link2 } from "lucide-react";

// Highlights the section currently being read.
export function ArticleToc({ headings }) {
    const [activeId, setActiveId] = useState(headings[0]?.id);

    useEffect(() => {
        const els = headings.map((h) => document.getElementById(h.id)).filter(Boolean);
        if (!els.length) return;
        const observer = new IntersectionObserver(
            (entries) => {
                const visible = entries.filter((e) => e.isIntersecting).sort((a, b) => a.boundingClientRect.top - b.boundingClientRect.top);
                if (visible[0]) setActiveId(visible[0].target.id);
            },
            { rootMargin: "-120px 0px -65% 0px" }
        );
        els.forEach((el) => observer.observe(el));
        return () => observer.disconnect();
    }, [headings]);

    if (!headings.length) return null;

    return (
        <nav aria-label="In this article">
            <p className="text-[12px] font-extrabold uppercase tracking-[0.12em] text-[#120402]/50 mb-4">In this article</p>
            <ol className="space-y-1 border-l border-slate-200">
                {headings.map((h) => {
                    const active = h.id === activeId;
                    return (
                        <li key={h.id}>
                            <a
                                href={`#${h.id}`}
                                className={`block -ml-px pl-4 py-1.5 border-l-2 text-[13.5px] leading-snug transition-colors ${
                                    h.level === 3 ? "pl-7 text-[13px]" : ""
                                } ${
                                    active
                                        ? "border-[#f41f11] text-[#f41f11] font-bold"
                                        : "border-transparent text-slate-500 font-medium hover:text-[#120402]"
                                }`}
                            >
                                {h.text}
                            </a>
                        </li>
                    );
                })}
            </ol>
        </nav>
    );
}

function Icon({ name }) {
    const paths = {
        linkedin:
            "M20.45 20.45h-3.56v-5.57c0-1.33-.02-3.04-1.85-3.04-1.86 0-2.14 1.45-2.14 2.94v5.67H9.35V9h3.41v1.56h.05c.48-.9 1.64-1.85 3.37-1.85 3.6 0 4.27 2.37 4.27 5.46v6.28zM5.34 7.43a2.06 2.06 0 1 1 0-4.13 2.06 2.06 0 0 1 0 4.13zM7.12 20.45H3.56V9h3.56v11.45z",
        facebook:
            "M24 12.07C24 5.41 18.63 0 12 0S0 5.4 0 12.07C0 18.1 4.39 23.1 10.13 24v-8.44H7.08v-3.49h3.04V9.41c0-3.02 1.8-4.7 4.54-4.7 1.31 0 2.68.24 2.68.24v2.97h-1.5c-1.5 0-1.96.93-1.96 1.89v2.26h3.33l-.53 3.5h-2.8V24C19.62 23.1 24 18.1 24 12.07z",
        x: "M18.24 2.25h3.31l-7.23 8.26 8.5 11.24h-6.65l-5.21-6.82-5.97 6.82H1.68l7.73-8.84L1.25 2.25h6.83l4.71 6.23 5.45-6.23zm-1.16 17.52h1.83L7.08 4.13H5.12l11.96 15.64z",
        whatsapp:
            "M17.47 14.38c-.3-.15-1.76-.87-2.03-.97-.27-.1-.47-.15-.67.15-.2.3-.77.97-.94 1.17-.17.2-.35.22-.64.07-.3-.15-1.26-.46-2.39-1.47-.88-.79-1.48-1.76-1.65-2.06-.17-.3-.02-.46.13-.6.13-.14.3-.35.45-.52.15-.17.2-.3.3-.5.1-.2.05-.37-.03-.52-.07-.15-.67-1.62-.92-2.22-.24-.58-.49-.5-.67-.51h-.57c-.2 0-.52.07-.79.37-.27.3-1.04 1.02-1.04 2.48s1.07 2.88 1.21 3.08c.15.2 2.1 3.2 5.08 4.49.71.31 1.26.49 1.69.63.71.22 1.36.19 1.87.12.57-.09 1.76-.72 2.01-1.41.25-.7.25-1.29.17-1.41-.07-.13-.27-.2-.57-.35zM12.05 21.8h-.01a9.87 9.87 0 0 1-5.03-1.38l-.36-.21-3.74.98 1-3.65-.24-.37a9.86 9.86 0 0 1-1.51-5.26c0-5.45 4.44-9.88 9.9-9.88 2.64 0 5.12 1.03 6.99 2.9a9.82 9.82 0 0 1 2.89 6.99c0 5.45-4.44 9.88-9.89 9.88zm8.41-18.3A11.82 11.82 0 0 0 12.05 0C5.5 0 .16 5.34.16 11.89c0 2.1.55 4.14 1.59 5.95L.06 24l6.3-1.65a11.88 11.88 0 0 0 5.68 1.45h.01c6.55 0 11.89-5.34 11.89-11.89 0-3.18-1.24-6.16-3.48-8.41z",
    };
    return (
        <svg viewBox="0 0 24 24" fill="currentColor" className="w-4 h-4" aria-hidden="true">
            <path d={paths[name]} />
        </svg>
    );
}

export function ShareButtons({ title, label = true }) {
    const [copied, setCopied] = useState(false);

    const share = (network) => {
        const url = encodeURIComponent(window.location.href.split("#")[0]);
        const text = encodeURIComponent(title);
        const links = {
            linkedin: `https://www.linkedin.com/sharing/share-offsite/?url=${url}`,
            facebook: `https://www.facebook.com/sharer/sharer.php?u=${url}`,
            x: `https://twitter.com/intent/tweet?url=${url}&text=${text}`,
            whatsapp: `https://wa.me/?text=${text}%20${url}`,
        };
        window.open(links[network], "_blank", "noopener,noreferrer");
    };

    const copy = async () => {
        try {
            await navigator.clipboard.writeText(window.location.href.split("#")[0]);
            setCopied(true);
            setTimeout(() => setCopied(false), 2000);
        } catch {
            /* clipboard blocked: ignore */
        }
    };

    const btn =
        "w-9 h-9 rounded-full border border-slate-200 bg-white text-[#120402]/70 flex items-center justify-center hover:bg-[#f41f11] hover:border-[#f41f11] hover:text-white transition-colors cursor-pointer";

    return (
        <div>
            {label && <p className="text-[12px] font-extrabold uppercase tracking-[0.12em] text-[#120402]/50 mb-3">Share this article</p>}
            <div className="flex items-center gap-2">
                {[
                    ["linkedin", "LinkedIn"],
                    ["facebook", "Facebook"],
                    ["x", "X"],
                    ["whatsapp", "WhatsApp"],
                ].map(([key, name]) => (
                    <button key={key} type="button" onClick={() => share(key)} aria-label={`Share on ${name}`} className={btn}>
                        <Icon name={key} />
                    </button>
                ))}
                <button type="button" onClick={copy} aria-label="Copy link" className={btn}>
                    {copied ? <Check className="w-4 h-4" /> : <Link2 className="w-4 h-4" />}
                </button>
            </div>
        </div>
    );
}
