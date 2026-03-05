"use client";

import { motion } from "framer-motion";
import { useInView } from "@/hooks/useInView";
import { useTheme } from "@/hooks/useTheme";
import SectionHeader from "./SectionHeader";

const certifications = [
    {
        name: "amfori BSCI",
        desc: "Business Social Compliance Initiative — audited and certified for ethical labor practices.",
        status: "Certified",
        icon: "bi-award",
    },
    {
        name: "B-Corp",
        desc: "Meeting the highest standards of verified social and environmental performance.",
        status: "In Process",
        icon: "bi-globe",
    },
    {
        name: "AQL 2.5",
        desc: "Acceptable Quality Level inspection standard ensuring consistent product excellence.",
        status: "Active",
        icon: "bi-clipboard-check",
    },
];

export default function Certifications() {
    const [ref, isInView] = useInView<HTMLDivElement>({ threshold: 0.15 });
    const { theme } = useTheme();
    const isDark = theme === "dark";

    return (
        <section id="certifications" className={`section-padding section-spacing relative ${isDark ? "bg-black" : "bg-white"
            }`}>
            <div className="divider-line mb-section" />

            <SectionHeader
                label="Certifications & Standards"
                title="Verified Excellence"
                description="Our manufacturing processes are independently audited and continuously monitored."
                align="center"
            />

            <div ref={ref} className="grid grid-cols-1 md:grid-cols-3 gap-6 max-w-5xl mx-auto">
                {certifications.map((cert, i) => (
                    <motion.div
                        key={cert.name}
                        initial={{ opacity: 0, y: 30 }}
                        animate={isInView ? { opacity: 1, y: 0 } : {}}
                        transition={{ delay: i * 0.15, duration: 0.7, ease: "easeOut" }}
                        className={`group relative border p-8 md:p-10 text-center transition-all duration-500 hover-lift ${isDark
                                ? "border-white/[0.06] hover:border-white/[0.15]"
                                : "border-black/[0.06] hover:border-black/[0.12]"
                            }`}
                    >
                        {/* Badge icon */}
                        <div className="w-16 h-16 mx-auto mb-6 relative">
                            <div className={`absolute inset-0 border rounded-full transition-colors duration-500 ${isDark
                                    ? "border-white/10 group-hover:border-white/25"
                                    : "border-black/10 group-hover:border-black/20"
                                }`} />
                            <div className={`absolute inset-2 border rounded-full transition-colors duration-500 ${isDark
                                    ? "border-white/[0.06] group-hover:border-white/15"
                                    : "border-black/[0.04] group-hover:border-black/10"
                                }`} />
                            <div className="absolute inset-0 flex items-center justify-center">
                                <i className={`bi ${cert.icon} text-xl transition-colors duration-500 ${isDark
                                        ? "text-white/50 group-hover:text-white/80"
                                        : "text-black/35 group-hover:text-black/60"
                                    }`} />
                            </div>
                        </div>

                        <h3 className={`text-body-lg font-semibold mb-2 ${isDark ? "text-white" : "text-black-deep"
                            }`}>{cert.name}</h3>

                        {/* Status badge */}
                        <span className={`inline-block text-label mb-4 px-3 py-1 rounded-full text-[0.65rem] tracking-[0.12em] ${cert.status === "Certified"
                                ? isDark ? "bg-white/[0.08] text-white/70" : "bg-black/[0.06] text-black/60"
                                : cert.status === "In Process"
                                    ? isDark ? "bg-white/[0.04] text-gray-mid" : "bg-black/[0.03] text-black/40"
                                    : isDark ? "bg-white/[0.06] text-white/60" : "bg-black/[0.05] text-black/50"
                            }`}>
                            {cert.status}
                        </span>

                        <p className={`text-body-sm ${isDark ? "text-gray-mid" : "text-black/45"}`}>
                            {cert.desc}
                        </p>
                    </motion.div>
                ))}
            </div>
        </section>
    );
}
