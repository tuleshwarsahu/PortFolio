import React from "react";
import { motion } from "framer-motion";
import { Trophy, Award, Medal, CheckCircle2 } from "lucide-react";

const Achievements = () => {
    const achievements = [
        {
            title: "Hackathon Winner",
            description: "Secured 1st Position in the Hackathon organized by ITM University, Raipur.",
            icon: <Trophy className="text-yellow-400" size={28} />
        },
        {
            title: "University Merit List",
            description: "Ranked among the Top 10 in the Durg University Merit List (2023) for BCA.",
            icon: <Award className="text-cyan-400" size={28} />
        },
        {
            title: "Coding Competition",
            description: "Participated in AVISHKAR-2023 - Inter-College Level Coding Competition.",
            icon: <Medal className="text-purple-400" size={28} />
        },
        {
            title: "CISCO Certification",
            description: "Earned Networking Essentials Certificate from CISCO.",
            icon: <CheckCircle2 className="text-green-400" size={28} />
        }
    ];

    return (
        <section id="achievements" className="py-12 md:py-24 bg-slate-900 border-t border-slate-800/50">
            <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
                <div className="text-center mb-10 md:mb-16">
                    <motion.h2
                        initial={{ opacity: 0, y: 20 }}
                        whileInView={{ opacity: 1, y: 0 }}
                        viewport={{ once: true }}
                        className="text-3xl md:text-4xl font-bold mb-4"
                    >
                        My <span className="text-cyan-400">Achievements</span>
                    </motion.h2>
                    <motion.p
                        initial={{ opacity: 0, y: 20 }}
                        whileInView={{ opacity: 1, y: 0 }}
                        viewport={{ once: true }}
                        transition={{ delay: 0.1 }}
                        className="text-slate-400 max-w-2xl mx-auto"
                    >
                        Milestones and recognition I've received throughout my journey.
                    </motion.p>
                </div>

                <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                    {achievements.map((item, index) => (
                        <motion.div
                            key={index}
                            initial={{ opacity: 0, scale: 0.95 }}
                            whileInView={{ opacity: 1, scale: 1 }}
                            viewport={{ once: true }}
                            transition={{ delay: index * 0.1 }}
                            className="flex items-start gap-4 p-6 rounded-2xl bg-slate-800/40 border border-slate-700/50 hover:bg-slate-800/60 transition-all"
                        >
                            <div className="p-3 rounded-xl bg-slate-900 shadow-inner">
                                {item.icon}
                            </div>
                            <div>
                                <h3 className="text-xl font-bold mb-2 text-white">{item.title}</h3>
                                <p className="text-slate-400 leading-relaxed font-light">{item.description}</p>
                            </div>
                        </motion.div>
                    ))}
                </div>
            </div>
        </section>
    );
};

export default Achievements;
