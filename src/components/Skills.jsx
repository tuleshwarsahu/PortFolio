import React from "react";
import { motion } from "framer-motion";
import { Code2, Database, Server, Smartphone, Layout, Cpu } from "lucide-react";

const Skills = () => {
    const skills = [
        { name: "React", icon: <Layout className="text-cyan-400" />, level: 90 },
        { name: "Node.js", icon: <Server className="text-green-500" />, level: 85 },
        { name: "MongoDB", icon: <Database className="text-emerald-500" />, level: 80 },
        { name: "Python", icon: <Code2 className="text-blue-500" />, level: 75 },
        { name: "JavaScript", icon: <Smartphone className="text-yellow-400" />, level: 90 },
        { name: "Tailwind CSS", icon: <Cpu className="text-sky-400" />, level: 85 },
    ];

    return (
        <section id="skills" className="py-24 bg-slate-900/50">
            <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
                <div className="text-center mb-16">
                    <motion.h2
                        initial={{ opacity: 0, y: 20 }}
                        whileInView={{ opacity: 1, y: 0 }}
                        viewport={{ once: true }}
                        className="text-3xl md:text-4xl font-bold mb-4"
                    >
                        My <span className="text-cyan-400">Skills</span>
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

                <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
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
            </div>
        </section>
    );
};

export default Skills;
