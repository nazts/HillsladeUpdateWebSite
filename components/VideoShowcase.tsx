/*
 * Architecture & Development: naztwo
 */
"use client";

import { motion } from "framer-motion";
import { useInView } from "@/hooks/useInView";
import { useTheme } from "@/hooks/useTheme";

export default function VideoShowcase() {
    const [ref, isInView] = useInView<HTMLDivElement>({ threshold: 0.1 });
    const { theme } = useTheme();

    return (
        <section id="process" className={`section-padding section-spacing ${theme === "dark" ? "bg-black-deep" : "bg-white"}`}>
            <div className="divider-line mb-section" />

            <div ref={ref} className="max-w-6xl mx-auto">
                {/* Section Header */}
                <motion.div
                    initial={{ opacity: 0, y: 20 }}
                    animate={isInView ? { opacity: 1, y: 0 } : {}}
                    transition={{ duration: 0.6 }}
                    className="mb-12 md:mb-16"
                >
                    <p className="label-text mb-4">
                        <i className="bi bi-camera-video mr-2" />
                        Inside the Factory
                    </p>
                    <h2 className={`text-display-md md:text-display-lg font-bold text-balance ${theme === "dark" ? "text-white" : "text-black-deep"
                        }`}>
                        Our Swimwear Manufacturing Process
                    </h2>
                    <motion.div
                        initial={{ width: 0 }}
                        animate={isInView ? { width: "4rem" } : {}}
                        transition={{ duration: 0.8, delay: 0.3, ease: "easeOut" }}
                        className={`h-px mt-6 ${theme === "dark" ? "bg-white/20" : "bg-black/15"}`}
                    />
                    <p className={`text-body-lg mt-6 max-w-2xl ${theme === "dark" ? "text-gray-mid" : "text-black/50"
                        }`}>
                        Watch our state-of-the-art production facility in action — from pattern development through quality inspection, crafting premium swimwear.
                    </p>
                </motion.div>

                {/* Video Container */}
                <motion.div
                    initial={{ opacity: 0, y: 30 }}
                    animate={isInView ? { opacity: 1, y: 0 } : {}}
                    transition={{ duration: 0.8, delay: 0.2, ease: "easeOut" }}
                    className="relative"
                >
                    {/* Video wrapper with aspect ratio */}
                    <div className={`relative aspect-video rounded-sm overflow-hidden border ${theme === "dark" ? "border-white/[0.06]" : "border-black/[0.08]"
                        }`}>
                        <iframe
                            src="https://player.vimeo.com/video/620067533?h=b999cf7561&autoplay=0&loop=1&byline=0&title=0&muted=0"
                            className="absolute inset-0 w-full h-full"
                            style={{ border: "none" }}
                            allow="autoplay; fullscreen; picture-in-picture"
                            loading="lazy"
                            title="Hillsdale Assets Swimwear Manufacturing Process"
                        />
                    </div>

                    {/* Video info bar */}
                    <motion.div
                        initial={{ opacity: 0 }}
                        animate={isInView ? { opacity: 1 } : {}}
                        transition={{ delay: 0.6, duration: 0.5 }}
                        className={`flex flex-col sm:flex-row items-start sm:items-center justify-between gap-4 mt-6 pt-6 border-t ${theme === "dark" ? "border-white/[0.06]" : "border-black/[0.06]"
                            }`}
                    >
                        <div className="flex items-center gap-6">
                            <div className="flex items-center gap-2">
                                <i className={`bi bi-geo-alt text-sm ${theme === "dark" ? "text-white/40" : "text-black/40"}`} />
                                <span className={`text-body-sm ${theme === "dark" ? "text-gray-mid" : "text-black/50"}`}>
                                    Zona Franca de Moca, DR
                                </span>
                            </div>
                            <div className="flex items-center gap-2">
                                <i className={`bi bi-water text-sm ${theme === "dark" ? "text-white/40" : "text-black/40"}`} />
                                <span className={`text-body-sm ${theme === "dark" ? "text-gray-mid" : "text-black/50"}`}>
                                    Swimwear Manufacturing
                                </span>
                            </div>
                        </div>
                        <div className="flex items-center gap-2">
                            <i className={`bi bi-patch-check text-sm ${theme === "dark" ? "text-white/40" : "text-black/40"}`} />
                            <span className={`text-body-sm ${theme === "dark" ? "text-gray-mid" : "text-black/50"}`}>
                                BSCI Certified Production
                            </span>
                        </div>
                    </motion.div>
                </motion.div>
            </div>
        </section>
    );
}
