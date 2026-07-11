import React from "react";
import { motion } from "framer-motion";
import { ArrowUpRight } from "lucide-react";

const Projects = () => {
    const projects = [
        {
            title: "Sagar Group Website",
            description: "Developed a website for the Sagar Group. Built with React and Node with AWS. Deployed.",
            tags: ["React", "Node", "AWS"],
            link: "https://sagargroup.co",
        },
        {
            title: "HR System of SKA Ispat",
            description: "Developed an HR management system for SKA Ispat. Built with React and Node with Supabase. Deployed.",
            tags: ["React", "Node", "Supabase"],
            link: "https://hr.sarthaktmt.com",
        },
        {
            title: "Suhane Safar",
            description: "Developed a travel website for the Suhane Safar. Built with React , Next and Mongo Atlas . Deployed ",
            tags: ["React", "Next", "Mongo"],
            link: "https://suhanesafar.com",
        },
        {
            title: "RamKrishna Institute",
            description: "Developed a web application for the college's website. Built with React and Django. Deployed.",
            tags: ["React", "Django"],
            link: "https://ramkrishnainstitute.com",
        },
    ];

    return (
        <section id="projects" className="py-12 md:py-24 bg-slate-900/50">
            <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
                <div className="text-center mb-10 md:mb-16">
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
                            className="p-8 rounded-2xl bg-slate-800/40 border border-slate-700/50 hover:border-cyan-500/50 transition-all group flex flex-col justify-between"
                        >
                            <div>
                                <h3 className="text-2xl font-bold mb-3 text-white hover:text-cyan-400 transition-colors">
                                    <a 
                                        href={project.link} 
                                        target="_blank" 
                                        rel="noopener noreferrer"
                                        className="hover:underline flex items-center gap-1.5 group/link"
                                    >
                                        {project.title}
                                        <ArrowUpRight size={18} className="text-slate-500 group-hover/link:text-cyan-400 group-hover/link:translate-x-0.5 group-hover/link:-translate-y-0.5 transition-transform duration-200" />
                                    </a>
                                </h3>
                                <p className="text-slate-400 mb-6 leading-relaxed">
                                    {project.description}
                                </p>
                             </div>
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
