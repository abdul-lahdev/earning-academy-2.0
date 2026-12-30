// Student reviews shown on /student-reviews.
//
// Fields:
//   name     – student's name
//   role     – what they do now, e.g. "Co-Founder of"
//   company  – optional, shown in bold after the role
//   course   – optional, the course they took (free text)
//   quote    – what they said about the academy
//   photo    – optional, e.g. "/images/reviews/jawwad-moazzam.webp" (initials are shown when null)
//   video    – optional YouTube video ID (the part after "v=" in the link); adds a "Watch video" button
//   featured – optional, true for the one review shown large at the top
//
// NOTE: only the first review (Jawwad Moazzam) is real. The rest are SAMPLE entries so the
// layout can be previewed — replace them with your students' real written reviews before launch.

export const reviews = [
    {
        name: "Jawwad Moazzam",
        role: "Co-Founder of",
        company: "Graphitive",
        course: null,
        quote:
            "I am more than satisfied with The Earning Academy. They delivered what they promised. It was one of the best learning experience i had at The Earning Academy, right from counseling to training to helping me starting my own company. I am really grateful.",
        photo: null,
        video: null,
        featured: true,
    },
    {
        name: "Sample Student",
        role: "Freelance Web Developer",
        company: null,
        course: "Code & AI",
        quote:
            "Sample review — replace with a real one. The trainers work on real client projects, so everything we learned was what the market actually asks for.",
        photo: null,
        video: null,
    },
    {
        name: "Sample Student",
        role: "Graphic Designer at",
        company: "Sample Studio",
        course: "Design & AI",
        quote:
            "Sample review — replace with a real one. I joined with no design background and left with a portfolio good enough to land my first clients.",
        photo: null,
        video: null,
    },
    {
        name: "Sample Student",
        role: "Digital Marketer",
        company: null,
        course: "Marketing & AI",
        quote:
            "Sample review — replace with a real one. Running live ad campaigns during the course gave me the confidence to start offering the service myself.",
        photo: null,
        video: null,
    },
    {
        name: "Sample Student",
        role: "Founder of",
        company: "Sample Agency",
        course: "Code & AI",
        quote:
            "Sample review — replace with a real one. Short and to the point, but the support after training made the biggest difference.",
        photo: null,
        video: null,
    },
    {
        name: "Sample Student",
        role: "Freelancer",
        company: null,
        course: "Design & AI",
        quote:
            "Sample review — replace with a real one. Counseling helped me pick the right field, and the guaranteed earning program helped me get started once training was over. I now work with clients from three different countries and manage my own schedule.",
        photo: null,
        video: null,
    },
];
