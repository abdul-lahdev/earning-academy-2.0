import Link from "next/link";
import { usePathname } from "next/navigation";
import { Mail, Smartphone } from "lucide-react";
import { topBarLinks } from "./topBarData";

// Black bar above the navbar. It only shows at the very top of the page.
// Its 40px height is matched by pt-10 on <main> in MainLayout.
export default function TopBar({ visible }) {
    const pathname = usePathname();

    return (
        <div
            inert={!visible}
            className={`bg-black text-white overflow-hidden transition-[height] duration-300 ease-in-out ${
                visible ? "h-10" : "h-0"
            }`}
        >
            <div className="h-10 px-4">
                <div className="h-full w-[92%] mx-auto flex items-center justify-between gap-6 text-[12px] sm:text-[13px] min-[90rem]:text-[14px] font-medium whitespace-nowrap">
                    <div className="flex items-center justify-between lg:justify-start gap-3 sm:gap-5 min-[90rem]:gap-7 w-full lg:w-auto">
                        <a
                            href="mailto:academy@jetnetix.com"
                            aria-label="Email academy@jetnetix.com"
                            className="flex items-center gap-2 hover:text-[#ff4437] transition-colors"
                        >
                            <Mail className="w-4 h-4 text-[#ff4437]" />
                            {/* Text is hidden on small laptops, where the links need the room */}
                            <span className="lg:hidden min-[90rem]:inline">academy@jetnetix.com</span>
                        </a>
                        <a
                            href="tel:+923432881398"
                            aria-label="Call 0343 2881398"
                            className="flex items-center gap-2 hover:text-[#ff4437] transition-colors"
                        >
                            <Smartphone className="w-4 h-4 text-[#ff4437]" />
                            <span className="lg:hidden xl:inline">0343 2881398</span>
                        </a>
                    </div>

                    <nav aria-label="Student services" className="hidden lg:flex items-center gap-3.5 xl:gap-4 min-[90rem]:gap-6">
                        {topBarLinks.map((link) => (
                            <Link
                                key={link.href}
                                href={link.href}
                                aria-current={pathname === link.href ? "page" : undefined}
                                className={`hover:text-[#ff4437] transition-colors ${
                                    pathname === link.href ? "text-[#ff4437]" : ""
                                }`}
                            >
                                {link.name}
                            </Link>
                        ))}
                    </nav>
                </div>
            </div>
        </div>
    );
}
