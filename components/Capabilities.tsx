/*
 * Architecture & Development: naztwo
 */
"use client";

import { motion } from "framer-motion";
import { useInView } from "@/hooks/useInView";
import { useTheme } from "@/hooks/useTheme";
import SectionHeader from "./SectionHeader";

/* ===== DEVELOPMENT SERVICES ===== */
const devServices = [
    {
        title: "3-D Patternmaking",
        desc: "Advanced three-dimensional pattern engineering for precision swimwear fit and silhouette.",
        icon: "bi-rulers",
    },
    {
        title: "CAD Development",
        desc: "Computer-aided design integration for seamless digital-to-production workflows.",
        icon: "bi-pc-display",
    },
    {
        title: "Tech Packs",
        desc: "Comprehensive technical packages with detailed construction and material specifications.",
        icon: "bi-file-earmark-text",
    },
    {
        title: "Sampling",
        desc: "Rapid prototyping with highly qualified pattern makers, sample sewers and technicians.",
        icon: "bi-scissors",
    },
];

/* ===== PRODUCTION SERVICES ===== */
const prodServices = [
    {
        title: "Tensionless Spreading",
        desc: "Precision fabric spreading technology ensuring consistent quality and zero distortion.",
        icon: "bi-layers",
    },
    {
        title: "Robotic Cutting",
        desc: "Automated cutting technology ensuring accuracy and optimal fabric utilization.",
        icon: "bi-robot",
    },
    {
        title: "Modular Sewing Line Setup",
        desc: "Flexible production cells adapting to diverse swimwear product requirements.",
        icon: "bi-grid-3x3-gap",
    },
];

/* ===== QUALITY CONTROL ITEMS ===== */
const qcItems = [
    {
        title: "Fabric & Raw Materials Inspection",
        desc: "Every incoming material undergoes rigorous testing before entering production.",
        icon: "bi-search",
    },
    {
        title: "Cut Pieces Inspection",
        desc: "Precision verification of all cut components for dimensional accuracy.",
        icon: "bi-check2-square",
    },
    {
        title: "In-Line Sewing Inspection",
        desc: "Continuous quality monitoring throughout the sewing process.",
        icon: "bi-eye",
    },
    {
        title: "End of Line Inspection",
        desc: "Comprehensive final garment assessment before packing.",
        icon: "bi-clipboard-check",
    },
    {
        title: "Final Inspection of Packed Goods",
        desc: "AQL 2.5 standard — ensuring every shipment meets the highest quality benchmarks.",
        icon: "bi-shield-check",
    },
];

export default function Capabilities() {
    const [devRef, devInView] = useInView<HTMLDivElement>({ threshold: 0.05 });
    const [prodRef, prodInView] = useInView<HTMLDivElement>({ threshold: 0.05 });
    const [qcRef, qcInView] = useInView<HTMLDivElement>({ threshold: 0.05 });
    const { theme } = useTheme();
    const isDark = theme === "dark";

    return (
        <section id="capabilities" className={`section-padding section-spacing ${isDark ? "bg-black-deep" : "bg-white-off"}`}>

            {/* ========== DEVELOPMENT ========== */}
            <SectionHeader
                label="Development"
                title="Development"
                description="Development is the foundation of good quality. Our sample team consists of highly qualified pattern makers, sample sewers and technicians."
            />

            <div ref={devRef} className="grid grid-cols-1 md:grid-cols-2 gap-4 md:gap-6 mb-24 md:mb-32">
                {devServices.map((svc, i) => (
                    <motion.div
                        key={svc.title}
                        initial={{ opacity: 0, y: 25 }}
                        animate={devInView ? { opacity: 1, y: 0 } : {}}
                        transition={{ delay: i * 0.12, duration: 0.7, ease: "easeOut" }}
                        className={`glass-card p-8 md:p-10 hover-lift group`}
                    >
                        <div className={`w-12 h-12 flex items-center justify-center border rounded-sm mb-5 transition-colors duration-500 ${isDark
                            ? "border-white/10 group-hover:border-white/25"
                            : "border-black/10 group-hover:border-black/20"
                            }`}>
                            <i className={`bi ${svc.icon} text-xl ${isDark ? "text-white/50 group-hover:text-white/80" : "text-black/35 group-hover:text-black/60"
                                } transition-colors duration-300`} />
                        </div>
                        <h3 className={`text-body-lg font-semibold mb-2 transition-colors ${isDark
                            ? "text-white group-hover:text-gray-light"
                            : "text-black-deep group-hover:text-black/70"
                            }`}>
                            {svc.title}
                        </h3>
                        <p className={`text-body-sm ${isDark ? "text-gray-mid" : "text-black/50"}`}>
                            {svc.desc}
                        </p>
                    </motion.div>
                ))}
            </div>

            {/* ========== PRODUCTION ========== */}
            <div className="divider-line mb-16 md:mb-20" />

            <SectionHeader
                label="Production"
                title="Production"
                description="State-of-the-art manufacturing processes ensuring precision, efficiency and consistent quality in every garment."
            />

            <div ref={prodRef} className="grid grid-cols-1 md:grid-cols-3 gap-4 md:gap-6 mb-24 md:mb-32">
                {prodServices.map((svc, i) => (
                    <motion.div
                        key={svc.title}
                        initial={{ opacity: 0, y: 25 }}
                        animate={prodInView ? { opacity: 1, y: 0 } : {}}
                        transition={{ delay: i * 0.12, duration: 0.7, ease: "easeOut" }}
                        className={`border p-8 md:p-10 hover-lift group transition-colors duration-500 ${isDark
                            ? "border-white/[0.06] hover:border-white/[0.15]"
                            : "border-black/[0.06] hover:border-black/[0.12]"
                            }`}
                    >
                        <div className={`w-14 h-14 flex items-center justify-center border rounded-full mb-6 transition-colors duration-500 ${isDark
                            ? "border-white/10 group-hover:border-white/25"
                            : "border-black/10 group-hover:border-black/20"
                            }`}>
                            <i className={`bi ${svc.icon} text-2xl ${isDark ? "text-white/50 group-hover:text-white/80" : "text-black/35 group-hover:text-black/60"
                                } transition-colors duration-300`} />
                        </div>
                        <h3 className={`text-body-lg font-semibold mb-3 transition-colors ${isDark
                            ? "text-white group-hover:text-gray-light"
                            : "text-black-deep group-hover:text-black/70"
                            }`}>
                            {svc.title}
                        </h3>
                        <p className={`text-body-sm ${isDark ? "text-gray-mid" : "text-black/50"}`}>
                            {svc.desc}
                        </p>
                    </motion.div>
                ))}
            </div>

            {/* ========== QUALITY CONTROLS ========== */}
            <div className="divider-line mb-16 md:mb-20" />

            <SectionHeader
                label="Quality Assurance"
                title="Quality Controls"
                description="Complete inline and end of line inspections — ensuring every swimwear piece meets our exacting standards."
            />

            <div ref={qcRef} className="relative">
                {/* Vertical connection line (desktop) */}
                <div className={`hidden lg:block absolute left-[2.75rem] top-0 bottom-0 w-px ${isDark ? "bg-white/[0.06]" : "bg-black/[0.06]"
                    }`} />

                <div className="space-y-0">
                    {qcItems.map((item, i) => (
                        <motion.div
                            key={item.title}
                            initial={{ opacity: 0, x: -30 }}
                            animate={qcInView ? { opacity: 1, x: 0 } : {}}
                            transition={{ delay: i * 0.12, duration: 0.7, ease: [0.25, 0.46, 0.45, 0.94] as [number, number, number, number] }}
                            className={`group relative flex items-start gap-6 md:gap-10 py-8 md:py-10 border-b last:border-b-0 px-2 md:px-4 transition-colors duration-500 ${isDark
                                ? "border-white/[0.04] hover:bg-white/[0.02]"
                                : "border-black/[0.04] hover:bg-black/[0.01]"
                                }`}
                        >
                            {/* Step indicator */}
                            <div className="relative flex-shrink-0">
                                <div className={`hidden lg:block absolute left-[0.85rem] top-3 w-2 h-2 rounded-full transition-colors duration-500 ${isDark
                                    ? "bg-white/20 group-hover:bg-white/60"
                                    : "bg-black/15 group-hover:bg-black/50"
                                    }`} />
                                <span className={`text-display-sm md:text-display-md font-bold transition-colors duration-500 lg:ml-10 ${isDark
                                    ? "text-white/10 group-hover:text-white/25"
                                    : "text-black/8 group-hover:text-black/15"
                                    }`}>
                                    {String(i + 1).padStart(2, '0')}
                                </span>
                            </div>

                            {/* Content */}
                            <div className="flex-1 pt-1">
                                <h3 className={`text-body-lg md:text-display-sm font-semibold mb-2 transition-colors duration-300 flex items-center gap-3 ${isDark
                                    ? "text-white group-hover:text-gray-light"
                                    : "text-black-deep group-hover:text-black/70"
                                    }`}>
                                    <i className={`bi ${item.icon} text-lg ${isDark ? "text-white/30 group-hover:text-white/60" : "text-black/25 group-hover:text-black/50"
                                        } transition-colors duration-300`} />
                                    {item.title}
                                </h3>
                                <p className={`text-body-sm md:text-body-md max-w-lg ${isDark ? "text-gray-mid" : "text-black/45"
                                    }`}>
                                    {item.desc}
                                </p>
                            </div>

                            {/* Arrow indicator */}
                            <div className={`hidden md:flex items-center self-center opacity-0 group-hover:opacity-100 transition-opacity duration-500 ${isDark ? "text-white/40" : "text-black/30"
                                }`}>
                                <i className="bi bi-check-circle text-lg" />
                            </div>
                        </motion.div>
                    ))}
                </div>
            </div>

            {/* Bottom production line visual */}
            <motion.div
                initial={{ width: 0 }}
                whileInView={{ width: "100%" }}
                transition={{ duration: 1.5, delay: 0.5, ease: "easeOut" }}
                viewport={{ once: true }}
                className={`h-px mt-10 ${isDark
                    ? "bg-gradient-to-r from-transparent via-white/20 to-transparent"
                    : "bg-gradient-to-r from-transparent via-black/10 to-transparent"
                    }`}
            />
        </section>
    );
}
