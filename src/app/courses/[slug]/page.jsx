import { notFound } from "next/navigation";
import CoursePageLayout from "@/components/Academy/CoursePageLayout";
import { courses, getCourse } from "@/components/Academy/coursesData";

export function generateStaticParams() {
    return courses.map((c) => ({ slug: c.slug }));
}

export async function generateMetadata({ params }) {
    const { slug } = await params;
    const course = getCourse(slug);
    if (!course) return {};
    return {
        title: `${course.name} (${course.subtitle}) | Jetnetix Academy`,
        description: course.shortDesc,
    };
}

export default async function CoursePage({ params }) {
    const { slug } = await params;
    const course = getCourse(slug);
    if (!course) notFound();

    return (
        <CoursePageLayout
            title={course.name}
            badge={course.subtitle}
            courseImage={course.image}
            duration={course.duration}
            timing={course.timing}
            level={course.level}
            description={course.description}
            syllabus={course.syllabus}
            tools={course.tools}
            projects={course.projects}
        />
    );
}
