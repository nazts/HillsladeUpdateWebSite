/*
 * Architecture & Development: naztwo
 */
"use client";

import { motion } from "framer-motion";
import { useInView } from "@/hooks/useInView";
import { useTheme } from "@/hooks/useTheme";

const footerLinks = [
    { href: "#about", label: "About" },
    { href: "#process", label: "Process" },
    { href: "#capabilities", label: "Capabilities" },
    { href: "#sustainability", label: "Sustainability" },
    { href: "#contact", label: "Contact" },
];

export default function Footer() {
    const [ref, isInView] = useInView<HTMLElement>({ threshold: 0.1 });
    const { theme } = useTheme();
    const isDark = theme === "dark";

    return (
        <footer ref={ref} className={`border-t ${isDark ? "bg-black border-white/[0.06]" : "bg-black-deep border-white/[0.06]"
            }`}>
            <div className="section-padding py-16 md:py-20">
                <div className="grid grid-cols-1 md:grid-cols-3 gap-12 md:gap-8 mb-16">
                    {/* Company Info */}
                    <motion.div
                        initial={{ opacity: 0, y: 20 }}
                        animate={isInView ? { opacity: 1, y: 0 } : {}}
                        transition={{ duration: 0.6 }}
                    >
                        <h3 className="text-body-lg font-semibold text-white mb-4">
                            <i className="bi bi-building mr-2" />
                            Hillsdale Assets S.A.
                        </h3>
                        <p className="text-body-sm text-gray-mid mb-4">
                            Our factory is located in the beautiful Dominican Republic
                        </p>
                        <div className="space-y-1 text-body-sm text-gray-mid">
                            <p className="flex items-center gap-2">
                                <i className="bi bi-clock text-[0.7rem]" />
                                Open today 09:00 am – 05:00 pm
                            </p>
                        </div>
                    </motion.div>

                    {/* Navigation */}
                    <motion.div
                        initial={{ opacity: 0, y: 20 }}
                        animate={isInView ? { opacity: 1, y: 0 } : {}}
                        transition={{ duration: 0.6, delay: 0.1 }}
                    >
                        <h3 className="text-body-lg font-semibold text-white mb-4">
                            <i className="bi bi-list mr-2" />
                            Navigation
                        </h3>
                        <nav className="space-y-2">
                            {footerLinks.map((link) => (
                                <a
                                    key={link.href}
                                    href={link.href}
                                    className="block text-body-sm text-gray-mid hover:text-white transition-colors duration-300"
                                >
                                    {link.label}
                                </a>
                            ))}
                        </nav>
                    </motion.div>

                    {/* Parent Company */}
                    <motion.div
                        initial={{ opacity: 0, y: 20 }}
                        animate={isInView ? { opacity: 1, y: 0 } : {}}
                        transition={{ duration: 0.6, delay: 0.2 }}
                    >
                        <h3 className="text-body-lg font-semibold text-white mb-4">
                            <i className="bi bi-diagram-3 mr-2" />
                            Division of Nesta MFG
                        </h3>
                        <div className="space-y-1 text-body-sm text-gray-mid">
                            <p>1220 Beauharnoise West Ste 308</p>
                            <p>Montreal, QC H4N 1J5 CA</p>
                        </div>
                    </motion.div>
                </div>

                {/* Bottom bar */}
                <div className="w-full h-px bg-white/[0.06] mb-8" />
                <motion.div
                    initial={{ opacity: 0 }}
                    animate={isInView ? { opacity: 1 } : {}}
                    transition={{ duration: 0.6, delay: 0.4 }}
                    className="flex flex-col md:flex-row justify-between items-center gap-4"
                >
                    <p className="text-body-sm text-gray-mid/60">
                        Copyright © 2021 Hillsdale Assets S.A. - All Rights Reserved.
                    </p>
                    <p className="text-body-sm text-gray-mid/40">
                        <i className="bi bi-water mr-1" />
                        Swimwear Manufacturing · Sustainable Future
                    </p>
                </motion.div>
            </div>
        </footer>
    );
}
