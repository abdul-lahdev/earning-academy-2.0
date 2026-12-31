import { notFound } from "next/navigation";
import CoursePageLayout from "@/components/Academy/CoursePageLayout";
import CourseHero from "@/components/Academy/CourseHero";
import ModulesSection from "@/components/Academy/ModulesSection";
import PillarsSection from "@/components/Academy/PillarsSection";
import IndustrySection from "@/components/Academy/IndustrySection";
import PracticalSection from "@/components/Academy/PracticalSection";
import OpportunitiesSection from "@/components/Academy/OpportunitiesSection";
import WhoSection from "@/components/Academy/WhoSection";
import DetailsSection from "@/components/Academy/DetailsSection";
import FaqSection from "@/components/Academy/FaqSection";
import ApplySection from "@/components/Academy/ApplySection";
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
            {course.modules && (
                <>
                    <ModulesSection modules={course.modules} slug={course.slug} />
                    <PillarsSection />
                    <IndustrySection />
                    <PracticalSection />
                    {course.opportunities && <OpportunitiesSection opportunities={course.opportunities} />}
                    {course.audience && <WhoSection audience={course.audience} />}
                    <DetailsSection />
                    {course.faqs && <FaqSection faqs={course.faqs} />}
                    {course.applyText && <ApplySection course={course} />}
                </>
            )}
        </CoursePageLayout>
    );
}
