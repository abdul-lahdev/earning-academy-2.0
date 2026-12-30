import CoursePageLayout from "@/components/Academy/CoursePageLayout";

export default function VideoAdvertisingPage() {
    return (
        <CoursePageLayout
            title="Video Advertising & Editing"
            badge="Short-Term Course"
            courseImage="/images/courses/video-advertising.png"
            duration="6 Weeks"
            timing="Sat & Sun (2:00 PM - 4:00 PM)"
            level="Beginner to Intermediate"
            description="Master video post-production. Learn Adobe Premiere Pro and After Effects to create high-converting social media reels, TikTok ads, and SaaS promotions."
            syllabus={[
                {
                    week: "Week 1-2: Adobe Premiere Pro Essentials",
                    topic: "Importing footage, timeline cuts, keyframing scale & position, audio sync, sound effects, and color grading."
                },
                {
                    week: "Week 3-4: Motion Graphics in After Effects",
                    topic: "Text typography animations, kinetic texts, shape animations, lower thirds, mask tracking, and green screen keys."
                },
                {
                    week: "Week 5: Ad Creativity & Scripting Hook",
                    topic: "Editing for user retention, text hook placements, micro-captions orchestration, and pacing cuts."
                },
                {
                    week: "Week 6: Export Optimization & Portfolio",
                    topic: "High-quality codecs configuration for social platforms, audio mastering, portfolio edits showcase."
                }
            ]}
            tools={["Adobe Premiere Pro", "Adobe After Effects", "Audition", "CapCut Pro"]}
            projects={[
                "30-Second Commercial Product Video Promo",
                "High-Retention TikTok/Instagram Reel with captions and sound effects",
                "SaaS Product Walkthrough Screencast Video Edit"
            ]}
        />
    );
}
