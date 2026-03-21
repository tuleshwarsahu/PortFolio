import React from "react";
import { motion } from "framer-motion";
import { GraduationCap, Calendar, MapPin } from "lucide-react";

const Education = () => {
    const education = [
        {
            degree: "MSc in Information & Technology",
            institution: "Pt. Ravishankar Shukla University, Raipur",
            duration: "2023 - 2025",
            location: "CGPA 8.4",
            description: "Advanced study in information technology, focusing on software development",
        },
        {
            degree: "Bachelors of Computer Application",
            institution: "RCST College, Durg University, Durg",
            duration: "2020 - 2023",
            location: "CGPA 8.6",
            description: "Foundation in computer science, software engineering, and  development.",
        },
        {
            degree: "Higher Secondary School",
            institution: "Local Govt. School (CGBSE)",
            duration: "2020",
            location: "Percentage 64%",
            description: "Higher secondary education.",
        },
        {
            degree: "High School",
            institution: "Local Govt. School (CGBSE)",
            duration: "2018",
            location: "Percentage 84%",
            description: "High school education.",
        },
    ];

    return (
        <section id="education" className="py-24 bg-slate-900">
            <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
                <div className="text-center mb-16">
                    <motion.h2
                        initial={{ opacity: 0, y: 20 }}
                        whileInView={{ opacity: 1, y: 0 }}
                        viewport={{ once: true }}
                        className="text-3xl md:text-4xl font-bold mb-4"
                    >
                        Education <span className="text-cyan-400">Journey</span>
                    </motion.h2>
                    <motion.p
                        initial={{ opacity: 0, y: 20 }}
                        whileInView={{ opacity: 1, y: 0 }}
                        viewport={{ once: true }}
                        transition={{ delay: 0.1 }}
                        className="text-slate-400 max-w-2xl mx-auto"
                    >
                        My academic foundation that shaped my technical perspective and career goals.
                    </motion.p>
                </div>

                <div className="relative border-l-2 border-slate-700 ml-4 md:ml-0 md:pl-0">
                    {education.map((item, index) => (
                        <motion.div
                            key={index}
                            initial={{ opacity: 0, x: -50 }}
                            whileInView={{ opacity: 1, x: 0 }}
                            viewport={{ once: true }}
                            transition={{ delay: index * 0.2 }}
                            className="mb-12 relative pl-8 md:pl-12"
                        >
                            <div className="absolute top-0 -left-4 md:-left-5 p-2 rounded-full bg-cyan-500 text-white shadow-lg shadow-cyan-500/20">
                                <GraduationCap size={20} />
                            </div>
                            <div className="p-6 rounded-2xl bg-slate-800/40 border border-slate-700/50 hover:bg-slate-800/60 transition-all">
                                <h3 className="text-xl md:text-2xl font-bold mb-2 text-white italic">
                                    {item.degree}
                                </h3>
                                <div className="flex flex-wrap gap-4 text-sm text-slate-400 mb-4 font-medium uppercase tracking-wider">
                                    <span className="flex items-center gap-1.5">
                                        <Calendar size={14} className="text-cyan-400" />
                                        {item.duration}
                                    </span>
                                    <span className="flex items-center gap-1.5">
                                        <MapPin size={14} className="text-cyan-400" />
                                        {item.location}
                                    </span>
                                </div>
                                <p className="text-lg font-semibold text-slate-300 mb-1">{item.institution}</p>
                                <p className="text-slate-400 leading-relaxed font-light">{item.description}</p>
                            </div>
                        </motion.div>
                    ))}
                </div>
            </div>
        </section>
    );
};

export default Education;
