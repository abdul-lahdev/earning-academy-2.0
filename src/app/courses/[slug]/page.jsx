import { notFound } from "next/navigation";
import CoursePageLayout from "@/components/Academy/CoursePageLayout";
import CourseHero from "@/components/Academy/CourseHero";
import ModulesSection from "@/components/Academy/ModulesSection";
import { courses, getCourse } from "@/components/Academy/coursesData";

export function generateStaticParams() {
    return courses.map((c) => ({ slug: c.slug }));
}

export async function generateMetadata({ params }) {
    const { slug } = await params;
    const course = getCourse(slug);
    if (!course) return {};
    return {
        title: `${course.name} (${course.subtitle})`,
        description: course.shortDesc,
    };
}

export default async function CoursePage({ params }) {
    const { slug } = await params;
    const course = getCourse(slug);
    if (!course) notFound();

    return (
        <CoursePageLayout
            hero={<CourseHero course={course} />}
            syllabus={course.syllabus}
            tools={course.tools}
            projects={course.projects}
        >
            {course.modules && <ModulesSection modules={course.modules} />}
        </CoursePageLayout>
    );
}
