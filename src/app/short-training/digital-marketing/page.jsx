import CoursePageLayout from "@/components/Academy/CoursePageLayout";

export default function DigitalMarketingPage() {
    return (
        <CoursePageLayout
            title="Digital Marketing Masterclass"
            badge="Short-Term Course"
            courseImage="/images/courses/digital-marketing.png"
            duration="6 Weeks"
            timing="Mon & Wed (8:00 PM - 10:00 PM)"
            level="Beginner to Intermediate"
            description="Learn meta advertising, SEO optimization, copy structures, and content strategies. Master marketing analytics to drive organic traffic and convert audience leads."
            syllabus={[
                {
                    week: "Week 1: Fundamentals of Digital Growth",
                    topic: "Audience demographics, customer persona building, mapping marketing funnels, and copywriting structures."
                },
                {
                    week: "Week 2-3: Meta Advertising (Facebook & Instagram)",
                    topic: "Setting up Business Manager, pixel setup, standard events tracking, custom audiences, retargeting, and copy audits."
                },
                {
                    week: "Week 4-5: Search Engine Optimization (SEO)",
                    topic: "Keyword research, technical audits, on-page optimization, structural linking, and Google Search Console tools."
                },
                {
                    week: "Week 6: Analytics & Conversion Optimization",
                    topic: "Google Analytics 4 event logs, heatmaps configuration, A/B testing, and ROI reports."
                }
            ]}
            tools={["Meta Ads Manager", "Google Analytics 4", "Semrush", "Google Tag Manager"]}
            projects={[
                "End-to-End Meta Ads Campaign Strategy Outline",
                "Technical SEO Keyword & Link-Building Strategy Sheet",
                "Marketing Funnel Conversion Landing Page Copy Audit"
            ]}
        />
    );
}
