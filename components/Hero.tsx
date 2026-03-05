/*
 * Architecture & Development: naztwo
 */
"use client";

import { motion } from "framer-motion";
import Image from "next/image";

const textVariants = {
    hidden: { opacity: 0, y: 40 },
    visible: (i: number) => ({
        opacity: 1,
        y: 0,
        transition: {
            delay: 0.5 + i * 0.2,
            duration: 0.9,
            ease: [0.25, 0.46, 0.45, 0.94] as [number, number, number, number],
        },
    }),
};

export default function Hero() {
    return (
        <section id="hero" className="relative w-full h-screen overflow-hidden">
            {/* Background Image */}
            <div className="absolute inset-0">
                <Image
                    src="/image/rs=w_1240,h_620,cg_true (1).webp"
                    alt="Hillsdale Assets Swimwear Manufacturing"
                    fill
                    className="object-cover object-[center_20%]"
                    sizes="100vw"
                    priority
                />
            </div>

            {/* Dark overlay */}
            <div className="absolute inset-0 bg-black/65 z-10" />

            {/* Subtle grid pattern */}
            <div
                className="absolute inset-0 z-10 opacity-[0.03]"
                style={{
                    backgroundImage: `
            linear-gradient(rgba(255,255,255,0.5) 1px, transparent 1px),
            linear-gradient(90deg, rgba(255,255,255,0.5) 1px, transparent 1px)
          `,
                    backgroundSize: '60px 60px',
                }}
            />

            {/* Bottom gradient fade */}
            <div className="absolute bottom-0 left-0 right-0 h-40 gradient-fade-bottom z-10" />

            {/* Content */}
            <div className="relative z-20 h-full flex flex-col justify-center items-start section-padding">
                <div className="max-w-5xl">
                    {/* Label */}
                    <motion.p
                        custom={0}
                        variants={textVariants}
                        initial="hidden"
                        animate="visible"
                        className="label-text mb-6 md:mb-8 !text-white/60"
                    >
                        <i className="bi bi-water mr-2 text-[0.65rem]" />
                        32 Years of Making It Happen
                    </motion.p>

                    {/* Title */}
                    <motion.h1
                        custom={1}
                        variants={textVariants}
                        initial="hidden"
                        animate="visible"
                        className="text-display-xl font-bold text-white mb-6 md:mb-8 text-balance"
                    >
                        SWIMWEAR
                        <br />
                        MANUFACTURING
                    </motion.h1>

                    {/* Subtitle */}
                    <motion.p
                        custom={2}
                        variants={textVariants}
                        initial="hidden"
                        animate="visible"
                        className="text-body-lg md:text-display-sm font-light text-gray-light max-w-2xl mb-10 md:mb-12"
                    >
                        High quality, innovative and eco-friendly swimwear for the modern consumer.
                    </motion.p>

                    {/* CTA Button */}
                    <motion.a
                        custom={3}
                        variants={textVariants}
                        initial="hidden"
                        animate="visible"
                        href="#about"
                        className="inline-flex items-center gap-3 px-8 py-4 border border-white/30 text-white text-body-sm uppercase tracking-[0.15em] font-medium hover:bg-white hover:text-black transition-all duration-500 group"
                        id="hero-cta"
                    >
                        Discover Our Impact
                        <i className="bi bi-arrow-right transform group-hover:translate-x-1 transition-transform duration-300" />
                    </motion.a>
                </div>
            </div>

            {/* Scroll Indicator */}
            <motion.div
                initial={{ opacity: 0 }}
                animate={{ opacity: 1 }}
                transition={{ delay: 2, duration: 1 }}
                className="absolute bottom-6 left-1/2 -translate-x-1/2 z-20 hidden md:flex flex-col items-center gap-2"
            >
                <span className="text-label text-white/40 tracking-widest text-[0.65rem]">SCROLL</span>
                <motion.div
                    animate={{ y: [0, 8, 0] }}
                    transition={{ repeat: Infinity, duration: 1.8, ease: "easeInOut" }}
                    className="w-px h-8 bg-gradient-to-b from-white/40 to-transparent"
                />
            </motion.div>
        </section>
    );
}
