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
        // Client-approved copy for the top of the course page
        hero: {
            background: "/images/courses/web-programming.png",
            title: "Learn to Build Websites, Applications & Digital Products.",
            tagline: "Build digital products. Learn to develop solutions. Turn technology into opportunities.",
            text: "Technology is changing how websites, applications and software products are built. But successful development requires more than knowing how to use AI tools. It requires understanding how things work, solving problems and turning ideas into functional digital solutions. At The Earning Academy, you'll develop practical web and software development skills, integrate AI into your workflow and understand how these skills apply to professional projects, freelancing and business.",
        },
        // Client-approved copy for the closing application section
        applyText:
            "Interested in joining Code & AI? Tell us what interests you about learning web development, application development and AI-powered software development. Submit your application and our admissions team will contact you to discuss eligibility and upcoming batch details.",
        // Client-approved copy for "Frequently Asked Questions"
        faqs: [
            {
                q: "Do I need previous experience?",
                a: "Entry requirements will be stated on the individual training page. The first module builds foundations; later modules may require prior knowledge.",
            },
            {
                q: "Will I work on practical projects?",
                a: "Practical exercises and project work are part of the learning approach. Each module has a practical outcome, with the complete track building broader development experience.",
            },
            {
                q: "Will I learn how to use AI in this profession?",
                a: "Yes. AI-assisted development is integrated into research, coding assistance, debugging and problem-solving. You'll also learn to understand and validate the code you use.",
            },
            {
                q: "Are classes online?",
                a: "No. All classes are conducted physically at The Earning Academy premises in Karachi. Online batches are not offered.",
            },
            {
                q: "Does completing the training guarantee a job or clients?",
                a: "No. The training develops professional skills and helps you understand career and business pathways. Employment and earning opportunities depend on individual performance and market conditions.",
            },
        ],
        // Client-approved copy for "Who Should Consider This Training?"
        audience: [
            "Students and beginners interested in technology",
            "Aspiring web developers",
            "Designers moving into frontend work",
            "Professionals upgrading development skills",
            "Aspiring entrepreneurs interested in digital products",
        ],
        // Client-approved copy for "Where Can This Training Take You?"
        opportunities: {
            employment: [
                "Frontend Developer",
                "Junior Web Developer",
                "Web Application Developer",
                "Software Development Associate",
            ],
            freelancing: [
                "Website development",
                "Frontend development",
                "Custom web applications",
                "API integration",
                "Website maintenance and improvements",
            ],
            business: [
                "Independent web development services",
                "Development agency",
                "Local and international client work",
                "Software products or SaaS ideas",
            ],
        },
        // Client-approved copy, one month each. Replaces the old syllabus block on the course page.
        modules: [
            {
                name: "AI-Powered Web Design & Frontend Development",
                description: "Learn how to turn ideas and visual concepts into responsive, functional website interfaces.",
                outline: [
                    "Introduction to the web and frontend development",
                    "HTML fundamentals and website structure",
                    "CSS, styling, layouts and responsive design",
                    "JavaScript fundamentals and interactive elements",
                    "Modern frontend development concepts",
                    "Building responsive website interfaces",
                    "Using AI for design assistance, coding support and debugging",
                    "Practical website development exercises",
                    "Portfolio-oriented website project",
                ],
                outcome: "Develop a responsive website interface and understand how to turn a design concept into a working frontend experience.",
            },
            {
                name: "AI-Powered Web Development",
                description: "Move beyond the visual interface and understand how functional websites and web applications work.",
                outline: [
                    "Introduction to backend development",
                    "Server-side programming concepts",
                    "Backend architecture and application structure",
                    "Database fundamentals and data management",
                    "Working with APIs and integrations",
                    "User authentication and application logic",
                    "Connecting frontend and backend systems",
                    "AI-assisted development and debugging workflows",
                    "Building functional web application features",
                    "Practical application development project",
                ],
                outcome: "Build a functional web application with frontend, backend and database components.",
            },
            {
                name: "AI-Powered Application & SaaS Development",
                description: "Understand how modern applications and SaaS products are planned, developed and delivered.",
                outline: [
                    "Introduction to application and SaaS development",
                    "Understanding SaaS products and business models",
                    "Planning application features and user journeys",
                    "User roles, permissions and authentication",
                    "Database structures and application workflows",
                    "API integrations and third-party services",
                    "Building business application features",
                    "AI-assisted application development",
                    "Testing, deployment and production concepts",
                    "Practical SaaS / application project",
                ],
                outcome: "Develop a functional application or SaaS product prototype that demonstrates your understanding of application development.",
            },
        ],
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
    {
        // Confirmed: module names, 3 months, 3 days a week, 2 hours per class.
        // Draft, needs client approval: topics, tools, projects and level. Class days and times are not set yet.
        slug: "sales-ai",
        name: "Sales & AI",
        subtitle: "Lead Generation, Freelancing & B2B Sales",
        href: "/courses/sales-ai",
        image: "/images/courses/digital-advertising.png",
        duration: "3 Months",
        timing: "3 days per week (2 hours per class)",
        level: "Beginner to Intermediate",
        shortDesc: "Learn to find leads, win work on freelancing platforms and close deals, and use AI to research, write and follow up.",
        features: ["B2B Lead Generation", "Freelancing Platforms", "Proposals & Closing"],
        description:
            "Every skill needs someone who can sell it. Learn how to find the right prospects, start conversations across freelancing platforms, email and LinkedIn, and turn interest into signed work. Use AI to research companies, draft outreach and proposals, and automate follow-ups, while you stay in charge of the relationship.",
        syllabus: [
            {
                week: "Month 1: B2B Prospecting & Lead Generation",
                topic: "Ideal customer profiles, finding decision makers, building and cleaning lead lists, AI-assisted company research, and writing first messages.",
            },
            {
                week: "Month 2: Freelancing Platforms & Multichannel Sales",
                topic: "Upwork and Fiverr profiles, writing bids, LinkedIn and email outreach, follow-up sequences, and keeping track of every conversation.",
            },
            {
                week: "Month 3: Sales Conversion, Proposals & Business Automation",
                topic: "Discovery calls, handling objections, pricing, proposals, closing, CRM pipelines, and automating follow-ups and reports with AI.",
            },
        ],
        tools: ["LinkedIn", "Upwork", "Fiverr", "CRM Software", "Google Sheets", "AI Writing Tools"],
        projects: [
            "Researched lead list for a real type of business",
            "Freelancing profile with a set of tailored bids",
            "Multichannel outreach sequence with follow-ups",
            "Full client proposal with pricing and a CRM pipeline",
        ],
    },
];

export function getCourse(slug) {
    return courses.find((c) => c.slug === slug);
}
