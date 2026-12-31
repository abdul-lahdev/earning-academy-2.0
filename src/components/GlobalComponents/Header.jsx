"use client";
import { useState, useEffect } from "react";
import Link from "next/link";
import { motion, AnimatePresence } from "framer-motion";
import { usePathname } from "next/navigation";
import Image from "next/image";
import { ArrowUpRight, Menu, X, ChevronDown } from "lucide-react";
import { navLinks } from "./servicesMenuData";
import { topBarLinks } from "./topBarData";
import TopBar from "./TopBar";

export default function Header() {
    const [hoveredLink, setHoveredLink] = useState(null);
    const pathname = usePathname();
    const activeLinkId = navLinks.find(link => pathname === link.href || (link.href !== "/" && link.href !== "#" && pathname.startsWith(link.href)))?.id || null;
    const currentHighlight = hoveredLink !== null ? hoveredLink : activeLinkId;

    const [isScrolled, setIsScrolled] = useState(false);
    const [mobileMenuOpen, setMobileMenuOpen] = useState(false);
    const [expandedMobileLink, setExpandedMobileLink] = useState(null);

    useEffect(() => {
        const handleScroll = () => {
            setIsScrolled(window.scrollY > 50);
        };
        window.addEventListener("scroll", handleScroll, { passive: true });
        handleScroll();
        return () => window.removeEventListener("scroll", handleScroll);
    }, []);

    useEffect(() => {
        if (mobileMenuOpen) {
            document.body.style.overflow = "hidden";
        } else {
            document.body.style.overflow = "";
        }
        return () => {
            document.body.style.overflow = "";
        };
    }, [mobileMenuOpen]);

    const toggleMobileMenu = () => {
        setMobileMenuOpen(!mobileMenuOpen);
        setExpandedMobileLink(null);
    };

    const toggleMobileDropdown = (id) => {
        setExpandedMobileLink(expandedMobileLink === id ? null : id);
    };

    return (
        <>
            <header className="fixed w-full z-50 top-0 left-0">
            <TopBar visible={!isScrolled} />
            <nav
                className={`w-full backdrop-blur-md px-4 py-4 transition-[background-color,border-color,box-shadow] duration-300 ease-in-out ${
                    // Course pages have a dark photo at the top, so the bar stays solid there
                    isScrolled || pathname.startsWith("/courses/")
                        ? "bg-white/95 border-b border-slate-200/80 shadow-[0_2px_15px_rgba(0,0,0,0.03)]"
                        : "bg-white/40 border-b border-slate-200/60 shadow-[0_2px_15px_rgba(0,0,0,0.02)]"
                }`}
            >
                <div className="flex items-center justify-between w-[92%] mx-auto">
                    <Link href="/">
                        <Image
                            src="/logo/earning-academy-logo-2.webp"
                            alt="Earning Academy"
                            width={1000}
                            height={427}
                            priority
                            className="w-auto h-11 md:h-12"
                        />
                    </Link>

                    {/* Main Links Container - Desktop */}
                    <div className="hidden lg:flex items-center gap-2 relative">
                        {navLinks.map((link) => (
                            <div
                                key={link.id}
                                onMouseEnter={() => setHoveredLink(link.id)}
                                onMouseLeave={() => setHoveredLink(null)}
                                className="relative py-2"
                            >
                                {link.children ? (
                                    <button
                                        className={`px-5 py-2 text-[16px] font-semibold rounded-full transition-colors duration-200 relative flex items-center gap-1.5 cursor-pointer ${
                                            currentHighlight === link.id ? "text-[#f41f11]" : "text-slate-600 hover:text-[#f41f11]"
                                        }`}
                                    >
                                        {link.name}
                                        <ChevronDown className="w-4 h-4 opacity-75" />
                                        {currentHighlight === link.id && (
                                            <motion.div
                                                layoutId="highlight"
                                                transition={{
                                                    type: "spring",
                                                    stiffness: 400,
                                                    damping: 30,
                                                }}
                                                className="absolute inset-0 bg-[#f41f11]/10 backdrop-blur-xl rounded-full -z-10"
                                            />
                                        )}
                                    </button>
                                ) : (
                                    <Link
                                        href={link.href}
                                        className={`px-5 py-2 text-[16px] font-semibold rounded-full transition-colors duration-200 relative flex items-center gap-1.5 ${
                                            currentHighlight === link.id ? "text-[#f41f11]" : "text-slate-600 hover:text-[#f41f11]"
                                        }`}
                                    >
                                        {link.name}
                                        {currentHighlight === link.id && (
                                            <motion.div
                                                layoutId="highlight"
                                                transition={{
                                                    type: "spring",
                                                    stiffness: 400,
                                                    damping: 30,
                                                }}
                                                className="absolute inset-0 bg-[#f41f11]/10 backdrop-blur-xl rounded-full -z-10"
                                            />
                                        )}
                                    </Link>
                                )}

                                {/* Simple Dropdown for hover menu */}
                                {link.children && hoveredLink === link.id && (
                                    <motion.div
                                        initial={{ opacity: 0, y: 15, scale: 0.95 }}
                                        animate={{ opacity: 1, y: 0, scale: 1 }}
                                        exit={{ opacity: 0, y: 10, scale: 0.95 }}
                                        transition={{ duration: 0.2, ease: "easeOut" }}
                                        className="absolute top-full left-1/2 -translate-x-1/2 pt-2 w-56 z-50"
                                    >
                                        <div className="bg-white border border-slate-200/85 rounded-2xl shadow-xl p-2 flex flex-col gap-1">
                                            {link.children.map((child) => (
                                                <Link
                                                    key={child.name}
                                                    href={child.href}
                                                    onClick={() => setHoveredLink(null)}
                                                    className="px-4 py-2.5 text-sm font-semibold text-slate-600 hover:text-[#f41f11] hover:bg-[#f41f11]/5 rounded-xl transition-all"
                                                >
                                                    {child.name}
                                                </Link>
                                            ))}
                                        </div>
                                    </motion.div>
                                )}
                            </div>
                        ))}
                    </div>

                    {/* Book Call button - Desktop */}
                    <div className="hidden lg:flex items-center gap-3">
                        <Link
                            href="/contact"
                            className="cursor-pointer lightButton px-6 py-2.5 rounded-[16px] text-[16px] font-bold transition-all duration-300 hover:scale-105 flex items-center gap-2"
                        >
                            <span>Apply Now</span>
                            <ArrowUpRight className="w-4 h-4 text-black" strokeWidth={2.5} />
                        </Link>
                    </div>

                    {/* Mobile Menu Toggle */}
                    <button
                        onClick={toggleMobileMenu}
                        className="block lg:hidden relative z-[60] w-10 h-10 flex items-center justify-center cursor-pointer text-slate-800"
                        aria-label="Toggle menu"
                    >
                        {mobileMenuOpen ? <X className="w-6 h-6" /> : <Menu className="w-6 h-6" />}
                    </button>
                </div>
            </nav>
            </header>

            {/* Mobile Off-Canvas Menu */}
            <AnimatePresence>
                {mobileMenuOpen && (
                    <>
                        <motion.div
                            initial={{ opacity: 0 }}
                            animate={{ opacity: 1 }}
                            exit={{ opacity: 0 }}
                            className="fixed inset-0 z-40 bg-black/80 backdrop-blur-sm"
                            onClick={toggleMobileMenu}
                        />

                        <motion.div
                            initial={{ x: "100%" }}
                            animate={{ x: 0 }}
                            exit={{ x: "100%" }}
                            transition={{ type: "spring", stiffness: 300, damping: 30 }}
                            className="fixed top-0 right-0 z-50 h-full w-[80%] max-w-[360px] bg-[#f5f5f4] border-l border-slate-200/80 flex flex-col p-6 overflow-y-auto"
                        >
                            <div className="flex items-center justify-between pb-6 border-b border-slate-100">
                                <span className="text-slate-900 font-bold tracking-widest">MENU</span>
                                <button
                                    onClick={toggleMobileMenu}
                                    className="w-8 h-8 rounded-full bg-slate-100 border border-slate-200 flex items-center justify-center text-slate-800"
                                >
                                    <X className="w-4 h-4" />
                                </button>
                            </div>

                            <div className="flex-1 flex flex-col gap-4 py-6">
                                {navLinks.map((link) => (
                                    <div key={link.id} className="border-b border-slate-100/50 pb-2">
                                        {link.children ? (
                                            <div>
                                                <button
                                                    onClick={() => toggleMobileDropdown(link.id)}
                                                    className="w-full flex items-center justify-between py-2 text-slate-800 text-[18px] font-semibold text-left"
                                                >
                                                    <span>{link.name}</span>
                                                    <ChevronDown
                                                        className={`w-4 h-4 transition-transform duration-200 ${
                                                            expandedMobileLink === link.id ? "rotate-180" : ""
                                                        }`}
                                                    />
                                                </button>
                                                <AnimatePresence>
                                                    {expandedMobileLink === link.id && (
                                                        <motion.div
                                                            initial={{ height: 0, opacity: 0 }}
                                                            animate={{ height: "auto", opacity: 1 }}
                                                            exit={{ height: 0, opacity: 0 }}
                                                            className="overflow-hidden pl-4 flex flex-col gap-2 pt-2 pb-1"
                                                        >
                                                            {link.children.map((child) => (
                                                                <Link
                                                                    key={child.name}
                                                                    href={child.href}
                                                                    onClick={toggleMobileMenu}
                                                                    className="text-slate-500 hover:text-slate-800 py-1.5 text-[15px] font-medium"
                                                                >
                                                                    {child.name}
                                                                </Link>
                                                            ))}
                                                        </motion.div>
                                                    )}
                                                </AnimatePresence>
                                            </div>
                                        ) : (
                                            <Link
                                                href={link.href}
                                                onClick={toggleMobileMenu}
                                                className="block py-2 text-slate-800 text-[18px] font-semibold"
                                            >
                                                {link.name}
                                            </Link>
                                        )}
                                    </div>
                                ))}

                                <div className="flex flex-col gap-1 pt-2">
                                    {topBarLinks.map((link) => (
                                        <Link
                                            key={link.href}
                                            href={link.href}
                                            onClick={toggleMobileMenu}
                                            className="py-1.5 text-[15px] font-medium text-slate-600 hover:text-[#f41f11]"
                                        >
                                            {link.name}
                                        </Link>
                                    ))}
                                </div>
                            </div>

                            <div className="mt-auto">
                                <Link
                                    href="/contact"
                                    onClick={toggleMobileMenu}
                                    className="w-full text-center lightButton py-3.5 rounded-[16px] text-[16px] font-bold block"
                                >
                                    Apply Now
                                </Link>
                            </div>
                        </motion.div>
                    </>
                )}
            </AnimatePresence>
        </>
    );
}
