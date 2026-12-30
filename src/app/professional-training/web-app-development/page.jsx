import CoursePageLayout from "@/components/Academy/CoursePageLayout";

export default function WebAppDevelopmentProfessionalPage() {
    return (
        <CoursePageLayout
            title="SaaS & Web Application Developer"
            badge="Professional Program"
            courseImage="/images/courses/web-app-development.png"
            duration="16 Weeks"
            timing="Sat & Sun (6:00 PM - 9:00 PM)"
            level="Intermediate to Advanced"
            description="Bridge coding logic to software business. Build database-driven multi-tenant SaaS products using Next.js App Router, React Server Components, database ORMs, OAuth, and Stripe."
            syllabus={[
                {
                    week: "Week 1-4: Advanced React & Next.js App Router",
                    topic: "React Server Components, custom hook design patterns, state management, client vs server layout structures."
                },
                {
                    week: "Week 5-8: Database Design & Prisma ORM",
                    topic: "Schema architecture, relationship structures, transactional queries, connection pool optimizations, and Prisma migrations."
                },
                {
                    week: "Week 9-12: Authentication & Billing Integrations",
                    topic: "Secure OAuth structures, route guards, JWT models, Stripe subscription checkout sessions, webhooks, and billing portals."
                },
                {
                    week: "Week 13-16: Devops, Performance & Agency Delivery",
                    topic: "Sentry logging, Vercel edge configs, middleware optimization, GitHub CI/CD workflows, pull request reviews, and agile sprint delivery."
                }
            ]}
            tools={["React.js", "Next.js 16", "PostgreSQL", "Prisma ORM", "Stripe API", "NextAuth / Kinde", "Tailwind CSS v4"]}
            projects={[
                "Multi-Tenant SaaS Application with Subscription Tier billing",
                "Real-Time Collaborative Project Dashboard with Live Updates",
                "Custom Client Portal App with automated Stripe subscription triggers"
            ]}
        />
    );
}
