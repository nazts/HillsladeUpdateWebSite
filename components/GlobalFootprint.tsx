"use client";

import { motion } from "framer-motion";
import { useInView } from "@/hooks/useInView";
import { useTheme } from "@/hooks/useTheme";
import SectionHeader from "./SectionHeader";

const locations = [
    { id: "canada", name: "Canada", subtitle: "Nesta MFG HQ", x: 22, y: 28, icon: "bi-building" },
    { id: "usa", name: "USA", subtitle: "Export Market", x: 20, y: 40, icon: "bi-box-seam" },
    { id: "mexico", name: "Mexico", subtitle: "Export Market", x: 16, y: 48, icon: "bi-box-seam" },
    { id: "dr", name: "Dominican Republic", subtitle: "Manufacturing", x: 26, y: 48, primary: true, icon: "bi-gear" },
    { id: "hongkong", name: "Hong Kong", subtitle: "Supply Chain", x: 78, y: 48, icon: "bi-truck" },
    { id: "china", name: "China", subtitle: "Raw Materials", x: 75, y: 38, icon: "bi-layers" },
];

const connections = [
    { from: "dr", to: "canada" },
    { from: "dr", to: "usa" },
    { from: "dr", to: "mexico" },
    { from: "hongkong", to: "dr" },
    { from: "china", to: "dr" },
];

export default function GlobalFootprint() {
    const [mapRef, mapInView] = useInView<HTMLDivElement>({ threshold: 0.1 });
    const [mobileRef, mobileInView] = useInView<HTMLDivElement>({ threshold: 0.1 });
    const { theme } = useTheme();
    const isDark = theme === "dark";

    return (
        <section id="global" className={`section-padding section-spacing relative ${isDark ? "bg-black-rich" : "bg-white-off"
            }`}>
            <SectionHeader
                label="Global Footprint"
                title="Connected Across Continents"
                description="A strategic network spanning North America, the Caribbean, and Asia — ensuring seamless operations from raw materials to finished goods."
            />

            {/* Desktop Map */}
            <div ref={mapRef} className="hidden md:block relative w-full aspect-[2/1] max-w-6xl mx-auto">
                {/* Grid background */}
                <div
                    className={`absolute inset-0 ${isDark ? "opacity-[0.03]" : "opacity-[0.05]"}`}
                    style={{
                        backgroundImage: `
              linear-gradient(${isDark ? "rgba(255,255,255,0.3)" : "rgba(0,0,0,0.15)"} 1px, transparent 1px),
              linear-gradient(90deg, ${isDark ? "rgba(255,255,255,0.3)" : "rgba(0,0,0,0.15)"} 1px, transparent 1px)
            `,
                        backgroundSize: '40px 40px',
                    }}
                />

                {/* Connection lines */}
                <svg className="absolute inset-0 w-full h-full" viewBox="0 0 100 100" preserveAspectRatio="none">
                    {connections.map((conn, i) => {
                        const from = locations.find(l => l.id === conn.from)!;
                        const to = locations.find(l => l.id === conn.to)!;
                        return (
                            <motion.line
                                key={`${conn.from}-${conn.to}`}
                                x1={from.x}
                                y1={from.y}
                                x2={to.x}
                                y2={to.y}
                                stroke={isDark ? "rgba(255,255,255,0.08)" : "rgba(0,0,0,0.08)"}
                                strokeWidth="0.15"
                                strokeDasharray="1 1"
                                initial={{ pathLength: 0, opacity: 0 }}
                                animate={mapInView ? { pathLength: 1, opacity: 1 } : {}}
                                transition={{ delay: 0.5 + i * 0.15, duration: 1.2, ease: "easeOut" }}
                            />
                        );
                    })}
                </svg>

                {/* Location nodes */}
                {locations.map((loc, i) => (
                    <motion.div
                        key={loc.id}
                        initial={{ opacity: 0, scale: 0 }}
                        animate={mapInView ? { opacity: 1, scale: 1 } : {}}
                        transition={{ delay: 0.3 + i * 0.12, duration: 0.6, ease: [0.34, 1.56, 0.64, 1] as [number, number, number, number] }}
                        className="absolute -translate-x-1/2 -translate-y-1/2 group cursor-default"
                        style={{ left: `${loc.x}%`, top: `${loc.y}%` }}
                    >
                        {loc.primary && (
                            <motion.div
                                animate={{ scale: [1, 2.5, 1], opacity: [0.3, 0, 0.3] }}
                                transition={{ repeat: Infinity, duration: 3, ease: "easeInOut" }}
                                className={`absolute inset-0 w-4 h-4 -translate-x-1/2 -translate-y-1/2 left-1/2 top-1/2 border rounded-full ${isDark ? "border-white/20" : "border-black/20"
                                    }`}
                            />
                        )}

                        <div className={`w-3 h-3 rounded-full transition-colors duration-300 ${loc.primary
                                ? isDark ? 'bg-white' : 'bg-black'
                                : isDark ? 'bg-white/40 group-hover:bg-white' : 'bg-black/30 group-hover:bg-black'
                            }`} />

                        <div className={`absolute ${loc.y < 40 ? 'top-5' : '-top-12'} left-1/2 -translate-x-1/2 whitespace-nowrap text-center`}>
                            <p className={`text-body-sm font-medium ${loc.primary
                                    ? isDark ? 'text-white' : 'text-black'
                                    : isDark ? 'text-gray-light' : 'text-black/60'
                                }`}>
                                {loc.name}
                            </p>
                            <p className={`text-[0.65rem] mt-0.5 ${isDark ? "text-gray-mid" : "text-black/40"}`}>
                                {loc.subtitle}
                            </p>
                        </div>
                    </motion.div>
                ))}
            </div>

            {/* Mobile: Simplified vertical list */}
            <div ref={mobileRef} className="md:hidden space-y-3">
                {locations.map((loc, i) => (
                    <motion.div
                        key={loc.id}
                        initial={{ opacity: 0, x: -20 }}
                        animate={mobileInView ? { opacity: 1, x: 0 } : {}}
                        transition={{ delay: i * 0.08, duration: 0.5, ease: "easeOut" }}
                        className={`flex items-center gap-4 p-5 border transition-colors duration-300 ${loc.primary
                                ? isDark
                                    ? "border-white/20 bg-white/[0.03]"
                                    : "border-black/15 bg-black/[0.02]"
                                : isDark
                                    ? "border-white/[0.06]"
                                    : "border-black/[0.06]"
                            }`}
                    >
                        <i className={`bi ${loc.icon} text-lg flex-shrink-0 ${loc.primary
                                ? isDark ? "text-white" : "text-black"
                                : isDark ? "text-white/40" : "text-black/35"
                            }`} />
                        <div>
                            <p className={`text-body-md font-medium ${isDark ? "text-white" : "text-black-deep"}`}>
                                {loc.name}
                            </p>
                            <p className={`text-body-sm ${isDark ? "text-gray-mid" : "text-black/45"}`}>
                                {loc.subtitle}
                            </p>
                        </div>
                    </motion.div>
                ))}
            </div>
        </section>
    );
}
