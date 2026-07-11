import React, { useEffect, useRef } from "react";
import { motion } from "framer-motion";
import { FaPython, FaJsSquare, FaReact, FaNodeJs, FaAws, FaHtml5, FaCss3Alt } from "react-icons/fa";
import { SiPostgresql, SiPostman, SiCplusplus } from "react-icons/si";

const Skills = () => {
    const skills = [
        { name: "Python (Django)", icon: <FaPython size={24} className="text-blue-500" />, level: 90 },
        // { name: "HTML", icon: <FaHtml5 size={24} className="text-orange-500" />, level: 90 },
        { name: "JavaScript", icon: <FaJsSquare size={24} className="text-yellow-400" />, level: 85 },
        { name: "React", icon: <FaReact size={24} className="text-cyan-400" />, level: 85 },
        { name: "Node.js", icon: <FaNodeJs size={24} className="text-green-500" />, level: 80 },
        { name: "Postgres", icon: <SiPostgresql size={24} className="text-blue-400" />, level: 80 },
        { name: "AWS", icon: <FaAws size={24} className="text-orange-400" />, level: 75 },
        { name: "Postman", icon: <SiPostman size={24} className="text-orange-500" />, level: 80 },
        { name: "C++", icon: <SiCplusplus size={24} className="text-indigo-400" />, level: 75 },
        // { name: "CSS", icon: <FaCss3Alt size={24} className="text-blue-500" />, level: 85 },
    ];

    const scrollRef = useRef(null);

    // Group skills into chunks of 4 (2 columns * 2 rows) for the mobile slider
    const skillChunks = [];
    for (let i = 0; i < skills.length; i += 4) {
        skillChunks.push(skills.slice(i, i + 4));
    }

    useEffect(() => {
        const timer = setInterval(() => {
            if (scrollRef.current && scrollRef.current.clientWidth > 0) {
                const { scrollLeft, scrollWidth, clientWidth } = scrollRef.current;
                
                // If we've reached the end
                if (Math.ceil(scrollLeft + clientWidth) >= scrollWidth - 10) {
                    scrollRef.current.scrollTo({ left: 0, behavior: "smooth" });
                } else {
                    const firstCard = scrollRef.current.children[0];
                    if (firstCard) {
                        const scrollAmount = firstCard.clientWidth + 16; // 16px is gap-4
                        scrollRef.current.scrollBy({ left: scrollAmount, behavior: "smooth" });
                    }
                }
            }
        }, 3000);

        return () => clearInterval(timer);
    }, []);

    return (
        <section id="skills" className="py-12 md:py-24 bg-slate-900/50">
            <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
                <div className="text-center mb-10 md:mb-16">
                    <motion.h2
                        initial={{ opacity: 0, y: 20 }}
                        whileInView={{ opacity: 1, y: 0 }}
                        viewport={{ once: true }}
                        className="text-3xl md:text-4xl font-bold mb-4"
                    >
                    Technical <span className="text-cyan-400">Skills</span>
                    </motion.h2>
                    <motion.p
                        initial={{ opacity: 0, y: 20 }}
                        whileInView={{ opacity: 1, y: 0 }}
                        viewport={{ once: true }}
                        transition={{ delay: 0.1 }}
                        className="text-slate-400 max-w-2xl mx-auto"
                    >
                        I'm constantly learning and expanding my technical toolkit to build better digital experiences.
                    </motion.p>
                </div>

                {/* Desktop View: Original Full Card Grid */}
                <div className="hidden md:grid md:grid-cols-2 lg:grid-cols-3 gap-8">
                    {skills.map((skill, index) => (
                        <motion.div
                            key={index}
                            initial={{ opacity: 0, scale: 0.9 }}
                            whileInView={{ opacity: 1, scale: 1 }}
                            viewport={{ once: true }}
                            transition={{ delay: index * 0.1 }}
                            whileHover={{ y: -5 }}
                            className="p-6 rounded-2xl bg-slate-800/50 border border-slate-700/50 hover:border-cyan-500/50 transition-all group"
                        >
                            <div className="flex items-center gap-4 mb-4">
                                <div className="p-3 rounded-lg bg-slate-900 group-hover:bg-slate-800 transition-colors">
                                    {skill.icon}
                                </div>
                                <h3 className="text-xl font-semibold">{skill.name}</h3>
                            </div>
                            <div className="w-full bg-slate-700 rounded-full h-2">
                                <motion.div
                                    initial={{ width: 0 }}
                                    whileInView={{ width: `${skill.level}%` }}
                                    viewport={{ once: true }}
                                    transition={{ duration: 1, delay: 0.5 }}
                                    className="bg-gradient-to-r from-cyan-400 to-blue-500 h-2 rounded-full"
                                />
                            </div>
                        </motion.div>
                    ))}
                </div>

                {/* Mobile View: Auto-sliding Grid of purely icons (2x2 layout) */}
                <div 
                    ref={scrollRef}
                    className="md:hidden flex overflow-x-auto gap-4 pb-4 snap-x snap-mandatory [&::-webkit-scrollbar]:hidden [-ms-overflow-style:none] [scrollbar-width:none] -mx-4 px-4 sm:-mx-6 sm:px-6"
                >
                    {skillChunks.map((chunk, chunkIndex) => (
                        <div 
                            key={chunkIndex} 
                            className="min-w-full flex-shrink-0 grid grid-cols-2 grid-rows-2 gap-4 snap-center"
                        >
                            {chunk.map((skill, index) => (
                                <div 
                                    key={index}
                                    className="flex items-center justify-center p-6 aspect-square rounded-2xl bg-slate-900 border border-slate-700/50 shadow-lg"
                                >
                                    {React.cloneElement(skill.icon, { size: 64 })}
                                </div>
                            ))}
                        </div>
                    ))}
                </div>
            </div>
        </section>
    );
};

export default Skills;
