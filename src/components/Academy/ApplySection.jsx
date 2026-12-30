"use client";
import { motion, MotionConfig } from "framer-motion";
import ApplyForm from "./ApplyForm";

export default function ApplySection({ course }) {
    return (
        <MotionConfig reducedMotion="user">
            <section className="bg-[#dc1a0e] text-white py-20 lg:py-28">
                <div className="w-[92%] md:w-[90%] mx-auto grid lg:grid-cols-[1fr_1.05fr] gap-x-14 xl:gap-x-24 gap-y-12 items-start">
                    <div className="lg:sticky lg:top-32">
                        <h2 className="text-balance text-[40px] sm:text-[56px] lg:text-[52px] xl:text-[68px] 2xl:text-[80px] font-black tracking-[-0.04em] leading-[1.03]">
                            Apply for {course.name} Training
                        </h2>
                        <p className="mt-6 max-w-xl text-balance text-[20px] sm:text-[24px] font-bold leading-[1.35]">
                            Take the First Step Towards Your Professional Development
                        </p>
                        <p className="mt-5 max-w-xl text-[17px] sm:text-[18px] font-medium leading-[1.7]">
                            {course.applyText}
                        </p>
                    </div>

                    <motion.div
                        initial={{ opacity: 0, y: 40 }}
                        whileInView={{ opacity: 1, y: 0 }}
                        viewport={{ once: true, amount: 0.15 }}
                        transition={{ duration: 0.7, ease: [0.22, 1, 0.36, 1] }}
                    >
                        <ApplyForm
                            id="application-form"
                            slug={course.slug}
                            courseName={course.name}
                            title="Application Form"
                            note=""
                            messageLabel={`Why are you interested in ${course.name}?`}
                            full
                        />
                    </motion.div>
                </div>
            </section>
        </MotionConfig>
    );
}
