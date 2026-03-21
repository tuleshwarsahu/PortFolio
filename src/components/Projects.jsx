import React from "react";
import { motion } from "framer-motion";
import { FolderGit2, ExternalLink } from "lucide-react";

const Projects = () => {
    const projects = [
        {
            title: "Sagar Group Website",
            description: "Developed a website for the Sagar Group. Built with React and Node with AWS. Deployed.",
            tags: ["React", "Node", "AWS"],
        },
        {
            title: "Store & Purchase Sagar Group",
            description: "Developed a store and purchase management system for the Sagar Group. Built with React and Node with AWS. Deployed.",
            tags: ["React", "Node", "AWS", "Oracle"],
        },
        {
            title: "Suhane Safar Travel Website",
            description: "Developed a travel website for the Suhane Safar. Built with React , Next and Mongo Atlas . Currently Working on it. ",
            tags: ["React", "Next", "Mongo"],
        },
        {
            title: "RamKrishna Web Application",
            description: "Developed a web application for the college's website. Built with React and Django. Deployed.",
            tags: ["React", "Django"],
        },
    ];

    return (
        <section id="projects" className="py-24 bg-slate-900/50">
            <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
                <div className="text-center mb-16">
                    <motion.h2
                        initial={{ opacity: 0, y: 20 }}
                        whileInView={{ opacity: 1, y: 0 }}
                        viewport={{ once: true }}
                        className="text-3xl md:text-4xl font-bold mb-4"
                    >
                        My <span className="text-cyan-400">Projects</span>
                    </motion.h2>
                    <motion.p
                        initial={{ opacity: 0, y: 20 }}
                        whileInView={{ opacity: 1, y: 0 }}
                        viewport={{ once: true }}
                        transition={{ delay: 0.1 }}
                        className="text-slate-400 max-w-2xl mx-auto"
                    >
                        A selection of my recent work and ongoing projects.
                    </motion.p>
                </div>

                <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
                    {projects.map((project, index) => (
                        <motion.div
                            key={index}
                            initial={{ opacity: 0, y: 30 }}
                            whileInView={{ opacity: 1, y: 0 }}
                            viewport={{ once: true }}
                            transition={{ delay: index * 0.1 }}
                            className="p-8 rounded-2xl bg-slate-800/40 border border-slate-700/50 hover:border-cyan-500/50 transition-all group"
                        >
                            <div className="flex justify-between items-start mb-6">
                                <div className="p-3 rounded-lg bg-cyan-500/10 text-cyan-400">
                                    <FolderGit2 size={32} />
                                </div>
                                <div className="p-2 rounded-full hover:bg-slate-700/50 text-slate-400 hover:text-cyan-400 cursor-pointer transition-colors">
                                    <ExternalLink size={20} />
                                </div>
                            </div>
                            <h3 className="text-2xl font-bold mb-3 text-white group-hover:text-cyan-400 transition-colors">
                                {project.title}
                            </h3>
                            <p className="text-slate-400 mb-6 leading-relaxed">
                                {project.description}
                            </p>
                            <div className="flex flex-wrap gap-2 mt-auto">
                                {project.tags.map((tag, i) => (
                                    <span key={i} className="px-3 py-1 text-sm rounded-full bg-slate-900 border border-slate-700 text-cyan-300">
                                        {tag}
                                    </span>
                                ))}
                            </div>
                        </motion.div>
                    ))}
                </div>
            </div>
        </section>
    );
};

export default Projects;
