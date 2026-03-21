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
                        Full Stack Developer
                    </motion.div>

                    <motion.h1
                        initial={{ opacity: 0, y: 30 }}
                        animate={{ opacity: 1, y: 0 }}
                        transition={{ duration: 0.5, delay: 0.1 }}
                        className="text-3xl md:text-5xl font-bold tracking-tight mb-6"
                    >
                        Hello, I'm{" "}
                        <span className="bg-gradient-to-r from-cyan-400 to-blue-500 bg-clip-text text-transparent italic">
                            Tuleshwar Kumar
                        </span>
                    </motion.h1>

                    <motion.p
                        initial={{ opacity: 0, y: 20 }}
                        animate={{ opacity: 1, y: 0 }}
                        transition={{ duration: 0.5, delay: 0.2 }}
                        className="max-w-2xl mx-auto text-lg md:text-xl text-slate-400 mb-10 leading-relaxed"
                    >
                        Coding is more than just writing syntax—it's the art of turning complex logic into seamless digital experiences. As an M.Sc. IT post-graduate and passionate <span className="text-cyan-400">Backend Developer</span>, I thrive on the thrill of architecting robust systems and solving real-world challenges. From my internship to my current full-time role, I've loved every moment of transforming abstract ideas into living, high-performance web applications.
                    </motion.p>



                    <motion.div
                        initial={{ opacity: 0 }}
                        animate={{ opacity: 1 }}
                        transition={{ duration: 0.5, delay: 0.6 }}
                        className="mt-16 flex items-center justify-center gap-8"
                    >
                        {[
                            { icon: <Github size={24} />, href: "https://github.com/tuleshwarsahu", label: "GitHub" },
                            { icon: <Linkedin size={24} />, href: "https://www.linkedin.com/in/tuleshwar-sahu-2588b8317/", label: "LinkedIn" },
                            { icon: <Instagram size={24} />, href: "https://www.instagram.com/tulesh_warsahu", label: "Instagram" },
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
