import CoursePageLayout from "@/components/Academy/CoursePageLayout";

export default function GraphicDesigningPage() {
    return (
        <CoursePageLayout
            title="Graphic Designing Masterclass"
            badge="Short-Term Course"
            courseImage="/images/courses/graphic-designing.png"
            duration="6 Weeks"
            timing="Tue & Thu (6:00 PM - 8:00 PM)"
            level="Beginner to Intermediate"
            description="Master the visual fundamentals of layout typography, brand architecture, and vector assets. Learn Photoshop, Illustrator, and Figma using production design briefs."
            syllabus={[
                {
                    week: "Week 1-2: Foundations of Graphic Art",
                    topic: "Understanding color theory, typographical hierarchies, alignment structures, grids, and composition styles."
                },
                {
                    week: "Week 3-4: Vector Illustration in Adobe Illustrator",
                    topic: "Mastering the pen tool, shape builder, pathfinder, logo mark design, and typography layouts."
                },
                {
                    week: "Week 5: Image Manipulation in Photoshop",
                    topic: "Photo correction, layer masks, compositing, social media ad creative production, and color styling."
                },
                {
                    week: "Week 6: Branding & Final Packaging",
                    topic: "Building complete brand books, style guidelines, exporting formats, and portfolio packaging."
                }
            ]}
            tools={["Adobe Illustrator", "Adobe Photoshop", "Figma", "Canva Pro"]}
            projects={[
                "Company Brand Identity Guide",
                "Product Packaging Layout",
                "High-Converting Social Media Creatives Suite"
            ]}
        />
    );
}
