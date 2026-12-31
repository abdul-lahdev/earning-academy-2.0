"use client";
import { useState, useEffect } from "react";
import { motion, AnimatePresence } from "framer-motion";
import Image from "next/image";

export default function PageLoader() {
    const [isLoading, setIsLoading] = useState(true);
    const [progress, setProgress] = useState(0);

    useEffect(() => {
        document.body.style.overflow = "hidden";

        const duration = 1500; // faster loader
        const intervalTime = 20;
        const steps = duration / intervalTime;
        let currentStep = 0;

        const progressInterval = setInterval(() => {
            currentStep++;
            const progressRatio = currentStep / steps;
            const easeOutExpo = progressRatio === 1 ? 1 : 1 - Math.pow(2, -10 * progressRatio);

            setProgress(Math.min(Math.floor(easeOutExpo * 100), 100));

            if (currentStep >= steps) {
                clearInterval(progressInterval);
                setProgress(100);
            }
        }, intervalTime);

        const timer = setTimeout(() => {
            setIsLoading(false);
            document.body.style.overflow = "";
        }, 2000);

        return () => {
            clearTimeout(timer);
            clearInterval(progressInterval);
            document.body.style.overflow = "";
        };
    }, []);

    return (
        <AnimatePresence>
            {isLoading && (
                <motion.div
                    key="page-loader"
                    initial={{ y: 0 }}
                    exit={{
                        y: "-100vh",
                        transition: { duration: 1.0, ease: [0.85, 0, 0.15, 1], delay: 0.1 }
                    }}
                    className="fixed inset-0 z-[9999] flex items-center justify-center bg-[#0a0a0a] overflow-hidden"
                >
                    <div className="absolute inset-0 bg-[radial-gradient(ellipse_at_center,_var(--tw-gradient-stops))] from-[#1a0a05] via-[#0a0a0a] to-[#0a0a0a]" />

                    <motion.div
                        exit={{ y: 150, opacity: 0, transition: { duration: 0.8, ease: [0.76, 0, 0.24, 1] } }}
                        className="relative z-10 flex flex-col items-center justify-center w-full px-4"
                    >
                        <motion.div
                            initial={{ opacity: 0, y: 20 }}
                            animate={{ opacity: 1, y: 0 }}
                            transition={{ duration: 1, delay: 0.4, ease: "easeOut" }}
                            className="flex flex-col items-center gap-6"
                        >
                            <Image
                                src="/logo/earning-academy-logo-2.webp"
                                alt="Earning Academy"
                                width={1000}
                                height={427}
                                priority
                                className="h-20 sm:h-24 w-auto"
                            />

                            <div className="w-[200px] h-[1px] bg-white/10 relative overflow-hidden">
                                <motion.div
                                    animate={{ x: ["-100%", "200%"] }}
                                    transition={{ repeat: Infinity, duration: 1.5, ease: "easeInOut" }}
                                    className="absolute top-0 left-0 h-full w-[40%] bg-gradient-to-r from-transparent via-[#f41f11] to-transparent"
                                />
                            </div>
                        </motion.div>
                    </motion.div>
                </motion.div>
            )}
        </AnimatePresence>
    );
}
