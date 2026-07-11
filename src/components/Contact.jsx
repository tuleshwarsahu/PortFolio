import React, { useState } from "react";
import { motion, AnimatePresence } from "framer-motion";
import { Mail, Phone, MapPin, Send, Github, Linkedin, Instagram, Facebook, ExternalLink, Copy, Check } from "lucide-react";
import { FaWhatsapp, FaReddit } from "react-icons/fa";

const contactMethods = [
    {
        id: "gmail",
        name: "Gmail",
        value: "tuleshwarsahu751@gmail.com",
        href: "mailto:tuleshwarsahu751@gmail.com",
        icon: Mail,
        color: "#EA4335",
        bgLight: "rgba(234, 67, 53, 0.1)",
    },
    {
        id: "location",
        name: "Location",
        value: "Ramnagar Raipur C.G.",
        href: "https://maps.google.com/?q=Ramnagar+Raipur+C.G.",
        icon: MapPin,
        color: "#4285F4",
        bgLight: "rgba(66, 133, 244, 0.1)",
    },
    {
        id: "call",
        name: "Call",
        value: "+919407916514",
        href: "tel:+919407916514",
        icon: Phone,
        color: "#34A853",
        bgLight: "rgba(52, 168, 83, 0.1)",
    },
    {
        id: "github",
        name: "GitHub",
        value: "github.com/tuleshwarsahu",
        href: "https://github.com/tuleshwarsahu",
        icon: Github,
        color: "#f0f6fc",
        bgLight: "rgba(240, 246, 252, 0.1)",
    },
    {
        id: "insta",
        name: "Instagram",
        value: "instagram.com/tules_warsahu",
        href: "https://www.instagram.com/tules_warsahu",
        icon: Instagram,
        color: "#E4405F",
        bgLight: "rgba(228, 64, 95, 0.1)",
    },
    {
        id: "linkedin",
        name: "LinkedIn",
        value: "linkedin.com/in/tuleshwar-sahu-2588b8317",
        href: "https://www.linkedin.com/in/tuleshwar-sahu-2588b8317/",
        icon: Linkedin,
        color: "#0077B5",
        bgLight: "rgba(0, 119, 181, 0.1)",
    },
    {
        id: "facebook",
        name: "Facebook",
        value: "facebook.com/tuleshwar.sahu.927758",
        href: "https://www.facebook.com/tuleshwar.sahu.927758",
        icon: Facebook,
        color: "#1877F2",
        bgLight: "rgba(24, 119, 242, 0.1)",
    },
    {
        id: "whatsapp",
        name: "WhatsApp",
        value: "+919407916514",
        href: "https://wa.me/919407916514",
        icon: FaWhatsapp,
        color: "#25D366",
        bgLight: "rgba(37, 211, 102, 0.1)",
    },
    {
        id: "reddit",
        name: "Reddit",
        value: "reddit.com/user/tuleshwar_sahu",
        href: "https://www.reddit.com/user/tuleshwar_sahu",
        icon: FaReddit,
        color: "#FF4500",
        bgLight: "rgba(255, 69, 0, 0.1)",
    },
];

const Contact = () => {
    const [activeContact, setActiveContact] = useState(contactMethods[0]);
    const [isHovered, setIsHovered] = useState(false);

    return (
        <section id="contact" className="py-12 md:py-24 bg-slate-900 shadow-2xl">
            <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
                <div className="text-center mb-8 md:mb-12">
                    <motion.h2
                        initial={{ opacity: 0, y: 20 }}
                        whileInView={{ opacity: 1, y: 0 }}
                        viewport={{ once: true }}
                        className="text-3xl md:text-4xl font-bold mb-4"
                    >
                        Get In <span className="text-cyan-400">Touch</span>
                    </motion.h2>
                    <motion.p
                        initial={{ opacity: 0, y: 20 }}
                        whileInView={{ opacity: 1, y: 0 }}
                        viewport={{ once: true }}
                        transition={{ delay: 0.1 }}
                        className="text-slate-400 max-w-2xl mx-auto"
                    >
                        Have a project in mind or just want to say hi? Feel free to reach out!
                    </motion.p>
                </div>

                {/* Rotating Circle Orbit Icons */}
                <div className="max-w-4xl mx-auto mb-10 md:mb-16 flex items-center justify-center">
                    <div className="relative w-full max-w-[450px] h-[360px] sm:h-[450px] md:h-[500px] flex items-center justify-center overflow-visible select-none">
                        {/* Custom Animation and Responsive Orbit Radius Styles */}
                        <style>{`
                            :root {
                                --orbit-radius: 110px;
                            }
                            @media (min-width: 640px) {
                                :root {
                                    --orbit-radius: 150px;
                                }
                            }
                            @media (min-width: 768px) {
                                :root {
                                    --orbit-radius: 180px;
                                }
                            }
                            @keyframes orbit-rotate {
                                0% {
                                    transform: rotate(0deg);
                                }
                                100% {
                                    transform: rotate(360deg);
                                }
                            }
                            @keyframes counter-rotate {
                                0% {
                                    transform: rotate(0deg);
                                }
                                100% {
                                    transform: rotate(-360deg);
                                }
                            }
                            .contact-animate-orbit {
                                animation: orbit-rotate 35s linear infinite;
                                will-change: transform;
                                transform: translate3d(0, 0, 0);
                                backface-visibility: hidden;
                            }
                            .contact-animate-counter {
                                animation: counter-rotate 35s linear infinite;
                                will-change: transform;
                                transform: translate3d(0, 0, 0);
                                backface-visibility: hidden;
                            }
                        `}</style>

                        {/* Dashed background rings */}
                        <div 
                            className="absolute rounded-full border border-slate-800/40 border-dashed pointer-events-none"
                            style={{
                                width: "calc(var(--orbit-radius) * 2)",
                                height: "calc(var(--orbit-radius) * 2)",
                            }}
                        />
                        <div 
                            className="absolute rounded-full border border-slate-800/20 border-dashed pointer-events-none"
                            style={{
                                width: "calc(var(--orbit-radius) * 2 - 50px)",
                                height: "calc(var(--orbit-radius) * 2 - 50px)",
                            }}
                        />
                        <div 
                            className="absolute rounded-full border border-slate-800/10 border-dashed pointer-events-none"
                            style={{
                                width: "calc(var(--orbit-radius) * 2 + 50px)",
                                height: "calc(var(--orbit-radius) * 2 + 50px)",
                            }}
                        />

                        {/* Rotating Orbit Container */}
                        <div className="absolute w-full h-full flex items-center justify-center contact-animate-orbit hover:[animation-play-state:paused] z-10 group/orbit">
                            {/* Radial dashed connecting lines */}
                            {contactMethods.map((method, index) => {
                                const angle = index * (360 / contactMethods.length);
                                const isActive = activeContact.id === method.id;
                                return (
                                    <div
                                        key={`line-${method.id}`}
                                        className="absolute left-1/2 top-1/2 h-[1px] border-t border-dashed origin-left pointer-events-none"
                                        style={{
                                            width: "var(--orbit-radius)",
                                            transform: `rotate(${angle}deg)`,
                                            borderColor: isActive && isHovered ? `${method.color}66` : "rgba(51, 65, 85, 0.25)",
                                            transition: "border-color 0.3s ease",
                                        }}
                                    />
                                );
                            })}

                            {/* Orbiting Contact Link Cards */}
                            {contactMethods.map((method, index) => {
                                const IconComponent = method.icon;
                                const angle = index * (360 / contactMethods.length);
                                const isActive = activeContact.id === method.id;
                                return (
                                    <div
                                        key={method.id}
                                        className="absolute flex items-center justify-center"
                                        style={{
                                            transform: `rotate(${angle}deg) translate(var(--orbit-radius))`,
                                        }}
                                    >
                                        {/* Middle offset wrapper to align upright initially */}
                                        <div
                                            style={{
                                                transform: `rotate(-${angle}deg)`,
                                            }}
                                        >
                                            {/* Inner animating/interactive card */}
                                            <a
                                                href={method.href}
                                                target={method.href.startsWith("http") ? "_blank" : undefined}
                                                rel={method.href.startsWith("http") ? "noopener noreferrer" : undefined}
                                                onMouseEnter={() => {
                                                    setActiveContact(method);
                                                    setIsHovered(true);
                                                }}
                                                onMouseLeave={() => {
                                                    setIsHovered(false);
                                                }}
                                                className="flex items-center justify-center w-11 h-11 sm:w-14 sm:h-14 rounded-full bg-slate-900 border border-slate-800/80 shadow-lg hover:scale-115 hover:shadow-2xl transition-all duration-300 cursor-pointer contact-animate-counter group-hover/orbit:[animation-play-state:paused] group/icon"
                                                style={{
                                                    borderColor: isActive && isHovered ? method.color : undefined,
                                                    boxShadow: isActive && isHovered ? `0 0 15px ${method.color}44` : undefined,
                                                }}
                                                aria-label={method.name}
                                            >
                                                <div
                                                    className="absolute inset-0 rounded-full opacity-0 group-hover/icon:opacity-10 transition-opacity duration-300 pointer-events-none"
                                                    style={{ backgroundColor: method.color }}
                                                />
                                                <IconComponent
                                                    className="w-5 h-5 sm:w-6 sm:h-6 relative z-10 transition-transform duration-300 group-hover/icon:scale-110"
                                                    style={{ color: method.color }}
                                                />
                                            </a>
                                        </div>
                                    </div>
                                );
                            })}
                        </div>

                        {/* Central details panel */}
                        <div className="absolute w-28 h-28 sm:w-36 sm:h-36 md:w-44 md:h-44 rounded-full bg-slate-950/90 border border-slate-800/80 flex flex-col items-center justify-center text-center p-3 backdrop-blur-md shadow-2xl z-20 overflow-hidden select-none">
                            {/* Inner ambient light glow matching selected brand color */}
                            <div
                                className="absolute inset-0 opacity-10 blur-2xl transition-all duration-500 rounded-full pointer-events-none"
                                style={{
                                    backgroundColor: isHovered ? activeContact.color : "transparent"
                                }}
                            />

                            <AnimatePresence mode="wait">
                                {isHovered ? (
                                    <motion.div
                                        key={activeContact.id}
                                        initial={{ opacity: 0, scale: 0.8 }}
                                        animate={{ opacity: 1, scale: 1 }}
                                        exit={{ opacity: 0, scale: 0.8 }}
                                        transition={{ duration: 0.2 }}
                                        className="flex flex-col items-center justify-center relative z-10 p-1"
                                    >
                                        <div
                                            className="p-2 rounded-xl border mb-1.5"
                                            style={{
                                                backgroundColor: activeContact.bgLight,
                                                borderColor: `${activeContact.color}33`,
                                            }}
                                        >
                                            {React.createElement(activeContact.icon, {
                                                size: 18,
                                                style: { color: activeContact.color },
                                            })}
                                        </div>
                                        <span className="text-[10px] font-bold uppercase tracking-wider text-slate-500 font-mono">
                                            {activeContact.name}
                                        </span>
                                        <p className="text-white text-[11px] sm:text-[12px] font-bold truncate max-w-[90px] sm:max-w-[120px] font-mono mt-0.5">
                                            {activeContact.value}
                                        </p>
                                    </motion.div>
                                ) : (
                                    <motion.div
                                        key="default"
                                        initial={{ opacity: 0, scale: 0.8 }}
                                        animate={{ opacity: 1, scale: 1 }}
                                        exit={{ opacity: 0, scale: 0.8 }}
                                        transition={{ duration: 0.2 }}
                                        className="flex flex-col items-center justify-center relative z-10 p-1"
                                    >
                                        {/* <div className="p-2.5 rounded-full bg-cyan-500/10 text-cyan-400 border border-cyan-500/20 mb-1.5">
                                            <Send size={18} />
                                        </div> */}
                                        <span className="text-xs font-bold uppercase tracking-widest text-slate-300">
                                            Get In
                                        </span>
                                        <span className="text-cyan-400 text-xs font-extrabold uppercase tracking-widest">
                                            Touch
                                        </span>
                                        {/* <span className="text-[8px] text-slate-500 font-mono mt-0.5 uppercase tracking-wider">
                                            Hover Orbit
                                        </span> */}
                                    </motion.div>
                                )}
                            </AnimatePresence>
                        </div>
                    </div>
                </div>

                {/* Contact Form */}
                <motion.div
                    initial={{ opacity: 0, y: 30 }}
                    whileInView={{ opacity: 1, y: 0 }}
                    viewport={{ once: true }}
                    className="p-8 md:p-10 max-w-4xl mx-auto rounded-3xl bg-slate-800/40 border border-slate-700/50 shadow-xl"
                >
                    <form className="space-y-6">
                        <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                            <div>
                                <label className="block text-sm font-medium text-slate-400 mb-2">Name</label>
                                <input
                                    type="text"
                                    className="w-full px-4 py-3 rounded-xl bg-slate-900 border border-slate-700 text-white focus:outline-none focus:border-cyan-500 transition-colors"
                                    placeholder="Your Name"
                                />
                            </div>
                            <div>
                                <label className="block text-sm font-medium text-slate-400 mb-2">Email</label>
                                <input
                                    type="email"
                                    className="w-full px-4 py-3 rounded-xl bg-slate-900 border border-slate-700 text-white focus:outline-none focus:border-cyan-500 transition-colors"
                                    placeholder="Your Email"
                                />
                            </div>
                        </div>
                        <div>
                            <label className="block text-sm font-medium text-slate-400 mb-2">Subject</label>
                            <input
                                type="text"
                                className="w-full px-4 py-3 rounded-xl bg-slate-900 border border-slate-700 text-white focus:outline-none focus:border-cyan-500 transition-colors"
                                placeholder="Project Inquiry"
                            />
                        </div>
                        <div>
                            <label className="block text-sm font-medium text-slate-400 mb-2">Message</label>
                            <textarea
                                rows="4"
                                className="w-full px-4 py-3 rounded-xl bg-slate-900 border border-slate-700 text-white focus:outline-none focus:border-cyan-500 transition-colors"
                                placeholder="How can I help you?"
                            />
                        </div>
                        <button
                            type="submit"
                            className="w-full py-4 rounded-xl bg-gradient-to-r from-cyan-500 to-blue-600 font-bold text-white hover:shadow-lg hover:shadow-cyan-500/20 transition-all active:scale-[0.98] flex items-center justify-center gap-2"
                        >
                            Send Message
                            <Send size={18} />
                        </button>
                    </form>
                </motion.div>
            </div>
        </section>
    );
};

export default Contact;
