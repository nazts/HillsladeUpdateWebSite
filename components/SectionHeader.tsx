"use client";

import { motion } from "framer-motion";
import { useInView } from "@/hooks/useInView";
import { useTheme } from "@/hooks/useTheme";

interface SectionHeaderProps {
    label: string;
    title: string;
    description?: string;
    align?: "left" | "center";
}

export default function SectionHeader({
    label,
    title,
    description,
    align = "left",
}: SectionHeaderProps) {
    const [ref, isInView] = useInView<HTMLDivElement>({ threshold: 0.2 });
    const { theme } = useTheme();
    const isDark = theme === "dark";

    return (
        <div
            ref={ref}
            className={`mb-16 md:mb-20 ${align === "center" ? "text-center" : ""}`}
        >
            <motion.p
                initial={{ opacity: 0, y: 20 }}
                animate={isInView ? { opacity: 1, y: 0 } : {}}
                transition={{ duration: 0.6, ease: "easeOut" }}
                className="label-text mb-4"
            >
                {label}
            </motion.p>

            <motion.h2
                initial={{ opacity: 0, y: 30 }}
                animate={isInView ? { opacity: 1, y: 0 } : {}}
                transition={{ duration: 0.7, delay: 0.1, ease: "easeOut" }}
                className={`text-display-md md:text-display-lg font-bold text-balance ${isDark ? "text-white" : "text-black-deep"
                    }`}
            >
                {title}
            </motion.h2>

            {/* Animated divider line */}
            <motion.div
                initial={{ width: 0 }}
                animate={isInView ? { width: "4rem" } : {}}
                transition={{ duration: 0.8, delay: 0.3, ease: "easeOut" }}
                className={`h-px mt-6 ${align === "center" ? "mx-auto" : ""} ${isDark ? "bg-white/20" : "bg-black/15"
                    }`}
            />

            {description && (
                <motion.p
                    initial={{ opacity: 0, y: 20 }}
                    animate={isInView ? { opacity: 1, y: 0 } : {}}
                    transition={{ duration: 0.6, delay: 0.4, ease: "easeOut" }}
                    className={`text-body-lg mt-6 max-w-2xl ${align === "center" ? "mx-auto" : ""
                        } ${isDark ? "text-gray-mid" : "text-black/50"}`}
                >
                    {description}
                </motion.p>
            )}
        </div>
    );
}
