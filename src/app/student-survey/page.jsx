import EmptyPage from "@/components/Academy/EmptyPage";

export const metadata = {
    title: "Student Survey",
    // Remove once this page is designed, so search engines can list it
    robots: { index: false },
};

export default function StudentSurvey() {
    return <EmptyPage title="Student Survey" />;
}
