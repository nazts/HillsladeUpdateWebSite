/*
 * Architecture & Development: naztwo
 */
"use client";

import { motion } from "framer-motion";
import { useInView } from "@/hooks/useInView";
import { useTheme } from "@/hooks/useTheme";
import Image from "next/image";

/* ===== SUSTAINABILITY GOALS ===== */
const sustainabilityGoals = [
    {
        title: "96% Solar Energy",
        desc: "96% of our energy needs will come from solar power.",
        icon: "bi-sun",
    },
    {
        title: "Plastics Education",
        desc: "Develop education program for employees on single-use plastics and recycling.",
        icon: "bi-recycle",
    },
    {
        title: "Carbon Neutral",
        desc: "Becoming a carbon neutral company through measurable emissions reduction.",
        icon: "bi-tree",
    },
    {
        title: "Zero Landfill Waste",
        desc: "Drastically reduce landfill waste through circular economy practices.",
        icon: "bi-trash3",
    },
    {
        title: "Environmental Causes",
        desc: "Supporting environmental causes and conservation initiatives worldwide.",
        icon: "bi-globe-americas",
    },
    {
        title: "B Corp Certification",
        desc: "Become a B Corp Certified company meeting the highest social and environmental standards.",
        icon: "bi-award",
    },
];

/* ===== I MADE YOUR CLOTHES ITEMS ===== */
const clothesItems = [
    {
        title: "Living Wages",
        desc: "Use part of the profits to improve the living wages of our dedicated employees.",
        icon: "bi-wallet2",
    },
    {
        title: "Zero Waste Fabric",
        desc: "Repurpose fabric ends to eliminate most landfill waste.",
        icon: "bi-recycle",
    },
    {
        title: "Animal Shelters",
        desc: "Support animal shelters in the Dominican Republic community.",
        icon: "bi-heart",
    },
    {
        title: "Safe Workplace",
        desc: "We provide a safe and respectable work environment for all employees.",
        icon: "bi-shield-check",
    },
    {
        title: "Career Growth",
        desc: "We help our employees improve their skill set and encourage promotions within.",
        icon: "bi-graph-up-arrow",
    },
];

export default function Sustainability() {
    const [goalsRef, goalsInView] = useInView<HTMLDivElement>({ threshold: 0.1 });
    const [clothesRef, clothesInView] = useInView<HTMLDivElement>({ threshold: 0.1 });
    const [causesRef, causesInView] = useInView<HTMLDivElement>({ threshold: 0.15 });
    const { theme } = useTheme();
    const isDark = theme === "dark";

    return (
        <section id="sustainability" className={`relative ${isDark ? "bg-black" : "bg-white"}`}>
            {/* Full-width editorial banner */}
            <div className="relative h-[50vh] md:h-[60vh] overflow-hidden">
                <Image
                    src="/image/rs=w_1240,h_620,cg_true (1).webp"
                    alt="Sustainability at Hillsdale Assets"
                    fill
                    className="object-cover"
                    sizes="100vw"
                />
                <div className="absolute inset-0 bg-black/50" />
                <div className="absolute inset-0 bg-gradient-to-b from-transparent to-black/80" />
                <motion.div
                    initial={{ opacity: 0, y: 30 }}
                    whileInView={{ opacity: 1, y: 0 }}
                    transition={{ duration: 0.8 }}
                    viewport={{ once: true }}
                    className="absolute bottom-12 md:bottom-20 section-padding"
                >
                    <p className="label-text !text-white/60 mb-4">
                        <i className="bi bi-leaf mr-2" />
                        Our Commitment
                    </p>
                    <h2 className="text-display-lg md:text-display-xl font-bold text-white text-balance max-w-4xl">
                        Sustainability Is Not a Goal.
                        <br />
                        <span className="text-gray-light">It&apos;s Our Standard.</span>
                    </h2>
                </motion.div>
            </div>

            <div className="section-padding section-spacing">

                {/* ===== SUSTAINABILITY GOALS ===== */}
                <div ref={goalsRef} className="mb-24 md:mb-32">
                    <motion.p
                        initial={{ opacity: 0, y: 15 }}
                        animate={goalsInView ? { opacity: 1, y: 0 } : {}}
                        transition={{ duration: 0.6 }}
                        className="label-text mb-4"
                    >
                        <i className="bi bi-lightning-charge mr-2" />
                        Sustainability Goals
                    </motion.p>
                    <motion.h3
                        initial={{ opacity: 0, y: 20 }}
                        animate={goalsInView ? { opacity: 1, y: 0 } : {}}
                        transition={{ duration: 0.6, delay: 0.1 }}
                        className={`text-display-sm md:text-display-md font-bold mb-12 ${isDark ? "text-white" : "text-black-deep"
                            }`}
                    >
                        Sustainability Goals
                    </motion.h3>

                    <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-4 md:gap-6">
                        {sustainabilityGoals.map((goal, i) => (
                            <motion.div
                                key={goal.title}
                                initial={{ opacity: 0, y: 25 }}
                                animate={goalsInView ? { opacity: 1, y: 0 } : {}}
                                transition={{ delay: i * 0.1 + 0.2, duration: 0.7, ease: "easeOut" }}
                                className={`border p-8 md:p-10 relative overflow-hidden group transition-colors duration-500 ${isDark
                                    ? "border-white/[0.08] hover:border-white/[0.15]"
                                    : "border-black/[0.08] hover:border-black/[0.15]"
                                    }`}
                            >
                                {/* Background glow */}
                                <div className={`absolute top-0 right-0 w-32 h-32 rounded-full blur-3xl transition-colors duration-700 ${isDark
                                    ? "bg-white/[0.01] group-hover:bg-white/[0.03]"
                                    : "bg-black/[0.01] group-hover:bg-black/[0.02]"
                                    }`} />

                                <i className={`bi ${goal.icon} text-2xl mb-5 block ${isDark ? "text-white/40" : "text-black/35"
                                    }`} />
                                <h4 className={`text-body-lg font-semibold mb-3 ${isDark ? "text-white" : "text-black-deep"
                                    }`}>{goal.title}</h4>
                                <p className={`text-body-sm ${isDark ? "text-gray-mid" : "text-black/50"}`}>
                                    {goal.desc}
                                </p>
                            </motion.div>
                        ))}
                    </div>
                </div>

                {/* ===== I MADE YOUR CLOTHES CAMPAIGN ===== */}
                <div className="divider-line mb-16 md:mb-20" />

                <div ref={clothesRef} className="mb-24 md:mb-32">
                    <motion.p
                        initial={{ opacity: 0, y: 15 }}
                        animate={clothesInView ? { opacity: 1, y: 0 } : {}}
                        transition={{ duration: 0.6 }}
                        className="label-text mb-4"
                    >
                        <i className="bi bi-people mr-2" />
                        Social Responsibility
                    </motion.p>
                    <motion.h3
                        initial={{ opacity: 0, y: 20 }}
                        animate={clothesInView ? { opacity: 1, y: 0 } : {}}
                        transition={{ duration: 0.6, delay: 0.1 }}
                        className={`text-display-sm md:text-display-md font-bold mb-8 ${isDark ? "text-white" : "text-black-deep"
                            }`}
                    >
                        I Made Your Clothes Campaign
                    </motion.h3>

                    <motion.p
                        initial={{ opacity: 0, y: 20 }}
                        animate={clothesInView ? { opacity: 1, y: 0 } : {}}
                        transition={{ duration: 0.7, delay: 0.2 }}
                        className={`text-body-lg leading-relaxed max-w-3xl mb-12 ${isDark ? "text-gray-light" : "text-black/60"
                            }`}
                    >
                        Hillsdale&apos;s most important assets are our employees. We provide a safe and
                        respectable work environment. We help our employees improve their skill set and
                        encourage promotions within. Hillsdale is involved in the &ldquo;I made your clothes&rdquo;
                        campaign bringing awareness to the human beings behind our products.
                    </motion.p>

                    {/* Editorial image */}
                    <motion.div
                        initial={{ opacity: 0 }}
                        animate={clothesInView ? { opacity: 1 } : {}}
                        transition={{ duration: 0.8, delay: 0.3 }}
                        className="relative aspect-[16/7] mb-12 overflow-hidden rounded-sm"
                    >
                        <Image
                            src="/image/fx-gs.webp"
                            alt="I Made Your Clothes — Hillsdale Assets employees"
                            fill
                            className="object-cover grayscale"
                            sizes="100vw"
                        />
                        <div className="absolute inset-0 bg-black/30" />
                        <div className="absolute bottom-6 left-6 md:bottom-10 md:left-10">
                            <p className="label-text !text-white/60">
                                <i className="bi bi-person-badge mr-1" />
                                I Made Your Clothes
                            </p>
                        </div>
                    </motion.div>

                    <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-4 md:gap-6">
                        {clothesItems.map((item, i) => (
                            <motion.div
                                key={item.title}
                                initial={{ opacity: 0, y: 20 }}
                                animate={clothesInView ? { opacity: 1, y: 0 } : {}}
                                transition={{ delay: i * 0.1 + 0.4, duration: 0.6, ease: "easeOut" }}
                                className={`border-l-2 pl-6 py-4 transition-colors duration-500 ${isDark
                                    ? "border-white/10 hover:border-white/30"
                                    : "border-black/10 hover:border-black/30"
                                    }`}
                            >
                                <h4 className={`text-body-lg font-semibold mb-2 flex items-center gap-2 ${isDark ? "text-white" : "text-black-deep"
                                    }`}>
                                    <i className={`bi ${item.icon} text-base ${isDark ? "text-white/40" : "text-black/35"
                                        }`} />
                                    {item.title}
                                </h4>
                                <p className={`text-body-sm ${isDark ? "text-gray-mid" : "text-black/50"}`}>
                                    {item.desc}
                                </p>
                            </motion.div>
                        ))}
                    </div>
                </div>

                {/* ===== CAUSES ===== */}
                <div className="divider-line mb-16 md:mb-20" />

                <div ref={causesRef}>
                    <motion.p
                        initial={{ opacity: 0, y: 15 }}
                        animate={causesInView ? { opacity: 1, y: 0 } : {}}
                        transition={{ duration: 0.6 }}
                        className="label-text mb-4"
                    >
                        <i className="bi bi-globe2 mr-2" />
                        Causes
                    </motion.p>
                    <motion.h3
                        initial={{ opacity: 0, y: 20 }}
                        animate={causesInView ? { opacity: 1, y: 0 } : {}}
                        transition={{ duration: 0.6, delay: 0.1 }}
                        className={`text-display-sm md:text-display-md font-bold mb-12 ${isDark ? "text-white" : "text-black-deep"
                            }`}
                    >
                        Causes
                    </motion.h3>

                    <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
                        {/* Ocean Research */}
                        <motion.div
                            initial={{ opacity: 0, y: 25 }}
                            animate={causesInView ? { opacity: 1, y: 0 } : {}}
                            transition={{ delay: 0.2, duration: 0.7, ease: "easeOut" }}
                            className={`border p-8 md:p-12 relative overflow-hidden group transition-colors duration-500 ${isDark
                                ? "border-white/[0.08] hover:border-white/[0.15]"
                                : "border-black/[0.08] hover:border-black/[0.15]"
                                }`}
                        >
                            <div className={`absolute top-0 left-0 w-full h-1 ${isDark
                                ? "bg-gradient-to-r from-white/10 via-white/20 to-white/10"
                                : "bg-gradient-to-r from-black/5 via-black/10 to-black/5"
                                }`} />
                            <i className={`bi bi-water text-3xl mb-6 block ${isDark ? "text-white/40" : "text-black/35"}`} />
                            <h4 className={`text-display-sm font-semibold mb-4 ${isDark ? "text-white" : "text-black-deep"
                                }`}>Ocean Research</h4>
                            <p className={`text-body-md leading-relaxed mb-4 ${isDark ? "text-gray-mid" : "text-black/50"
                                }`}>
                                Supporting Ocean Research through the study of sharks.
                                Oceans are our biggest ecosystem.
                            </p>
                            <div className="flex items-center gap-4">
                                <div className={`w-12 h-px ${isDark ? "bg-white/20" : "bg-black/15"}`} />
                                <span className={`text-body-sm italic ${isDark ? "text-gray-mid" : "text-black/45"}`}>
                                    Protecting the world&apos;s oceans for future generations.
                                </span>
                            </div>
                        </motion.div>

                        {/* UN Global Initiatives */}
                        <motion.div
                            initial={{ opacity: 0, y: 25 }}
                            animate={causesInView ? { opacity: 1, y: 0 } : {}}
                            transition={{ delay: 0.35, duration: 0.7, ease: "easeOut" }}
                            className={`border p-8 md:p-12 relative overflow-hidden group transition-colors duration-500 ${isDark
                                ? "border-white/[0.08] hover:border-white/[0.15]"
                                : "border-black/[0.08] hover:border-black/[0.15]"
                                }`}
                        >
                            <div className={`absolute top-0 left-0 w-full h-1 ${isDark
                                ? "bg-gradient-to-r from-white/10 via-white/20 to-white/10"
                                : "bg-gradient-to-r from-black/5 via-black/10 to-black/5"
                                }`} />
                            <i className={`bi bi-globe text-3xl mb-6 block ${isDark ? "text-white/40" : "text-black/35"}`} />
                            <h4 className={`text-display-sm font-semibold mb-4 ${isDark ? "text-white" : "text-black-deep"
                                }`}>United Nations Global Initiatives</h4>
                            <p className={`text-body-md leading-relaxed mb-4 ${isDark ? "text-gray-mid" : "text-black/50"
                                }`}>
                                Hillsdale supports and promotes the United Nations Global Initiatives,
                                aligning our business practices with the Sustainable Development Goals.
                            </p>
                            <div className="flex items-center gap-4">
                                <div className={`w-12 h-px ${isDark ? "bg-white/20" : "bg-black/15"}`} />
                                <span className={`text-body-sm italic ${isDark ? "text-gray-mid" : "text-black/45"}`}>
                                    Building a more sustainable and equitable world.
                                </span>
                            </div>
                        </motion.div>
                    </div>
                </div>
            </div>
        </section>
    );
}
