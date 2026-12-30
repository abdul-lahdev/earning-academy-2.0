// Blog posts shown on /blog and /blog/[slug].
// NOTE: these are SAMPLE posts written to preview the layout — review, edit or replace them
// before launch. Cover images in /public/images/blog are temporary Unsplash stock photos.
//
// Post body is a list of blocks:
//   { type: "p",  text: "..." }          paragraph
//   { type: "h2", text: "..." }          section heading
//   { type: "ul", items: ["...", "..."] } bullet list
//   { type: "h3", text: "..." }          sub-heading
//   { type: "quote", text: "..." }       highlighted callout
//   { type: "tip", title: "...", text: "..." } boxed tip
//
// Optional per post: takeaways (list shown at the top), faqs ([{ q, a }]) and
// courseSlug (the course promoted in the sidebar).

export const blogCategories = ["Freelancing", "Development", "Design", "Marketing", "Careers"];

export const posts = [
    {
        slug: "how-to-land-your-first-freelance-client",
        title: "How to land your first freelance client",
        excerpt:
            "The first client is the hardest. Here is a practical way to get there without waiting for the perfect portfolio.",
        category: "Freelancing",
        cover: "/images/blog/freelancing.webp",
        author: "Jetnetix Academy",
        date: "2026-12-18",
        readTime: "6 min read",
        featured: true,
        courseSlug: "code-ai",
        takeaways: ["Offer one clear service instead of many.", "Three strong proof pieces are enough to start.", "Write proposals about the client's problem, not your skills.", "Price your first project to win a great review."],
        faqs: [
            { q: "How long does it take to get the first client?", a: "It varies, but most beginners who send focused proposals every day see their first reply within a few weeks." },
            { q: "Do I need a paid freelancing account?", a: "No. Start on free profiles and personal outreach; upgrade only once you are getting regular work." },
        ],
        body: [
            { type: "p", text: "Most new freelancers get stuck in the same loop: no clients because there is no portfolio, and no portfolio because there are no clients. The way out is to stop treating your first project as a career-defining moment and treat it as a stepping stone." },
            { type: "h2", text: "1. Pick one service, not five" },
            { type: "p", text: "\"I do web design, logos, SEO and video editing\" sounds flexible, but clients read it as \"not really an expert at any of them.\" Choose the one skill you are strongest at and describe it in a single sentence a client can understand." },
            { type: "h2", text: "2. Build three proof pieces" },
            { type: "p", text: "You do not need ten projects. You need three pieces of work that look like what your client wants to buy. If you have no real clients yet, redesign a local business's website, run a mock ad campaign, or rebuild a popular landing page and explain your decisions." },
            { type: "tip", title: "How to get started", text: "Pick one local business this week, redesign one page for it, and write a short note on what you changed and why. That single piece is your first proof." },
            { type: "h2", text: "3. Write proposals about the client, not about you" },
            { type: "ul", items: [
                "Open with their problem in your own words.",
                "Explain in two or three lines how you would solve it.",
                "Link to the one proof piece that is closest to their project.",
                "End with a simple question so they have a reason to reply.",
            ] },
            { type: "quote", text: "A short proposal that shows you read the job post beats a long one that lists every skill you have." },
            { type: "h2", text: "4. Price to win the first review" },
            { type: "p", text: "Your first goal is a five-star review and a happy client, not maximum profit. Price fairly, over-deliver on communication, and raise your rate after your first few completed projects." },
        ],
    },
    {
        slug: "frontend-skills-that-get-you-hired",
        title: "The frontend skills clients actually pay for",
        excerpt:
            "Frameworks change every year. These are the fundamentals that keep showing up in real client projects.",
        category: "Development",
        cover: "/images/blog/web-dev.webp",
        author: "Jetnetix Academy",
        date: "2026-12-10",
        readTime: "5 min read",
        courseSlug: "code-ai",
        takeaways: ["Responsive layouts matter more than the latest framework.", "Go deep on one stack, such as React and Next.js.", "Deployment, Git and basic SEO win repeat clients."],
        faqs: [
            { q: "Should I learn React or another framework first?", a: "React is the most requested in client work, so it is a safe first choice. The fundamentals transfer to any framework later." },
        ],
        body: [
            { type: "p", text: "It is easy to feel behind when a new framework trends every few months. In practice, most client work comes down to a small set of skills done well." },
            { type: "h2", text: "Responsive layouts that don't break" },
            { type: "p", text: "Clients test on their own phone first. If your layout breaks on a small screen, nothing else matters. Get comfortable with flexbox, grid and mobile-first CSS." },
            { type: "h2", text: "One framework, properly" },
            { type: "p", text: "Pick React and Next.js and go deep: routing, data fetching, forms and deployment. Knowing one stack well is worth more than a shallow look at four." },
            { type: "h2", text: "The boring parts" },
            { type: "ul", items: [
                "Git and clean commit history",
                "Deploying to a live URL the client can open",
                "Basic SEO: titles, meta descriptions and fast pages",
                "Writing a short handover note so the client can update content",
            ] },
            { type: "p", text: "These are rarely in tutorials, but they are exactly what makes a client hire you again." },
        ],
    },
    {
        slug: "design-portfolio-that-wins-clients",
        title: "What makes a design portfolio win clients",
        excerpt:
            "Clients don't hire the prettiest portfolio. They hire the one that shows how you think.",
        category: "Design",
        cover: "/images/blog/design.webp",
        author: "Jetnetix Academy",
        date: "2026-12-02",
        readTime: "4 min read",
        courseSlug: "design-ai",
        takeaways: ["Show the reasoning behind each project.", "Before-and-after comparisons build trust quickly.", "Four explained projects beat twenty thumbnails."],
        body: [
            { type: "p", text: "A wall of nice-looking images tells a client you can make things look good. It does not tell them you can solve their problem." },
            { type: "h2", text: "Show the before and after" },
            { type: "p", text: "For each project, show what the brand or screen looked like before, what was wrong with it, and what you changed. Even a simple redesign becomes convincing when the reasoning is visible." },
            { type: "h2", text: "Fewer, stronger projects" },
            { type: "p", text: "Four well-explained projects beat twenty thumbnails. Remove anything you would not want to be hired to do again." },
            { type: "quote", text: "Your portfolio is a sales page. Every project on it should make the next client more confident." },
        ],
    },
    {
        slug: "running-your-first-ad-campaign",
        title: "Running your first paid ad campaign: a beginner checklist",
        excerpt:
            "Before you spend a single rupee on ads, make sure these basics are in place.",
        category: "Marketing",
        cover: "/images/blog/marketing.webp",
        author: "Jetnetix Academy",
        date: "2026-11-24",
        readTime: "5 min read",
        courseSlug: "marketing-ai",
        takeaways: ["Decide the single action you want before launching.", "Fix tracking and the landing page first.", "Change one variable at a time after launch."],
        faqs: [
            { q: "How much budget do I need to start?", a: "Start with a small daily budget you are comfortable losing while you learn, then scale what works." },
        ],
        body: [
            { type: "p", text: "Paid ads can grow a business quickly, or burn a budget just as quickly. Most early mistakes happen before the campaign even starts." },
            { type: "h2", text: "Before you launch" },
            { type: "ul", items: [
                "Know the one action you want people to take.",
                "Make sure the landing page loads fast and matches the ad.",
                "Install tracking so you can see which ads lead to results.",
                "Start with a small daily budget you are comfortable losing while you learn.",
            ] },
            { type: "h2", text: "After you launch" },
            { type: "p", text: "Give a campaign enough time to collect data before changing it. Then change one thing at a time — the audience, the creative or the offer — so you know what actually made the difference." },
        ],
    },
    {
        slug: "using-ai-tools-without-losing-your-skills",
        title: "Using AI tools without losing your own skills",
        excerpt:
            "AI can make you faster, but only if you still understand the work. Here's how to use it well while learning.",
        category: "Careers",
        cover: "/images/blog/ai-tools.webp",
        author: "Jetnetix Academy",
        date: "2026-11-15",
        readTime: "4 min read",
        courseSlug: "code-ai",
        takeaways: ["Ask AI to explain, not only to produce.", "Attempt the task yourself before comparing.", "Clients pay for judgment, not for tool output."],
        body: [
            { type: "p", text: "AI assistants can write code, draft copy and suggest designs in seconds. For a learner, that is both a shortcut and a trap." },
            { type: "h2", text: "Use it to explain, not just to produce" },
            { type: "p", text: "When an assistant gives you an answer, ask it why. If you cannot explain the result to a client in your own words, you are not ready to ship it." },
            { type: "h2", text: "Do it yourself first" },
            { type: "p", text: "Try the task on your own, then compare with what the tool suggests. You will learn faster from the difference than from copying the answer." },
            { type: "quote", text: "Clients pay for judgment. Tools make you faster; understanding makes you valuable." },
        ],
    },
    {
        slug: "choosing-the-right-tech-field",
        title: "Development, design or marketing? How to choose your field",
        excerpt:
            "Not sure where to start? A few honest questions can point you to the field that fits you best.",
        category: "Careers",
        cover: "/images/blog/portfolio.webp",
        author: "Jetnetix Academy",
        date: "2026-11-05",
        readTime: "5 min read",
        courseSlug: "marketing-ai",
        takeaways: ["Choose based on how you like to work, not only market demand.", "Development suits problem-solvers, design suits visual thinkers, marketing suits testers.", "Counseling can help you decide before you commit."],
        body: [
            { type: "p", text: "All three fields can lead to a solid freelance income. The right one depends less on the market and more on how you like to work." },
            { type: "h2", text: "You might enjoy development if…" },
            { type: "p", text: "You like solving puzzles, don't mind getting stuck, and get satisfaction from making something work." },
            { type: "h2", text: "You might enjoy design if…" },
            { type: "p", text: "You notice when something looks off, enjoy visual details, and like turning ideas into something people can see." },
            { type: "h2", text: "You might enjoy marketing if…" },
            { type: "p", text: "You are curious about why people buy, like testing ideas, and enjoy watching numbers move." },
            { type: "p", text: "Still unsure? Talk to our counselors — helping you choose is the first step of every program." },
        ],
    },
];

// Turns a heading into an anchor id, e.g. "1. Pick one service" -> "1-pick-one-service"
export function slugify(text) {
    return text
        .toLowerCase()
        .replace(/[^a-z0-9\s-]/g, "")
        .trim()
        .replace(/\s+/g, "-");
}

export function getPost(slug) {
    return posts.find((p) => p.slug === slug);
}

export function formatDate(iso) {
    return new Date(iso + "T00:00:00").toLocaleDateString("en-GB", {
        day: "numeric",
        month: "short",
        year: "numeric",
    });
}
