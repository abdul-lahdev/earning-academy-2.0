// Single source of truth for the academy's courses.
// Used by the course pages (/courses/[slug]), the header menu, the footer and the homepage cards.
// NOTE: content below is placeholder (dummy) data — replace with real details before launch.

export const courses = [
    {
        slug: "code-ai",
        name: "Code & AI",
        subtitle: "Full Stack Development",
        href: "/courses/code-ai",
        image: "/images/courses/web-app-development.png",
        duration: "6 Months",
        timing: "Mon, Wed & Fri (7:00 PM - 9:00 PM)",
        level: "Beginner to Advanced",
        shortDesc: "Build full stack web apps with React, Next.js and Node.js, and ship AI features into real products.",
        features: ["React & Next.js", "Node.js & Databases", "AI Integrations"],
        description:
            "Go from your first line of code to deploying production-ready full stack applications. Learn modern JavaScript, React, Next.js, Node.js and databases, then use AI coding assistants and LLM APIs to build smarter apps faster — the way agencies work today.",
        syllabus: [
            {
                week: "Month 1: Web Foundations",
                topic: "HTML5, CSS3, Tailwind CSS, responsive layouts, Git & GitHub, and how the web works.",
            },
            {
                week: "Month 2: JavaScript & TypeScript",
                topic: "ES6+, async/await, fetch API, DOM, TypeScript basics, and problem-solving practice.",
            },
            {
                week: "Month 3: React & Next.js",
                topic: "Components, state, hooks, routing, server components, data fetching, and forms.",
            },
            {
                week: "Month 4: Backend & Databases",
                topic: "Node.js, REST APIs, authentication, MySQL/PostgreSQL, Prisma ORM, and security basics.",
            },
            {
                week: "Month 5: AI for Developers",
                topic: "AI pair-programming workflows, calling LLM APIs, building chatbots, RAG basics, and prompt design.",
            },
            {
                week: "Month 6: Capstone & Freelancing",
                topic: "Build and deploy a SaaS project, code reviews, Upwork/Fiverr profile setup, and client communication.",
            },
        ],
        tools: ["VS Code", "React", "Next.js", "Node.js", "Tailwind CSS", "MySQL", "GitHub", "AI Coding Assistants"],
        projects: [
            "Responsive agency website built from a Figma design",
            "Full stack task manager with authentication and a database",
            "AI-powered chatbot that answers questions about your own documents",
            "Capstone SaaS app deployed live with payments",
        ],
    },
    {
        slug: "design-ai",
        name: "Design & AI",
        subtitle: "Graphics, Social Media & UI UX",
        href: "/courses/design-ai",
        image: "/images/courses/graphic-designing.png",
        duration: "4 Months",
        timing: "Tue & Thu (6:00 PM - 8:00 PM)",
        level: "Beginner to Intermediate",
        shortDesc: "Design brands, social media creatives and app interfaces, and speed up your work with AI tools.",
        features: ["Brand & Graphics", "Social Media Creatives", "UI/UX in Figma"],
        description:
            "Learn the design skills clients pay for: logos and brand identity, scroll-stopping social media creatives, and clean UI/UX for websites and apps. Use AI image and design tools to generate ideas, mockups and variations in minutes, then refine them like a professional.",
        syllabus: [
            {
                week: "Month 1: Design Fundamentals",
                topic: "Color theory, typography, layout, composition, and getting comfortable in Photoshop & Illustrator.",
            },
            {
                week: "Month 2: Branding & Social Media",
                topic: "Logo design, brand guidelines, post & story templates, carousels, and ad creatives.",
            },
            {
                week: "Month 3: UI/UX Design",
                topic: "User research basics, wireframes, Figma components, auto layout, design systems, and prototypes.",
            },
            {
                week: "Month 4: AI Design Workflow & Portfolio",
                topic: "AI image generation, AI-assisted mockups, Canva AI, building a Behance portfolio, and finding clients.",
            },
        ],
        tools: ["Adobe Photoshop", "Adobe Illustrator", "Figma", "Canva", "AI Image Generators"],
        projects: [
            "Complete brand identity kit for a local business",
            "30-day social media content pack with templates",
            "Mobile app UI design with a clickable Figma prototype",
            "Personal portfolio published on Behance",
        ],
    },
    {
        slug: "marketing-ai",
        name: "Marketing & AI",
        subtitle: "Digital Marketing, SEO, SMM",
        href: "/courses/marketing-ai",
        image: "/images/courses/digital-marketing.png",
        duration: "3 Months",
        timing: "Sat & Sun (4:00 PM - 6:00 PM)",
        level: "Beginner to Intermediate",
        shortDesc: "Grow brands with SEO, social media and paid ads, and use AI to plan, write and analyse campaigns.",
        features: ["SEO", "Social Media Marketing", "Meta & Google Ads"],
        description:
            "Learn how businesses actually get customers online. Rank websites with SEO, grow audiences on social media, and run profitable Meta and Google ad campaigns. Use AI to research keywords, write content, plan calendars and read analytics — so you can deliver results for clients from day one.",
        syllabus: [
            {
                week: "Weeks 1-3: Digital Marketing Foundations",
                topic: "Marketing funnels, buyer personas, content strategy, and setting up Google Analytics.",
            },
            {
                week: "Weeks 4-6: SEO",
                topic: "Keyword research, on-page SEO, technical SEO basics, link building, and local SEO.",
            },
            {
                week: "Weeks 7-9: Social Media Marketing",
                topic: "Platform strategy, content calendars, reels & short video, community growth, and influencer basics.",
            },
            {
                week: "Weeks 10-12: Paid Ads & AI Marketing",
                topic: "Meta & Google Ads, targeting, retargeting, AI copywriting, reporting, and pitching clients.",
            },
        ],
        tools: ["Google Analytics", "Google Search Console", "Meta Ads Manager", "Google Ads", "Canva", "AI Writing Tools"],
        projects: [
            "Full SEO audit and keyword plan for a real website",
            "One-month social media strategy and content calendar",
            "Live Meta ad campaign with a results report",
        ],
    },
];

export function getCourse(slug) {
    return courses.find((c) => c.slug === slug);
}
