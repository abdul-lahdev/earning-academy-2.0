import "./globals.css";
import AosProvider from "@/components/AosProvider";
import PageLoader from "@/components/GlobalComponents/PageLoader";
import ToastProvider from "@/components/GlobalComponents/ToastProvider";
import MainLayout from "@/components/GlobalComponents/MainLayout";
import QueryProvider from "@/components/QueryProvider";

export const metadata = {
  metadataBase: new URL("https://academy.jetnetix.com"),
  title: {
    default: "Jetnetix Academy | Tech Careers & Masterclasses",
    template: "%s | Jetnetix Academy",
  },
  icons: {
    icon: [
      { url: "/favicon.ico", sizes: "any" },
      { url: "/logo/icon-32.png", sizes: "32x32", type: "image/png" },
      { url: "/logo/icon-192.png", sizes: "192x192", type: "image/png" },
      { url: "/logo/icon-512.png", sizes: "512x512", type: "image/png" },
    ],
    apple: [
      { url: "/logo/apple-touch-icon.png", sizes: "180x180" },
    ],
  },
  description: "Learn modern SaaS development, AI integration, freelancing, and digital designs from agency-experienced professionals.",
  keywords: ["Jetnetix Academy", "Coding Bootcamp", "SaaS Development", "AI Engineering", "Web Programming", "Graphic Design", "Freelancing Course"],
  authors: [{ name: "Jetnetix Academy" }],
  applicationName: "Jetnetix Academy",
  openGraph: {
    title: "Jetnetix Academy | Tech Careers & Masterclasses",
    description: "Learn modern SaaS development, AI integration, freelancing, and digital designs from agency-experienced professionals.",
    url: "https://academy.jetnetix.com",
    siteName: "Jetnetix Academy",
    images: [
      {
        url: "/logo/og-image.png",
        width: 1200,
        height: 630,
        alt: "Earning Academy logo",
      },
    ],
    locale: "en_US",
    type: "website",
  },
  twitter: {
    card: "summary_large_image",
    images: ["/logo/og-image.png"],
  },
};

export default function RootLayout({ children }) {
  return (
    <html
      lang="en"
      suppressHydrationWarning
      className="h-full antialiased"
    >
      <body suppressHydrationWarning={true} className="min-h-full flex flex-col bg-background text-[#120402]">
        <ToastProvider />
        <PageLoader />
        <QueryProvider>
          <AosProvider>
            <MainLayout>
              {children}
            </MainLayout>
          </AosProvider>
        </QueryProvider>
      </body>
    </html>
  );
}
