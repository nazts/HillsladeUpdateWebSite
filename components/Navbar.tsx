/*
 * Architecture & Development: naztwo
 */
"use client";

import { useState, useEffect } from "react";
import { motion, AnimatePresence } from "framer-motion";
import ThemeToggle from "./ThemeToggle";
import { useTheme } from "@/hooks/useTheme";

const navLinks = [
    { href: "#about", label: "About" },
    { href: "#process", label: "Process" },
    { href: "#capabilities", label: "Capabilities" },
    { href: "#sustainability", label: "Sustainability" },
    { href: "#contact", label: "Contact" },
];

export default function Navbar() {
    const [scrolled, setScrolled] = useState(false);
    const [menuOpen, setMenuOpen] = useState(false);
    const { theme } = useTheme();

    useEffect(() => {
        const handleScroll = () => {
            setScrolled(window.scrollY > 50);
        };
        window.addEventListener("scroll", handleScroll, { passive: true });
        return () => window.removeEventListener("scroll", handleScroll);
    }, []);

    // Lock body scroll when menu is open
    useEffect(() => {
        if (menuOpen) {
            document.body.style.overflow = "hidden";
        } else {
            document.body.style.overflow = "";
        }
        return () => { document.body.style.overflow = ""; };
    }, [menuOpen]);

    const handleLinkClick = () => {
        setMenuOpen(false);
    };

    const navBg = scrolled
        ? theme === "dark"
            ? "bg-black/95 backdrop-blur-md border-b border-white/[0.06]"
            : "bg-white/95 backdrop-blur-md border-b border-black/[0.06] shadow-sm"
        : "bg-transparent";

    const hamburgerColor = theme === "dark" ? "bg-white" : scrolled ? "bg-black" : "bg-white";

    return (
        <>
            <motion.nav
                initial={{ y: -100 }}
                animate={{ y: 0 }}
                transition={{ duration: 0.8, ease: [0.25, 0.46, 0.45, 0.94] as [number, number, number, number] }}
                className={`fixed top-0 left-0 right-0 z-50 transition-all duration-700 ease-in-out ${navBg}`}
            >
                <div className="flex items-center justify-between section-padding py-4 lg:py-5">
                    {/* Logo — Text wordmark */}
                    <a href="#" className="relative z-50 flex items-center gap-2">
                        <span className={`text-sm lg:text-base font-bold uppercase tracking-[0.2em] transition-colors duration-300 ${scrolled && theme === "light" ? "text-black" : "text-white"
                            }`}>
                            HILLSDALE
                        </span>
                    </a>

                    {/* Desktop Navigation */}
                    <div className="hidden lg:flex items-center gap-8">
                        {navLinks.map((link) => (
                            <a
                                key={link.href}
                                href={link.href}
                                className={`text-body-sm transition-colors duration-300 relative group ${scrolled && theme === "light"
                                    ? "text-black/60 hover:text-black"
                                    : "text-gray-light hover:text-white"
                                    }`}
                            >
                                {link.label}
                                <span className={`absolute bottom-0 left-0 w-0 h-px transition-all duration-300 group-hover:w-full ${scrolled && theme === "light" ? "bg-black" : "bg-white"
                                    }`} />
                            </a>
                        ))}
                        <ThemeToggle />
                    </div>

                    {/* Mobile: Theme Toggle + Hamburger */}
                    <div className="lg:hidden flex items-center gap-3 relative z-50">
                        <ThemeToggle />
                        <button
                            onClick={() => setMenuOpen(!menuOpen)}
                            className="w-10 h-10 flex flex-col items-center justify-center gap-1.5"
                            aria-label="Toggle menu"
                            id="menu-toggle"
                        >
                            <motion.span
                                animate={menuOpen ? { rotate: 45, y: 6 } : { rotate: 0, y: 0 }}
                                className={`w-6 h-px block ${menuOpen ? "bg-white" : hamburgerColor}`}
                            />
                            <motion.span
                                animate={menuOpen ? { opacity: 0 } : { opacity: 1 }}
                                className={`w-6 h-px block ${menuOpen ? "bg-white" : hamburgerColor}`}
                            />
                            <motion.span
                                animate={menuOpen ? { rotate: -45, y: -6 } : { rotate: 0, y: 0 }}
                                className={`w-6 h-px block ${menuOpen ? "bg-white" : hamburgerColor}`}
                            />
                        </button>
                    </div>
                </div>
            </motion.nav>

            {/* Mobile Fullscreen Menu */}
            <AnimatePresence>
                {menuOpen && (
                    <motion.div
                        initial={{ opacity: 0 }}
                        animate={{ opacity: 1 }}
                        exit={{ opacity: 0 }}
                        transition={{ duration: 0.4 }}
                        className="fixed inset-0 z-40 bg-black flex flex-col items-center justify-center"
                    >
                        <nav className="flex flex-col items-center gap-8">
                            {navLinks.map((link, i) => (
                                <motion.a
                                    key={link.href}
                                    href={link.href}
                                    onClick={handleLinkClick}
                                    initial={{ opacity: 0, y: 30 }}
                                    animate={{ opacity: 1, y: 0 }}
                                    exit={{ opacity: 0, y: -20 }}
                                    transition={{ delay: i * 0.08, duration: 0.5 }}
                                    className="text-display-sm text-white hover:text-gray-light transition-colors duration-300"
                                >
                                    {link.label}
                                </motion.a>
                            ))}
                        </nav>

                        <motion.div
                            initial={{ opacity: 0 }}
                            animate={{ opacity: 1 }}
                            transition={{ delay: 0.5 }}
                            className="absolute bottom-12 text-center"
                        >
                            <p className="label-text text-gray-mid">Hillsdale Assets S.A.</p>
                            <p className="text-body-sm text-gray-mid/60 mt-2">
                                Swimwear Manufacturing — Dominican Republic
                            </p>
                        </motion.div>
                    </motion.div>
                )}
            </AnimatePresence>
        </>
    );
}
