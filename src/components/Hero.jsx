import React from "react";
import { motion } from "framer-motion";
import { Download, ArrowRight, Github, Linkedin, Instagram } from "lucide-react";

const Hero = () => {
    return (
        <section
            id="home"
            className="relative min-h-screen flex items-center justify-center pt-16 overflow-hidden"
        >
            {/* Background Decor */}
            <div className="absolute inset-0 z-0">
                <div className="absolute top-1/4 -left-20 w-72 h-72 bg-cyan-500/10 rounded-full blur-[120px]" />
                <div className="absolute bottom-1/4 -right-20 w-96 h-96 bg-blue-600/10 rounded-full blur-[120px]" />
            </div>

            <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10">
                <div className="text-center">
                    <motion.div
                        initial={{ opacity: 0, y: 20 }}
                        animate={{ opacity: 1, y: 0 }}
                        transition={{ duration: 0.5 }}
                        className="inline-flex items-center px-4 py-1.5 rounded-full bg-slate-800/50 border border-slate-700/50 text-slate-300 text-sm font-medium mb-6"
                    >
                        <span className="flex h-2 w-2 rounded-full bg-cyan-400 mr-2 animate-pulse" />
                        Software Developer Intern
                    </motion.div>

                    <motion.h1
                        initial={{ opacity: 0, y: 30 }}
                        animate={{ opacity: 1, y: 0 }}
                        transition={{ duration: 0.5, delay: 0.1 }}
                        className="text-5xl md:text-7xl font-bold tracking-tight mb-6"
                    >
                        Hello, I'm{" "}
                        <span className="bg-gradient-to-r from-cyan-400 to-blue-500 bg-clip-text text-transparent italic">
                            Shekhar
                        </span>
                    </motion.h1>

                    <motion.p
                        initial={{ opacity: 0, y: 20 }}
                        animate={{ opacity: 1, y: 0 }}
                        transition={{ duration: 0.5, delay: 0.2 }}
                        className="max-w-2xl mx-auto text-lg md:text-xl text-slate-400 mb-10 leading-relaxed"
                    >
                        Aspiring <span className="text-cyan-400">Full Stack Developer</span> currently pursuing M.Sc in IT from Pt Ravi Shankar Shukla University Raipur. Passionate about building robust and scalable web applications with React, Node.js, and Python.
                    </motion.p>

                    <motion.div
                        initial={{ opacity: 0, scale: 0.9 }}
                        animate={{ opacity: 1, scale: 1 }}
                        transition={{ duration: 0.5, delay: 0.3 }}
                        className="flex flex-col sm:flex-row items-center justify-center gap-4"
                    >
                        <a
                            href="#contact"
                            className="px-8 py-3 rounded-full bg-gradient-to-r from-cyan-500 to-blue-600 font-semibold text-white hover:shadow-lg hover:shadow-cyan-500/20 transition-all active:scale-95 group"
                        >
                            Get In Touch
                            <ArrowRight className="inline-block ml-2 group-hover:translate-x-1 transition-transform" size={18} />
                        </a>
                        <a
                            href="#"
                            className="px-8 py-3 rounded-full border border-slate-700 bg-slate-800/30 font-semibold text-white hover:bg-slate-800/50 transition-all active:scale-95 flex items-center gap-2"
                        >
                            Download CV
                            <Download size={18} />
                        </a>
                    </motion.div>

                    <motion.div
                        initial={{ opacity: 0 }}
                        animate={{ opacity: 1 }}
                        transition={{ duration: 0.5, delay: 0.6 }}
                        className="mt-16 flex items-center justify-center gap-8"
                    >
                        {[
                            { icon: <Github size={24} />, href: "https://github.com", label: "GitHub" },
                            { icon: <Linkedin size={24} />, href: "https://linkedin.com/in/linkedin.shekharsahu", label: "LinkedIn" },
                            { icon: <Instagram size={24} />, href: "https://instagram.com/instagram.shekharsahu", label: "Instagram" },
                        ].map((social, index) => (
                            <a
                                key={index}
                                href={social.href}
                                target="_blank"
                                rel="noopener noreferrer"
                                className="text-slate-400 hover:text-cyan-400 transition-colors"
                                aria-label={social.label}
                            >
                                {social.icon}
                            </a>
                        ))}
                    </motion.div>
                </div>
            </div>
        </section>
    );
};

export default Hero;
