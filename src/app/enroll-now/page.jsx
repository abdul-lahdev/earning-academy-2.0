import EmptyPage from "@/components/Academy/EmptyPage";

export const metadata = {
    title: "Enroll Now",
    // Remove once this page is designed, so search engines can list it
    robots: { index: false },
};

export default function EnrollNow() {
    return <EmptyPage title="Enroll Now" />;
}
