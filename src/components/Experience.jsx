import React from 'react';
import { motion } from 'framer-motion';
import { experiences } from '../data/portfolio';
import { Calendar, MapPin, ExternalLink } from 'lucide-react';

const Experience = () => {
    return (
        <section id="experience" className="py-32 relative">
            <div className="container mx-auto px-6">
                <motion.div
                    initial={{ opacity: 0, y: 20 }}
                    whileInView={{ opacity: 1, y: 0 }}
                    viewport={{ once: true }}
                    className="mb-12 md:mb-20 text-center"
                >
                    <h2 className="text-3xl md:text-5xl font-bold mb-4 tracking-tight">Career <span className="text-accent-primary">Timeline</span></h2>
                    <div className="h-1.5 w-24 bg-accent-primary mx-auto rounded-full shadow-[0_0_15px_rgba(59,130,246,0.5)]"></div>
                </motion.div>

                <div className="max-w-4xl mx-auto">
                    {experiences.map((exp, index) => (
                        <motion.div
                            key={index}
                            initial={{ opacity: 0, x: -20 }}
                            whileInView={{ opacity: 1, x: 0 }}
                            viewport={{ once: true }}
                            transition={{ delay: index * 0.1 }}
                            className="relative pl-8 md:pl-12 pb-12 md:pb-16 border-l-2 border-white/5 last:pb-0"
                        >
                            {/* Dot */}
                            <div className="absolute left-[-11px] top-2 w-[20px] h-[20px] bg-bg-primary border-4 border-accent-primary rounded-full z-10 shadow-[0_0_15px_rgba(59,130,246,0.3)] md:scale-100 scale-90"></div>

                            <div className="group relative glass p-6 md:p-8 rounded-2xl hover:bg-white/[0.04] transition-all duration-500 border border-white/5 hover:border-accent-primary/50">
                                <div className="flex flex-col md:flex-row md:justify-between md:items-start gap-4 md:gap-6 mb-4 md:mb-6">
                                    <div>
                                        <h3 className="text-xl md:text-2xl font-bold text-white group-hover:text-accent-primary transition-colors">{exp.role}</h3>
                                        <div className="flex items-center gap-2 mt-1 md:mt-2">
                                            <p className="text-white font-semibold text-base md:text-lg">{exp.company}</p>
                                            <span className="w-1.5 h-1.5 rounded-full bg-accent-primary"></span>
                                            <p className="text-secondary font-medium text-sm md:text-lg tracking-wide italic">{exp.location}</p>
                                        </div>
                                    </div>
                                    <div className="flex items-center gap-2.5 md:gap-3 px-3.5 md:px-4 py-1.5 md:py-2 bg-white/5 rounded-full text-xs md:text-sm font-bold text-accent-primary border border-white/5 shrink-0 w-fit">
                                        <Calendar size={14} className="md:size-[16px]" />
                                        {exp.period}
                                    </div>
                                </div>

                                <p className="text-secondary text-base md:text-lg mb-6 md:mb-8 leading-relaxed font-light">
                                    {exp.description}
                                </p>

                                <div className="flex flex-wrap gap-2 md:gap-3">
                                    {exp.skills.map(skill => (
                                        <span key={skill} className="px-3 md:px-4 py-1.5 bg-accent-primary/10 border border-accent-primary/20 rounded-full text-[10px] md:text-xs font-bold uppercase tracking-wider text-accent-primary group-hover:bg-accent-primary group-hover:text-white transition-all duration-300">
                                            {skill}
                                        </span>
                                    ))}
                                </div>
                            </div>
                        </motion.div>
                    ))}
                </div>
            </div>
        </section>
    );
};

export default Experience;
