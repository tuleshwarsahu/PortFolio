import React from "react";
import { motion } from "framer-motion";
import { Briefcase, Calendar, Building2 } from "lucide-react";

const Experience = () => {
    const experiences = [
        {
            role: "Full Stack developer",
            company: "Botivate Services Raipur",
            duration: "Currently Working",
            type: "Full-time",
            description: "Working as a Full Stack developer.",
        },
        {
            role: "Full Stack Developer Intern",
            company: "Adyant SaftTech Raipur",
            duration: "February 2025 - May 2025",
            type: "Internship",
            description: "Completed successful full stack development internship.",
        }
    ];

    return (
        <section id="experience" className="py-12 md:py-24 bg-slate-900/50">
            <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
                <div className="text-center mb-10 md:mb-16">
                    <motion.h2
                        initial={{ opacity: 0, y: 20 }}
                        whileInView={{ opacity: 1, y: 0 }}
                        viewport={{ once: true }}
                        className="text-3xl md:text-4xl font-bold mb-4"
                    >
                        Professional <span className="text-cyan-400">Experience</span>
                    </motion.h2>
                    <motion.p
                        initial={{ opacity: 0, y: 20 }}
                        whileInView={{ opacity: 1, y: 0 }}
                        viewport={{ once: true }}
                        transition={{ delay: 0.1 }}
                        className="text-slate-400 max-w-2xl mx-auto"
                    >
                        My journey and roles in the tech industry.
                    </motion.p>
                </div>

                <div className="relative border-l-2 border-slate-700 ml-8 md:ml-0 md:pl-0 max-w-4xl mx-auto">
                    {experiences.map((exp, index) => (
                        <motion.div
                            key={index}
                            initial={{ opacity: 0, x: -50 }}
                            whileInView={{ opacity: 1, x: 0 }}
                            viewport={{ once: true }}
                            transition={{ delay: index * 0.2 }}
                            className="mb-12 relative pl-8 md:pl-12"
                        >
                            <div className="absolute top-0 -left-[18px] md:-left-5 p-2 rounded-full bg-cyan-500 text-white shadow-lg shadow-cyan-500/20">
                                <Briefcase size={20} />
                            </div>
                            <div className="p-6 rounded-2xl bg-slate-800/40 border border-slate-700/50 hover:bg-slate-800/60 transition-all">
                                <div className="flex flex-col md:flex-row md:items-center justify-between mb-4">
                                    <h3 className="text-xl md:text-2xl font-bold text-white italic">
                                        {exp.role}
                                    </h3>
                                    <span className="inline-block mt-2 md:mt-0 px-3 py-1 text-sm rounded-full bg-cyan-500/10 text-cyan-400 border border-cyan-500/20 self-start md:self-auto">
                                        {exp.type}
                                    </span>
                                </div>
                                
                                <div className="flex flex-wrap gap-4 text-sm text-slate-400 mb-4 font-medium uppercase tracking-wider">
                                    <span className="flex items-center gap-1.5 text-cyan-400">
                                        <Building2 size={14} />
                                        {exp.company}
                                    </span>
                                    <span className="flex items-center gap-1.5 text-slate-500">
                                        <Calendar size={14} />
                                        {exp.duration}
                                    </span>
                                </div>
                                <p className="text-slate-400 leading-relaxed font-light">{exp.description}</p>
                            </div>
                        </motion.div>
                    ))}
                </div>
            </div>
        </section>
    );
};

export default Experience;
