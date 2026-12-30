"use client";
import React, { useState, useEffect } from "react";
import { motion, AnimatePresence } from "framer-motion";
import { ArrowUp } from "lucide-react";

export default function ScrollToTop() {
    const [isVisible, setIsVisible] = useState(false);

    useEffect(() => {
        const toggleVisibility = () => {
            if (window.scrollY > 400) {
                setIsVisible(true);
            } else {
                setIsVisible(false);
            }
        };

        // Use passive listener for smooth scroll performance
        window.addEventListener("scroll", toggleVisibility, { passive: true });
        return () => window.removeEventListener("scroll", toggleVisibility);
    }, []);

    const scrollToTop = () => {
        window.scrollTo({
            top: 0,
            behavior: "smooth",
        });
    };

    return (
        <AnimatePresence>
            {isVisible && (
                <motion.button
                    initial={{ opacity: 0, scale: 0.8, y: 20 }}
                    animate={{ opacity: 1, scale: 1, y: 0 }}
                    exit={{ opacity: 0, scale: 0.8, y: 20 }}
                    transition={{ type: "spring", stiffness: 120, damping: 14 }}
                    onClick={scrollToTop}
                    className="fixed bottom-[84px] right-[22px] sm:bottom-[92px] sm:right-[30px] z-50 w-11 h-11 rounded-full bg-[#f41f11] hover:bg-[#120402] text-white flex items-center justify-center shadow-lg shadow-[#f41f11]/25 hover:shadow-black/25 cursor-pointer transition-colors duration-300 group border border-white/10"
                    aria-label="Scroll to top"
                >
                    <ArrowUp className="w-5 h-5 transition-transform duration-300 group-hover:-translate-y-0.5" />
                </motion.button>
            )}
        </AnimatePresence>
    );
}
