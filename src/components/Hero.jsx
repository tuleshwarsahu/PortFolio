import React from "react";
import { motion } from "framer-motion";
import { Download, ArrowRight, Github, Linkedin, Instagram } from "lucide-react";
import { FaPython, FaNodeJs, FaReact, FaAws, FaWhatsapp } from "react-icons/fa";
import { SiJavascript, SiPostman, SiVercel, SiSupabase, SiDjango, SiPostgresql, SiCplusplus, SiMongodb, SiNextdotjs, SiNginx, SiHostinger } from "react-icons/si";
import { GrOracle } from "react-icons/gr";

const techIcons = [
    { name: "Python", icon: <FaPython className="text-[#3776AB]" size={28} /> },
    { name: "JavaScript", icon: <SiJavascript className="text-[#F7DF1E]" size={28} /> },
    { name: "Node.js", icon: <FaNodeJs className="text-[#339933]" size={28} /> },
    { name: "React", icon: <FaReact className="text-[#61DAFB]" size={28} /> },
    { name: "AWS", icon: <FaAws className="text-[#FF9900]" size={28} /> },
    { name: "Postman", icon: <SiPostman className="text-[#FF6C37]" size={28} /> },
    { name: "Vercel", icon: <SiVercel className="text-white" size={28} /> },
    { name: "Supabase", icon: <SiSupabase className="text-[#3ECF8E]" size={28} /> },
    { name: "Django", icon: <SiDjango className="text-[#44B78B]" size={28} /> },
    { name: "PostgreSQL", icon: <SiPostgresql className="text-[#4169E1]" size={28} /> },
    { name: "Oracle", icon: <GrOracle className="text-[#F80000]" size={28} /> },
    { name: "WhatsApp Business", icon: <FaWhatsapp className="text-[#25D366]" size={28} /> },
    { name: "C++", icon: <SiCplusplus className="text-[#00599C]" size={28} /> },
    { name: "MongoDB", icon: <SiMongodb className="text-[#47A248]" size={28} /> },
    { name: "Next.js", icon: <SiNextdotjs className="text-white" size={28} /> },
    { name: "Nginx", icon: <SiNginx className="text-[#009639]" size={28} /> },
    { name: "Hostinger", icon: <SiHostinger className="text-[#673DE6]" size={28} /> },
];

const Hero = () => {
    return (
        <section
            id="home"
            className="relative min-h-[auto] md:min-h-screen flex flex-col justify-center pt-24 pb-8 md:pt-28 md:pb-12 overflow-hidden"
        >
            {/* Background Decor */}
            <div className="absolute inset-0 z-0 overflow-hidden pointer-events-none">
                <div className="absolute top-1/4 -left-20 w-72 h-72 bg-cyan-500/10 rounded-full blur-[120px]" />
                <div className="absolute bottom-1/4 -right-20 w-96 h-96 bg-blue-600/10 rounded-full blur-[120px]" />
            </div>

            <div className="w-full max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10">
                <div className="text-center w-full max-w-full overflow-hidden">
                    <motion.div
                        initial={{ opacity: 0, y: 20 }}
                        animate={{ opacity: 1, y: 0 }}
                        transition={{ duration: 0.5 }}
                        className="inline-flex items-center px-4 py-1.5 rounded-full bg-slate-800/50 border border-slate-700/50 text-slate-300 text-sm font-medium mb-4 md:mb-6"
                    >
                        <span className="flex h-2 w-2 rounded-full bg-cyan-400 mr-2 animate-pulse" />
                        Full Stack Developer
                    </motion.div>

                    <motion.h1
                        initial={{ opacity: 0, y: 30 }}
                        animate={{ opacity: 1, y: 0 }}
                        transition={{ duration: 0.5, delay: 0.1 }}
                        className="text-3xl md:text-5xl font-bold tracking-tight mb-4 md:mb-6"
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
                        className="max-w-2xl mx-auto text-sm sm:text-base md:text-lg text-slate-400 mb-6 md:mb-10 leading-relaxed px-4"
                    >
                        Coding is more than just writing syntax—it's the art of turning complex logic into seamless digital experiences. As an IT post-graduate and passionate <span className="text-cyan-400">Backend Developer</span>, I thrive on the thrill of architecting robust systems and solving real-world challenges. From my internship to my current full-time role, I've loved every moment of transforming abstract ideas into living, high-performance web applications.
                    </motion.p>



                    <motion.div
                        initial={{ opacity: 0 }}
                        animate={{ opacity: 1 }}
                        transition={{ duration: 0.5, delay: 0.6 }}
                        className="mt-8 md:mt-12 flex items-center justify-center gap-8"
                    >
                        {[
                            { icon: <Github size={24} />, href: "https://github.com/tuleshwarsahu", label: "GitHub", hoverClass: "hover:text-white" },
                            { icon: <Linkedin size={24} />, href: "https://www.linkedin.com/in/tuleshwar-sahu-2588b8317/", label: "LinkedIn", hoverClass: "hover:text-[#0077b5]" },
                            { icon: <Instagram size={24} />, href: "https://www.instagram.com/tules_warsahu", label: "Instagram", hoverClass: "hover:text-[#e4405f]" },
                        ].map((social, index) => (
                            <a
                                key={index}
                                href={social.href}
                                target="_blank"
                                rel="noopener noreferrer"
                                className={`text-slate-400 transition-colors duration-300 ${social.hoverClass}`}
                                aria-label={social.label}
                            >
                                {social.icon}
                            </a>
                        ))}
                    </motion.div>

                    {/* Auto-sliding Tech Icons Marquee */}
                    <motion.div
                        initial={{ opacity: 0, y: 20 }}
                        animate={{ opacity: 1, y: 0 }}
                        transition={{ duration: 0.5, delay: 0.8 }}
                        className="mt-8 md:mt-12 w-full max-w-5xl mx-auto overflow-hidden relative"
                    >
                        {/* Fading gradient overlays on left and right */}
                        <div className="absolute left-0 top-0 bottom-0 w-16 md:w-32 bg-gradient-to-r from-[#0f172a] via-[#0f172a]/80 to-transparent z-10 pointer-events-none" />
                        <div className="absolute right-0 top-0 bottom-0 w-16 md:w-32 bg-gradient-to-l from-[#0f172a] via-[#0f172a]/80 to-transparent z-10 pointer-events-none" />

                        {/* Title */}
                        <div className="text-[10px] md:text-xs font-mono tracking-[0.25em] text-slate-500 uppercase mb-4 md:mb-6">
                            WORKING TECHNOLOGIES:
                        </div>

                        {/* Marquee Track */}
                        <div className="flex flex-nowrap overflow-hidden group select-none relative w-full">
                            <div className="flex flex-nowrap gap-4 py-2 animate-marquee shrink-0 pr-4 group-hover:[animation-play-state:paused]">
                                {techIcons.map((tech, idx) => (
                                    <div
                                        key={idx}
                                        className="flex items-center justify-center w-12 h-12 md:w-14 md:h-14 rounded-full bg-slate-900/60 border border-slate-800/80 hover:border-cyan-500/50 hover:bg-slate-800/40 transition-all duration-300 shadow-md shrink-0 cursor-pointer"
                                        title={tech.name}
                                    >
                                        {tech.icon}
                                    </div>
                                ))}
                            </div>
                            <div className="flex flex-nowrap gap-4 py-2 animate-marquee shrink-0 pr-4 group-hover:[animation-play-state:paused]" aria-hidden="true">
                                {techIcons.map((tech, idx) => (
                                    <div
                                        key={`dup-${idx}`}
                                        className="flex items-center justify-center w-12 h-12 md:w-14 md:h-14 rounded-full bg-slate-900/60 border border-slate-800/80 hover:border-cyan-500/50 hover:bg-slate-800/40 transition-all duration-300 shadow-md shrink-0 cursor-pointer"
                                        title={tech.name}
                                    >
                                        {tech.icon}
                                    </div>
                                ))}
                            </div>
                        </div>
                    </motion.div>
                </div>
            </div>
        </section>
    );
};

export default Hero;
