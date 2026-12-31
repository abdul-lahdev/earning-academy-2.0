import Link from "next/link";
import Image from "next/image";
import { notFound } from "next/navigation";
import { ArrowLeft, ArrowRight, ArrowUpRight, CheckCircle2, ChevronDown, ChevronRight, Clock, Lightbulb } from "lucide-react";
import { posts, getPost, formatDate, slugify } from "@/components/Academy/blogData";
import { getCourse } from "@/components/Academy/coursesData";
import { ArticleToc, ShareButtons } from "@/components/Academy/ArticleSidebar";

const SITE_URL = "https://academy.jetnetix.com";
const AUTHOR_AVATAR = "/logo/icon-192.png";

export function generateStaticParams() {
    return posts.map((p) => ({ slug: p.slug }));
}

export async function generateMetadata({ params }) {
    const { slug } = await params;
    const post = getPost(slug);
    if (!post) return {};
    return {
        title: post.title,
        description: post.excerpt,
        alternates: { canonical: `/blog/${post.slug}` },
        openGraph: {
            type: "article",
            title: post.title,
            description: post.excerpt,
            publishedTime: post.date,
            images: [post.cover],
        },
    };
}

function getHeadings(post) {
    const list = post.body
        .filter((b) => b.type === "h2" || b.type === "h3")
        .map((b) => ({ id: slugify(b.text), text: b.text, level: b.type === "h2" ? 2 : 3 }));
    if (post.faqs?.length) list.push({ id: "faq", text: "Frequently asked questions", level: 2 });
    return list;
}

function Block({ block }) {
    switch (block.type) {
        case "h2":
            return (
                <h2 id={slugify(block.text)} className="scroll-mt-32 text-[26px] md:text-[30px] font-black text-[#120402] tracking-tight leading-[1.2] mt-14 mb-4">
                    {block.text}
                </h2>
            );
        case "h3":
            return (
                <h3 id={slugify(block.text)} className="scroll-mt-32 text-[20px] font-extrabold text-[#120402] tracking-tight mt-9 mb-3">
                    {block.text}
                </h3>
            );
        case "ul":
            return (
                <ul className="my-6 space-y-3">
                    {block.items.map((item, i) => (
                        <li key={i} className="flex gap-3 text-[17px] text-[#3d3230] leading-[1.75]">
                            <span className="mt-[11px] w-1.5 h-1.5 rounded-full bg-[#f41f11] shrink-0" />
                            {item}
                        </li>
                    ))}
                </ul>
            );
        case "quote":
            return (
                <blockquote className="my-10 py-1 border-l-[3px] border-[#f41f11] pl-6 text-[20px] md:text-[22px] font-bold text-[#120402] leading-[1.5] tracking-tight">
                    {block.text}
                </blockquote>
            );
        case "tip":
            return (
                <div className="my-8 flex gap-4 rounded-2xl bg-[#f41f11]/[0.04] border border-[#f41f11]/15 p-5">
                    <Lightbulb className="w-5 h-5 text-[#f41f11] shrink-0 mt-0.5" />
                    <div>
                        {block.title && <p className="text-[15px] font-extrabold text-[#120402] mb-1">{block.title}</p>}
                        <p className="text-[15.5px] text-[#3d3230] leading-[1.7]">{block.text}</p>
                    </div>
                </div>
            );
        default:
            return <p className="text-[17px] text-[#3d3230] leading-[1.85] my-5">{block.text}</p>;
    }
}

function CourseCard({ course }) {
    return (
        <div className="rounded-[22px] overflow-hidden bg-[#120402] text-white">
            <div className="relative h-[130px]">
                <Image src={course.image} alt="" fill sizes="300px" className="object-cover opacity-90" />
                <div className="absolute inset-0 bg-gradient-to-t from-[#120402] to-transparent" />
            </div>
            <div className="p-6 pt-2">
                <p className="text-[11px] font-extrabold uppercase tracking-[0.12em] text-[#f41f11]">Learn it hands-on</p>
                <p className="text-[20px] font-black tracking-tight mt-1.5">{course.name}</p>
                <p className="text-[13.5px] text-white/60 font-medium mt-1">
                    {course.subtitle} · {course.duration}
                </p>
                <Link
                    href={course.href}
                    className="mt-5 inline-flex w-full items-center justify-center gap-2 px-5 py-3 rounded-full bg-[#f41f11] text-white text-[13.5px] font-extrabold hover:bg-[#d91a0d] transition-colors"
                >
                    Explore the course
                    <ArrowUpRight className="w-4 h-4" />
                </Link>
            </div>
        </div>
    );
}

export default async function BlogPostPage({ params }) {
    const { slug } = await params;
    const post = getPost(slug);
    if (!post) notFound();

    const headings = getHeadings(post);
    const course = post.courseSlug ? getCourse(post.courseSlug) : null;
    const related = posts
        .filter((p) => p.slug !== post.slug)
        .sort((a, b) => (b.category === post.category) - (a.category === post.category) || b.date.localeCompare(a.date))
        .slice(0, 3);

    const jsonLd = [
        {
            "@context": "https://schema.org",
            "@type": "BlogPosting",
            headline: post.title,
            description: post.excerpt,
            image: `${SITE_URL}${post.cover}`,
            datePublished: post.date,
            author: { "@type": "Organization", name: post.author },
            publisher: {
                "@type": "Organization",
                name: "Jetnetix Academy",
                url: SITE_URL,
                logo: { "@type": "ImageObject", url: `${SITE_URL}/logo/earning-academy-logo-2.png` },
            },
            mainEntityOfPage: `${SITE_URL}/blog/${post.slug}`,
        },
        {
            "@context": "https://schema.org",
            "@type": "BreadcrumbList",
            itemListElement: [
                { "@type": "ListItem", position: 1, name: "Home", item: SITE_URL },
                { "@type": "ListItem", position: 2, name: "Blog", item: `${SITE_URL}/blog` },
                { "@type": "ListItem", position: 3, name: post.title, item: `${SITE_URL}/blog/${post.slug}` },
            ],
        },
        ...(post.faqs?.length
            ? [
                  {
                      "@context": "https://schema.org",
                      "@type": "FAQPage",
                      mainEntity: post.faqs.map((f) => ({
                          "@type": "Question",
                          name: f.q,
                          acceptedAnswer: { "@type": "Answer", text: f.a },
                      })),
                  },
              ]
            : []),
    ];

    return (
        <div className="bg-[#fafaf9] min-h-screen text-slate-800 pt-32 md:pt-36">
            <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(jsonLd) }} />

            <div className="w-[92%] max-w-6xl mx-auto">
                {/* ─── Header ─── */}
                <header className="max-w-3xl">
                    <nav aria-label="Breadcrumb" className="flex items-center gap-1.5 text-[13px] font-semibold text-slate-500 mb-7 min-w-0">
                        <Link href="/" className="hover:text-[#f41f11] transition-colors shrink-0">Home</Link>
                        <ChevronRight className="w-3.5 h-3.5 shrink-0" />
                        <Link href="/blog" className="hover:text-[#f41f11] transition-colors shrink-0">Blog</Link>
                        <ChevronRight className="w-3.5 h-3.5 shrink-0" />
                        <span className="text-[#120402] truncate">{post.title}</span>
                    </nav>

                    {/* <Link
                        href="/blog"
                        className="inline-block px-3 py-1 rounded-full bg-[#f41f11]/8 text-[12px] font-extrabold text-[#f41f11] hover:bg-[#f41f11] hover:text-white transition-colors"
                    >
                        {post.category}
                    </Link> */}
                    <h1 className="text-[32px] sm:text-[40px] md:text-[46px] font-black text-[#120402] tracking-tight leading-[1.15] mt-4">
                        {post.title}
                    </h1>
                    <p className="text-[17px] md:text-[19px] text-slate-600 font-medium leading-[1.6] mt-4">{post.excerpt}</p>

                    <div className="flex items-center gap-3.5 mt-7">
                        <div className="relative w-11 h-11 rounded-full overflow-hidden bg-white border border-slate-200 shrink-0">
                            <Image src={AUTHOR_AVATAR} alt="" fill sizes="44px" className="object-cover" />
                        </div>
                        <div className="text-[13.5px] leading-tight">
                            <p className="font-extrabold text-[#120402]">{post.author}</p>
                            <p className="text-slate-500 font-medium mt-1 flex items-center gap-2">
                                <span>Published {formatDate(post.date)}</span>
                                <span className="w-1 h-1 rounded-full bg-slate-300" />
                                <span className="inline-flex items-center gap-1">
                                    <Clock className="w-3.5 h-3.5" />
                                    {post.readTime}
                                </span>
                            </p>
                        </div>
                    </div>
                </header>

                {/* ─── Cover ─── */}
                <div className="relative aspect-[16/9] md:aspect-[21/9] rounded-[24px] overflow-hidden mt-10 bg-slate-100">
                    <Image src={post.cover} alt="" fill priority sizes="(min-width: 1152px) 1152px, 92vw" className="object-cover" />
                </div>

                {/* ─── Body + sidebar ─── */}
                <div className="grid grid-cols-1 lg:grid-cols-[minmax(0,1fr)_290px] gap-12 xl:gap-20 mt-12">
                    <article className="min-w-0 max-w-[720px]">
                        {post.takeaways?.length > 0 && (
                            <div className="rounded-2xl bg-white border border-slate-200/80 p-6 md:p-7 mb-8">
                                <p className="text-[12px] font-extrabold uppercase tracking-[0.12em] text-[#120402]/50 mb-4">Key takeaways</p>
                                <ul className="space-y-3">
                                    {post.takeaways.map((t, i) => (
                                        <li key={i} className="flex gap-3 text-[15.5px] text-[#120402]/85 font-medium leading-[1.6]">
                                            <CheckCircle2 className="w-[18px] h-[18px] text-[#f41f11] shrink-0 mt-[3px]" />
                                            {t}
                                        </li>
                                    ))}
                                </ul>
                            </div>
                        )}

                        {/* Contents on mobile */}
                        {headings.length > 0 && (
                            <details className="lg:hidden group rounded-2xl bg-white border border-slate-200/80 mb-8">
                                <summary className="flex items-center justify-between px-6 py-4 cursor-pointer list-none text-[14px] font-extrabold text-[#120402]">
                                    In this article
                                    <ChevronDown className="w-4 h-4 text-slate-400 transition-transform group-open:rotate-180" />
                                </summary>
                                <ol className="px-6 pb-5 space-y-2.5">
                                    {headings.map((h) => (
                                        <li key={h.id} className={h.level === 3 ? "pl-4" : ""}>
                                            <a href={`#${h.id}`} className="text-[14px] text-slate-600 font-medium hover:text-[#f41f11]">
                                                {h.text}
                                            </a>
                                        </li>
                                    ))}
                                </ol>
                            </details>
                        )}

                        {post.body.map((block, i) => (
                            <Block key={i} block={block} />
                        ))}

                        {/* FAQ */}
                        {post.faqs?.length > 0 && (
                            <section className="mt-14">
                                <h2 id="faq" className="scroll-mt-32 text-[26px] md:text-[30px] font-black text-[#120402] tracking-tight mb-5">
                                    Frequently asked questions
                                </h2>
                                <div className="divide-y divide-slate-200 border-y border-slate-200">
                                    {post.faqs.map((f, i) => (
                                        <details key={i} className="group py-5">
                                            <summary className="flex items-start justify-between gap-4 cursor-pointer list-none text-[17px] font-extrabold text-[#120402]">
                                                {f.q}
                                                <ChevronDown className="w-5 h-5 text-slate-400 shrink-0 mt-0.5 transition-transform group-open:rotate-180" />
                                            </summary>
                                            <p className="text-[16px] text-[#3d3230] leading-[1.75] mt-3">{f.a}</p>
                                        </details>
                                    ))}
                                </div>
                            </section>
                        )}

                        {/* Share (mobile; desktop has it in the sidebar) */}
                        <div className="lg:hidden mt-12 pt-8 border-t border-slate-200">
                            <ShareButtons title={post.title} />
                        </div>

                        {/* Author */}
                        <div className="mt-12 flex gap-5 rounded-2xl bg-white border border-slate-200/80 p-6 md:p-7">
                            <div className="relative w-14 h-14 rounded-full overflow-hidden bg-[#fafaf9] border border-slate-200 shrink-0">
                                <Image src={AUTHOR_AVATAR} alt="" fill sizes="56px" className="object-cover" />
                            </div>
                            <div>
                                <p className="text-[12px] font-extrabold uppercase tracking-[0.12em] text-[#120402]/50">Written by</p>
                                <p className="text-[17px] font-black text-[#120402] mt-1">{post.author}</p>
                                <p className="text-[14.5px] text-slate-600 font-medium leading-[1.65] mt-2">
                                    Practical guides from our trainers, who work on real client projects in development,
                                    design and digital marketing.
                                </p>
                            </div>
                        </div>

                        {course && (
                            <div className="lg:hidden mt-8">
                                <CourseCard course={course} />
                            </div>
                        )}

                        <Link href="/blog" className="inline-flex items-center gap-2 mt-10 text-[14px] font-extrabold text-[#120402] hover:text-[#f41f11] transition-colors">
                            <ArrowLeft className="w-4 h-4" />
                            Back to all articles
                        </Link>
                    </article>

                    {/* Sidebar */}
                    <aside className="hidden lg:block">
                        <div className="sticky top-32 space-y-8">
                            <ArticleToc headings={headings} />
                            <div className="pt-8 border-t border-slate-200">
                                <ShareButtons title={post.title} />
                            </div>
                            {course && <CourseCard course={course} />}
                        </div>
                    </aside>
                </div>
            </div>

            {/* ─── Related ─── */}
            <section className="mt-24 bg-white border-t border-slate-200/80 py-20">
                <div className="w-[92%] max-w-6xl mx-auto">
                    <div className="flex items-end justify-between gap-4 mb-10">
                        <h2 className="text-[28px] md:text-[34px] font-black text-[#120402] tracking-tight">Related articles</h2>
                        <Link href="/blog" className="inline-flex items-center gap-1.5 text-[14px] font-extrabold text-[#120402] hover:text-[#f41f11] transition-colors shrink-0">
                            All articles
                            <ArrowRight className="w-4 h-4" />
                        </Link>
                    </div>
                    <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6 lg:gap-8">
                        {related.map((p) => (
                            <Link key={p.slug} href={`/blog/${p.slug}`} className="group flex flex-col">
                                <div className="relative aspect-[16/10] rounded-[20px] overflow-hidden bg-slate-100">
                                    <Image
                                        src={p.cover}
                                        alt=""
                                        fill
                                        sizes="(min-width: 1024px) 30vw, (min-width: 640px) 50vw, 100vw"
                                        className="object-cover transition-transform duration-700 group-hover:scale-105"
                                    />
                                </div>
                                <span className="text-[12px] font-extrabold uppercase tracking-[0.1em] text-[#f41f11] mt-5">{p.category}</span>
                                <h3 className="text-[19px] font-black text-[#120402] tracking-tight leading-[1.3] mt-2 group-hover:text-[#f41f11] transition-colors">
                                    {p.title}
                                </h3>
                                <p className="text-[14.5px] text-slate-600 font-medium leading-[1.6] mt-2">{p.excerpt}</p>
                                <p className="text-[13px] text-slate-500 font-semibold mt-3">
                                    {formatDate(p.date)} · {p.readTime}
                                </p>
                            </Link>
                        ))}
                    </div>
                </div>
            </section>
        </div>
    );
}
