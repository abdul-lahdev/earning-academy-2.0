'use client'
import { usePathname } from "next/navigation";
import Header from "@/components/GlobalComponents/Header";
import Footer from "@/components/Home/Footer";
import ScrollToTop from "@/components/GlobalComponents/ScrollToTop";
import ChatbotWidget from "@/components/GlobalComponents/ChatbotWidget";

export default function MainLayout({ children }) {
    const pathname = usePathname();
    const isAdmin = pathname?.startsWith("/admin");

    if (isAdmin) {
        return <>{children}</>;
    }

    return (
        <>
            <Header />
            <main className="flex-1">
                {children}
            </main>
            <Footer />
            <ScrollToTop />
            <ChatbotWidget />
        </>
    );
}
