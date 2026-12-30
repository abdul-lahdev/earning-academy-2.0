import { courses } from "@/components/Academy/coursesData";

// Shared navigation structure for Header and HeaderFixed
export const navLinks = [
    {
        id: 1,
        name: "Courses",
        href: "#",
        children: courses.map((c) => ({ name: c.name, href: c.href })),
    },
    { id: 2, name: "Instructor", href: "/instructor" },
    { id: 3, name: "Student Reviews", href: "/student-reviews" },
    { id: 5, name: "Blog", href: "/blog" },
];
export const serviceCategories = [];
export const industriesData = [];
