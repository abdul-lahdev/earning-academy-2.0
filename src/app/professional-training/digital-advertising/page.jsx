import CoursePageLayout from "@/components/Academy/CoursePageLayout";

export default function DigitalAdvertisingProfessionalPage() {
    return (
        <CoursePageLayout
            title="Digital Advertising & Sales Operations"
            badge="Professional Program"
            courseImage="/images/courses/digital-advertising.png"
            duration="12 Weeks"
            timing="Tue & Thu (8:00 PM - 10:00 PM)"
            level="Intermediate to Advanced"
            description="Our flagship professional marketing program. Master advanced programmatic ad buys, high-budget scale optimization, and agency sales pipelines."
            syllabus={[
                {
                    week: "Week 1-3: Corporate Funnel Architecture",
                    topic: "Custom conversion models, multi-touch attribution, value-based optimizations, and enterprise brand strategies."
                },
                {
                    week: "Week 4-6: Meta Ads Scaling & Scripts",
                    topic: "CBO/ABO optimization, automated target rules, lookalike variables, dynamic ad structures, and target scripts."
                },
                {
                    week: "Week 7-9: Google Search & YouTube Ads",
                    topic: "AdWords account architecture, keyword match variants, bid strategies, display network setups, and YouTube placements."
                },
                {
                    week: "Week 10-12: Agency Operations & Client Sales",
                    topic: "Closing retainer contracts, client audits creation, invoice management, reporting dashboard layouts, and contract negotiation."
                }
            ]}
            tools={["Meta Ads Manager", "Google Ads Editor", "Google Tag Manager", "Zapier", "GoHighLevel"]}
            projects={[
                "Enterprise Meta & Google Omni-Channel Scaling Blueprint",
                "Automated Retention Retargeting Flow with Webhooks",
                "Complete Client Business Audit Pitch Deck & Retainer Contract"
            ]}
        />
    );
}
