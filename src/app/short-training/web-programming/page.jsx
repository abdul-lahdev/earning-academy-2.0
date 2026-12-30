import CoursePageLayout from "@/components/Academy/CoursePageLayout";

export default function WebProgrammingPage() {
    return (
        <CoursePageLayout
            title="Web Programming & Frontend"
            badge="Short-Term Course"
            courseImage="/images/courses/web-programming.png"
            duration="8 Weeks"
            timing="Sat & Sun (4:00 PM - 6:00 PM)"
            level="Beginner to Intermediate"
            description="Master the fundamentals of frontend code. Learn HTML5, CSS3, JavaScript ES6, and Tailwind CSS. Learn to translate Figma mockups into pixel-perfect responsive code."
            syllabus={[
                {
                    week: "Week 1-2: HTML5 & CSS3 Architecture",
                    topic: "Semantic tags, CSS selectors, box model, Flexbox, CSS grid, media queries, and layout structures."
                },
                {
                    week: "Week 3-4: Modern CSS & Tailwind CSS",
                    topic: "Tailwind styling utility configs, custom CSS variables, responsive design, components, and flex-wraps."
                },
                {
                    week: "Week 5-6: JavaScript Core ES6+",
                    topic: "Variable declarations, functions, arrays, objects, fetch API, loops, and async-await methods."
                },
                {
                    week: "Week 7-8: DOM Manipulation & Git",
                    topic: "Listening to user clicks, dynamically updating screens, working with localstorage, pushing repositories to GitHub, and deployment."
                }
            ]}
            tools={["HTML5", "CSS3", "JavaScript ES6+", "Tailwind CSS", "VS Code", "GitHub"]}
            projects={[
                "Pixel-Perfect Landing Page built from a Figma mockup",
                "Interactive Expense Tracker using LocalStorage",
                "Dynamic Weather Dashboard pulling third-party API data"
            ]}
        />
    );
}
