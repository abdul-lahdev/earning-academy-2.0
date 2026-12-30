import CoursePageLayout from "@/components/Academy/CoursePageLayout";

export default function WebDesigningPage() {
    return (
        <CoursePageLayout
            title="Web Designing & UI/UX"
            badge="Short-Term Course"
            courseImage="/images/courses/web-designing.png"
            duration="8 Weeks"
            timing="Mon & Wed (6:00 PM - 8:00 PM)"
            level="Beginner to Intermediate"
            description="Bridge the gap between design aesthetics and interactive functionality. Master wireframing, responsive layouts, design systems, and Figma UI/UX prototypes."
            syllabus={[
                {
                    week: "Week 1-2: Introduction to UI/UX Paradigms",
                    topic: "User journey mapping, wireframing, low-fidelity structures, information hierarchy, and user intent analysis."
                },
                {
                    week: "Week 3-4: UI Design in Figma",
                    topic: "Auto-layout, custom components, typography scales, design variables, variants, and component libraries."
                },
                {
                    week: "Week 5-6: Advanced Prototyping & Motion",
                    topic: "Interactive animations, smart-animating panels, hover transitions, modal popups, and client walkthrough setups."
                },
                {
                    week: "Week 7-8: Responsive Systems & Design Hand-offs",
                    topic: "Configuring layouts for desktop, tablet, and mobile, design audit reports, dev handoff scoping, and exporting assets."
                }
            ]}
            tools={["Figma", "FigJam", "Adobe Illustrator", "LottieFiles"]}
            projects={[
                "SaaS Dashboard UI Prototype",
                "High-Converting Landing Page with responsive screens",
                "Interactive E-commerce mobile app mockup"
            ]}
        />
    );
}
