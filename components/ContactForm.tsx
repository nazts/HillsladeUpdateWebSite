/*
 * Architecture & Development: naztwo
 */
"use client";

import { useState, FormEvent } from "react";
import { motion, AnimatePresence } from "framer-motion";
import { useInView } from "@/hooks/useInView";
import { useTheme } from "@/hooks/useTheme";
import SectionHeader from "./SectionHeader";

interface FormData {
    name: string;
    email: string;
    message: string;
}

interface FormErrors {
    name?: string;
    email?: string;
    message?: string;
}

export default function ContactForm() {
    const [ref, isInView] = useInView<HTMLDivElement>({ threshold: 0.1 });
    const { theme } = useTheme();
    const isDark = theme === "dark";

    const [formData, setFormData] = useState<FormData>({
        name: "",
        email: "",
        message: "",
    });
    const [errors, setErrors] = useState<FormErrors>({});
    const [submitted, setSubmitted] = useState(false);
    const [isSubmitting, setIsSubmitting] = useState(false);

    const validate = (): boolean => {
        const newErrors: FormErrors = {};
        if (!formData.name.trim()) newErrors.name = "Name is required";
        if (!formData.email.trim()) {
            newErrors.email = "Email is required";
        } else if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(formData.email)) {
            newErrors.email = "Please enter a valid email";
        }
        if (!formData.message.trim()) newErrors.message = "Message is required";
        setErrors(newErrors);
        return Object.keys(newErrors).length === 0;
    };

    const handleSubmit = async (e: FormEvent) => {
        e.preventDefault();
        if (!validate()) return;
        setIsSubmitting(true);
        await new Promise((resolve) => setTimeout(resolve, 1500));
        setIsSubmitting(false);
        setSubmitted(true);
    };

    const handleChange = (field: keyof FormData, value: string) => {
        setFormData((prev) => ({ ...prev, [field]: value }));
        if (errors[field as keyof FormErrors]) {
            setErrors((prev) => ({ ...prev, [field]: undefined }));
        }
    };

    const inputClasses = (hasError: boolean) =>
        `w-full bg-transparent border ${hasError
            ? "border-red-500/50"
            : isDark ? "border-white/[0.1]" : "border-black/[0.12]"
        } px-5 py-4 text-body-md ${isDark
            ? "text-white placeholder:text-gray-mid/50 focus:border-white/40"
            : "text-black-deep placeholder:text-black/25 focus:border-black/40"
        } focus:outline-none transition-colors duration-300`;

    return (
        <section id="contact" className={`section-padding section-spacing ${isDark ? "bg-black-deep" : "bg-white-off"
            }`}>
            <div className="divider-line mb-section" />

            <div className="max-w-3xl mx-auto">
                <SectionHeader
                    label="Contact Us"
                    title="Contact Us"
                    description="Drop us a line!"
                    align="center"
                />

                <div ref={ref}>
                    <AnimatePresence mode="wait">
                        {!submitted ? (
                            <motion.form
                                key="form"
                                initial={{ opacity: 0, y: 20 }}
                                animate={isInView ? { opacity: 1, y: 0 } : {}}
                                exit={{ opacity: 0, y: -20 }}
                                transition={{ duration: 0.6, ease: "easeOut" }}
                                onSubmit={handleSubmit}
                                className="space-y-5"
                                id="contact-form"
                                noValidate
                            >
                                {/* Name */}
                                <div>
                                    <div className="relative">
                                        <i className={`bi bi-person absolute left-4 top-1/2 -translate-y-1/2 text-sm ${isDark ? "text-white/20" : "text-black/20"
                                            }`} />
                                        <input
                                            type="text"
                                            placeholder="Name *"
                                            value={formData.name}
                                            onChange={(e) => handleChange("name", e.target.value)}
                                            className={`${inputClasses(!!errors.name)} pl-10`}
                                            id="input-name"
                                        />
                                    </div>
                                    {errors.name && (
                                        <motion.p initial={{ opacity: 0, y: -5 }} animate={{ opacity: 1, y: 0 }}
                                            className="text-red-500/70 text-body-sm mt-2">
                                            {errors.name}
                                        </motion.p>
                                    )}
                                </div>

                                {/* Email */}
                                <div>
                                    <div className="relative">
                                        <i className={`bi bi-envelope absolute left-4 top-1/2 -translate-y-1/2 text-sm ${isDark ? "text-white/20" : "text-black/20"
                                            }`} />
                                        <input
                                            type="email"
                                            placeholder="Email *"
                                            value={formData.email}
                                            onChange={(e) => handleChange("email", e.target.value)}
                                            className={`${inputClasses(!!errors.email)} pl-10`}
                                            id="input-email"
                                        />
                                    </div>
                                    {errors.email && (
                                        <motion.p initial={{ opacity: 0, y: -5 }} animate={{ opacity: 1, y: 0 }}
                                            className="text-red-500/70 text-body-sm mt-2">
                                            {errors.email}
                                        </motion.p>
                                    )}
                                </div>

                                {/* Message */}
                                <div>
                                    <div className="relative">
                                        <i className={`bi bi-chat-text absolute left-4 top-5 text-sm ${isDark ? "text-white/20" : "text-black/20"
                                            }`} />
                                        <textarea
                                            placeholder="Message *"
                                            rows={5}
                                            value={formData.message}
                                            onChange={(e) => handleChange("message", e.target.value)}
                                            className={`${inputClasses(!!errors.message)} resize-none pl-10`}
                                            id="input-message"
                                        />
                                    </div>
                                    {errors.message && (
                                        <motion.p initial={{ opacity: 0, y: -5 }} animate={{ opacity: 1, y: 0 }}
                                            className="text-red-500/70 text-body-sm mt-2">
                                            {errors.message}
                                        </motion.p>
                                    )}
                                </div>

                                <motion.button
                                    type="submit"
                                    disabled={isSubmitting}
                                    whileHover={{ scale: 1.01 }}
                                    whileTap={{ scale: 0.99 }}
                                    className={`w-full py-4 font-medium text-body-md uppercase tracking-[0.12em] transition-colors duration-300 disabled:opacity-50 disabled:cursor-not-allowed ${isDark
                                        ? "bg-white text-black hover:bg-gray-light"
                                        : "bg-black text-white hover:bg-black-soft"
                                        }`}
                                    id="submit-button"
                                >
                                    {isSubmitting ? (
                                        <span className="flex items-center justify-center gap-3">
                                            <motion.span
                                                animate={{ rotate: 360 }}
                                                transition={{ repeat: Infinity, duration: 1, ease: "linear" }}
                                                className={`w-4 h-4 border-2 rounded-full inline-block ${isDark
                                                    ? "border-black/30 border-t-black"
                                                    : "border-white/30 border-t-white"
                                                    }`}
                                            />
                                            Sending...
                                        </span>
                                    ) : (
                                        <>
                                            <i className="bi bi-send mr-2" />
                                            Send Message
                                        </>
                                    )}
                                </motion.button>

                                {/* Legal text */}
                                <p className={`text-center text-[0.7rem] mt-6 ${isDark ? "text-gray-mid/50" : "text-black/30"}`}>
                                    This site is protected by reCAPTCHA and the Google{" "}
                                    <span className="underline">Privacy Policy</span> and{" "}
                                    <span className="underline">Terms of Service</span> apply.
                                </p>
                            </motion.form>
                        ) : (
                            <motion.div
                                key="success"
                                initial={{ opacity: 0, scale: 0.95 }}
                                animate={{ opacity: 1, scale: 1 }}
                                transition={{ duration: 0.6, ease: "easeOut" }}
                                className="text-center py-20"
                            >
                                <motion.div
                                    initial={{ scale: 0 }}
                                    animate={{ scale: 1 }}
                                    transition={{ delay: 0.2, type: "spring", stiffness: 200, damping: 15 }}
                                    className={`w-16 h-16 mx-auto mb-8 border rounded-full flex items-center justify-center ${isDark ? "border-white/20" : "border-black/15"
                                        }`}
                                >
                                    <i className={`bi bi-check-lg text-2xl ${isDark ? "text-white" : "text-black"}`} />
                                </motion.div>
                                <h3 className={`text-display-sm font-bold mb-3 ${isDark ? "text-white" : "text-black-deep"
                                    }`}>Message Sent</h3>
                                <p className={`text-body-md max-w-md mx-auto ${isDark ? "text-gray-mid" : "text-black/50"
                                    }`}>
                                    Thank you for reaching out. Our team will respond within 24–48 hours.
                                </p>
                            </motion.div>
                        )}
                    </AnimatePresence>
                </div>
            </div>
        </section>
    );
}
