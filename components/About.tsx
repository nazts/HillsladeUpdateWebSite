/*
 * Architecture & Development: naztwo
 */
"use client";

import { motion } from "framer-motion";
import { useInView } from "@/hooks/useInView";
import { useTheme } from "@/hooks/useTheme";
import SectionHeader from "./SectionHeader";

const stats = [
    { value: "32+", label: "Years in Swimwear Manufacturing" },
    { value: "96%", label: "Solar Energy Target" },
    { value: "AQL 2.5", label: "Quality Inspection Standard" },
    { value: "BSCI", label: "Certified Ethical Manufacturing" },
];

const infoCards = [
    {
        icon: "bi-building",
        title: "Division of Nesta MFG",
        desc: "Montreal, Canada",
    },
    {
        icon: "bi-geo-alt",
        title: "Manufacturing Facility",
        desc: "Parque Industrial #11\nZona Franca de Moca\nProvincia Espaillat\nRepública Dominicana",
    },
    {
        icon: "bi-globe2",
        title: "Supply Chain Origins",
        desc: "Hong Kong & China",
    },
    {
        icon: "bi-patch-check",
        title: "Certification",
        desc: "amfori BSCI Certified",
    },
];

export default function About() {
    const [statsRef, statsInView] = useInView<HTMLDivElement>({ threshold: 0.15 });
    const [cardsRef, cardsInView] = useInView<HTMLDivElement>({ threshold: 0.1 });
    const [textRef, textInView] = useInView<HTMLDivElement>({ threshold: 0.2 });
    const { theme } = useTheme();

    const isDark = theme === "dark";

    return (
        <section id="about" className={`section-padding section-spacing ${isDark ? "bg-black" : "bg-white"}`}>
            <div className="divider-line mb-section" />

            <SectionHeader
                label="About Us"
                title="About Us"
                description="Dedicated to innovation, quality and sustainability in swimwear manufacturing."
            />

            {/* Mission Statement */}
            <div ref={textRef} className="mb-20 md:mb-28 max-w-4xl">
                <motion.p
                    initial={{ opacity: 0, y: 25 }}
                    animate={textInView ? { opacity: 1, y: 0 } : {}}
                    transition={{ duration: 0.8, ease: "easeOut" }}
                    className={`text-body-lg md:text-display-sm leading-relaxed font-light ${isDark ? "text-gray-light" : "text-black/70"
                        }`}
                >
                    Hillsdale is committed to manufacturing high quality, innovative, and eco-friendly
                    swimwear products for the modern consumer. Taking inspiration from the power and
                    beauty of the oceans and motivated by the United Nations Sustainable Development Goals,
                    Hillsdale has pledged itself to environmentally responsible manufacturing and creating
                    a better and more sustainable future.
                </motion.p>
            </div>

            {/* Stats Grid */}
            <div
                ref={statsRef}
                className={`grid grid-cols-2 lg:grid-cols-4 gap-px mb-20 md:mb-28 ${isDark ? "bg-white/[0.06]" : "bg-black/[0.06]"
                    }`}
            >
                {stats.map((stat, i) => (
                    <motion.div
                        key={stat.label}
                        initial={{ opacity: 0, y: 20 }}
                        animate={statsInView ? { opacity: 1, y: 0 } : {}}
                        transition={{ delay: i * 0.1, duration: 0.6, ease: "easeOut" }}
                        className={`p-6 md:p-10 text-center ${isDark ? "bg-black" : "bg-white"}`}
                    >
                        <p className={`text-display-md md:text-display-lg font-bold mb-2 ${isDark ? "text-white" : "text-black-deep"
                            }`}>
                            {stat.value}
                        </p>
                        <p className={`text-body-sm ${isDark ? "text-gray-mid" : "text-black/50"}`}>
                            {stat.label}
                        </p>
                    </motion.div>
                ))}
            </div>

            {/* Info Cards Grid */}
            <div
                ref={cardsRef}
                className="grid grid-cols-1 md:grid-cols-2 gap-4 md:gap-6"
            >
                {infoCards.map((card, i) => (
                    <motion.div
                        key={card.title}
                        initial={{ opacity: 0, y: 25 }}
                        animate={cardsInView ? { opacity: 1, y: 0 } : {}}
                        transition={{ delay: i * 0.12, duration: 0.6, ease: "easeOut" }}
                        className={`glass-card p-8 md:p-10 hover-lift group`}
                    >
                        <i className={`bi ${card.icon} text-2xl mb-4 block ${isDark ? "text-white/60" : "text-black/50"
                            } group-hover:${isDark ? "text-white" : "text-black"} transition-colors duration-300`} />
                        <h3 className={`text-body-lg font-semibold mb-2 transition-colors ${isDark ? "text-white group-hover:text-gray-light" : "text-black-deep group-hover:text-black/70"
                            }`}>
                            {card.title}
                        </h3>
                        <p className={`text-body-sm whitespace-pre-line ${isDark ? "text-gray-mid" : "text-black/50"
                            }`}>
                            {card.desc}
                        </p>
                    </motion.div>
                ))}
            </div>
        </section>
    );
}
