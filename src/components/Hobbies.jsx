import React, { useEffect, useRef } from "react";
import { motion } from "framer-motion";
import { Trophy, Laugh, ChefHat } from "lucide-react";

const Hobbies = () => {
    const hobbies = [
        {
            name: "Cricket",
            icon: <Trophy size={40} className="text-yellow-400" />,
            description: "Love playing and watching cricket. A true sports enthusiast!",
            bg: "bg-yellow-500/10",
            border: "hover:border-yellow-500/50",
        },
        {
            name: "Comedy",
            icon: <Laugh size={40} className="text-pink-400" />,
            description: "Enjoying stand-up comedy and bringing a smile to others' faces.",
            bg: "bg-pink-500/10",
            border: "hover:border-pink-500/50",
        },
        {
            name: "Food",
            icon: <ChefHat size={40} className="text-orange-400" />,
            description: "Exploring different cuisines and trying out new recipes.",
            bg: "bg-orange-500/10",
            border: "hover:border-orange-500/50",
        },
    ];

    const scrollRef = useRef(null);

    useEffect(() => {
        const timer = setInterval(() => {
            if (scrollRef.current && scrollRef.current.clientWidth > 0) {
                const { scrollLeft, scrollWidth, clientWidth } = scrollRef.current;
                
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
        <section id="hobbies" className="py-12 md:py-24 bg-slate-900/50">
            <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
                <div className="text-center mb-10 md:mb-16">
                    <motion.h2
                        initial={{ opacity: 0, y: 20 }}
                        whileInView={{ opacity: 1, y: 0 }}
                        viewport={{ once: true }}
                        className="text-3xl md:text-4xl font-bold mb-4"
                    >
                        Beyond <span className="text-cyan-400">Coding</span>
                    </motion.h2>
                    <motion.p
                        initial={{ opacity: 0, y: 20 }}
                        whileInView={{ opacity: 1, y: 0 }}
                        viewport={{ once: true }}
                        transition={{ delay: 0.1 }}
                        className="text-slate-400 max-w-2xl mx-auto"
                    >
                        When I'm not behind the screen, you can find me enjoying these activities.
                    </motion.p>
                </div>

                {/* Desktop View */}
                <div className="hidden md:grid md:grid-cols-3 gap-8">
                    {hobbies.map((hobby, index) => (
                        <motion.div
                            key={index}
                            initial={{ opacity: 0, y: 30 }}
                            whileInView={{ opacity: 1, y: 0 }}
                            viewport={{ once: true }}
                            transition={{ delay: index * 0.1 }}
                            whileHover={{ scale: 1.05 }}
                            className={`p-8 rounded-3xl border border-slate-700/50 transition-all ${hobby.bg} ${hobby.border}`}
                        >
                            <div className="mb-6 flex justify-center">{hobby.icon}</div>
                            <h3 className="text-2xl font-bold mb-3 text-center text-white">{hobby.name}</h3>
                            <p className="text-slate-400 text-center leading-relaxed font-light">{hobby.description}</p>
                        </motion.div>
                    ))}
                </div>

                {/* Mobile View */}
                <div 
                    ref={scrollRef}
                    className="md:hidden flex overflow-x-auto gap-4 pb-4 snap-x snap-mandatory [&::-webkit-scrollbar]:hidden [-ms-overflow-style:none] [scrollbar-width:none] -mx-4 px-4 sm:-mx-6 sm:px-6"
                >
                    {hobbies.map((hobby, index) => (
                        <div key={index} className="w-[85vw] sm:w-[400px] flex-shrink-0 snap-center">
                            <motion.div
                                initial={{ opacity: 0, y: 30 }}
                                whileInView={{ opacity: 1, y: 0 }}
                                viewport={{ once: true }}
                                transition={{ delay: index * 0.1 }}
                                className={`h-full p-6 sm:p-8 rounded-3xl border border-slate-700/50 transition-all ${hobby.bg} ${hobby.border}`}
                            >
                                <div className="mb-4 sm:mb-6 flex justify-center">{hobby.icon}</div>
                                <h3 className="text-xl sm:text-2xl font-bold mb-2 sm:mb-3 text-center text-white">{hobby.name}</h3>
                                <p className="text-sm sm:text-base text-slate-400 text-center leading-relaxed font-light">{hobby.description}</p>
                            </motion.div>
                        </div>
                    ))}
                </div>
            </div>
        </section>
    );
};

export default Hobbies;
