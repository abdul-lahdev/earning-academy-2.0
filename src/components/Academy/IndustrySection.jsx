"use client";
import Image from "next/image";
import { motion, MotionConfig } from "framer-motion";

export default function IndustrySection() {
    return (
        <MotionConfig reducedMotion="user">
            <section className="bg-[#f1f1ef] pb-20 lg:pb-28">
                <div className="relative h-[280px] sm:h-[380px] lg:h-[500px] 2xl:h-[600px] overflow-hidden">
                    {/* Zoomed slightly to crop off the frame that is part of the image file */}
                    <Image
                        src="/images/aboutUs/aboutUseTeamPicture.webp"
                        alt="The Jetnetix Solutions team standing together in their office"
                        fill
                        sizes="(min-width: 1024px) 110vw, 240vw"
                        className="object-cover scale-[1.08]"
                    />
                </div>

                <motion.div
                    initial={{ opacity: 0, y: 40 }}
                    whileInView={{ opacity: 1, y: 0 }}
                    viewport={{ once: true, amount: 0.15 }}
                    transition={{ duration: 0.7, ease: [0.22, 1, 0.36, 1] }}
                    className="relative w-[92%] md:w-[90%] mx-auto -mt-12 lg:-mt-24 rounded-3xl overflow-hidden bg-white"
                >
                    <div className="grid lg:grid-cols-2 gap-x-14 xl:gap-x-20 gap-y-8 p-6 sm:p-10 xl:p-14">
                        <div>
                            <h2 className="text-balance text-[32px] sm:text-[44px] lg:text-[40px] xl:text-[52px] font-black text-[#0f1424] tracking-[-0.03em] leading-[1.08]">
                                Learn from People <span className="text-[#f41f11]">Working in the Industry</span>
                            </h2>
                            <div className="mt-7 flex flex-wrap items-center gap-x-5 gap-y-3">
                                <p className="text-[17px] font-bold text-[#0f1424]">Powered by Jetnetix Solutions</p>
                                <Image
                                    src="/JetnetixSolution2.svg"
                                    alt=""
                                    width={169}
                                    height={36}
                                    className="h-9 w-auto"
                                />
                            </div>
                        </div>
                        <div className="space-y-5 text-[16px] sm:text-[17px] text-slate-600 leading-[1.75]">
                            <p>
                                The Earning Academy is powered by Jetnetix Solutions, an AI &amp; Software Solutions
                                company specializing in custom software, web applications, SaaS platforms, CRM and ERP
                                systems, mobile applications and AI-powered solutions.
                            </p>
                            <p>
                                Our connection with Jetnetix brings industry experience into the training environment.
                                You&apos;ll learn about professional workflows, project expectations, collaboration,
                                problem-solving and how client requirements are translated into real deliverables.
                            </p>
                        </div>
                    </div>

                    <p className="bg-[#dc1a0e] px-6 sm:px-10 xl:px-14 py-7 lg:py-8 text-[21px] sm:text-[24px] xl:text-[28px] font-extrabold text-white tracking-[-0.02em] leading-[1.3]">
                        The Earning Academy develops talent.{" "}
                        <span className="block xl:inline">Jetnetix brings the industry experience.</span>
                    </p>
                </motion.div>
            </section>
        </MotionConfig>
    );
}
