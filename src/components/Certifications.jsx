import React from 'react';
import { motion } from 'framer-motion';
import { certifications } from '../data/portfolio';
import { Award, ExternalLink, Calendar, ShieldCheck } from 'lucide-react';

const Certifications = () => {
    return (
        <section id="certifications" className="py-32 relative overflow-hidden">
            {/* Background decoration */}
            <div className="absolute top-1/2 left-0 -translate-y-1/2 w-[500px] h-[500px] bg-accent-primary/5 rounded-full blur-[120px] -z-10"></div>

            <div className="container mx-auto px-6">
                <motion.div
                    initial={{ opacity: 0, y: 20 }}
                    whileInView={{ opacity: 1, y: 0 }}
                    viewport={{ once: true }}
                    className="mb-20 text-center"
                >
                    <h2 className="text-4xl md:text-5xl font-bold mb-4 tracking-tight">Professional <span className="text-accent-primary">Certifications</span></h2>
                    <div className="h-1.5 w-24 bg-accent-primary mx-auto rounded-full shadow-[0_0_15px_rgba(59,130,246,0.5)]"></div>
                </motion.div>

                <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8 max-w-7xl mx-auto">
                    {certifications.map((cert, index) => (
                        <motion.div
                            key={index}
                            initial={{ opacity: 0, scale: 0.95 }}
                            whileInView={{ opacity: 1, scale: 1 }}
                            viewport={{ once: true }}
                            transition={{ delay: index * 0.1 }}
                            className="group glass p-8 rounded-3xl hover:bg-white/[0.04] transition-all duration-500 border border-white/5 hover:border-accent-primary/30 flex flex-col h-full"
                        >
                            <div className="flex items-start justify-between mb-6">
                                <div className="p-3 bg-accent-primary/10 rounded-2xl text-accent-primary group-hover:bg-accent-primary group-hover:text-white transition-colors duration-500">
                                    <Award size={24} />
                                </div>
                                {cert.link && (
                                    <a
                                        href={cert.link}
                                        target="_blank"
                                        rel="noopener noreferrer"
                                        className="p-2 text-muted hover:text-accent-primary transition-colors"
                                    >
                                        <ExternalLink size={18} />
                                    </a>
                                )}
                            </div>

                            <h3 className="text-xl font-bold mb-2 group-hover:text-accent-primary transition-colors leading-tight">
                                {cert.title}
                            </h3>
                            <p className="text-secondary font-medium mb-4 text-sm uppercase tracking-wide">
                                {cert.issuer}
                            </p>

                            <div className="mt-auto pt-6 flex flex-col gap-3">
                                <div className="flex items-center gap-2 text-xs text-muted font-bold">
                                    <Calendar size={14} className="text-accent-primary" />
                                    {cert.date}
                                </div>
                                {cert.id && (
                                    <div className="flex items-center gap-2 text-[10px] text-muted font-mono bg-white/5 px-2 py-1 rounded">
                                        ID: {cert.id}
                                    </div>
                                )}
                                {cert.skills && (
                                    <div className="flex flex-wrap gap-2 mt-2">
                                        {cert.skills.map(skill => (
                                            <span key={skill} className="px-2 py-0.5 bg-white/5 rounded text-[10px] font-bold text-muted uppercase">
                                                {skill}
                                            </span>
                                        ))}
                                    </div>
                                )}
                            </div>
                        </motion.div>
                    ))}
                </div>
            </div>
        </section>
    );
};

export default Certifications;
