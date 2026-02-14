import React from 'react';
import { motion } from 'framer-motion';
import { publications, patents } from '../data/portfolio';
import { ExternalLink, Github, FileText, ChevronRight, Scale } from 'lucide-react';

const Publications = () => {
    return (
        <section id="publications" className="py-32">
            <div className="container mx-auto px-6">
                <motion.div
                    initial={{ opacity: 0, y: 20 }}
                    whileInView={{ opacity: 1, y: 0 }}
                    viewport={{ once: true }}
                    className="mb-12 md:mb-20 text-center"
                >
                    <h2 className="text-3xl md:text-5xl font-bold mb-4 tracking-tight">Research & <span className="text-accent-primary">IP</span></h2>
                    <div className="h-1.5 w-24 bg-accent-primary mx-auto rounded-full shadow-[0_0_15px_rgba(59,130,246,0.5)]"></div>
                </motion.div>

                <div className="space-y-24 max-w-5xl mx-auto">
                    {/* Patents Section */}
                    {patents && patents.length > 0 && (
                        <div className="space-y-8">
                            <h3 className="text-2xl font-bold text-white/50 uppercase tracking-[0.2em] flex items-center gap-3 mb-12">
                                <Scale size={20} className="text-accent-primary" />
                                Patents
                            </h3>
                            {patents.map((patent, index) => (
                                <motion.div
                                    key={`patent-${index}`}
                                    initial={{ opacity: 0, y: 20 }}
                                    whileInView={{ opacity: 1, y: 0 }}
                                    viewport={{ once: true }}
                                    className="group glass p-6 md:p-10 rounded-3xl hover:bg-white/[0.04] transition-all duration-500 border border-white/5 hover:border-accent-primary/30 relative overflow-hidden"
                                >
                                    <div className="flex flex-col lg:flex-row justify-between items-start gap-10">
                                        <div className="flex-1">
                                            <div className="flex items-center gap-3 mb-4">
                                                <span className="px-3 py-1 bg-accent-primary/10 rounded-lg text-xs font-black text-accent-primary uppercase tracking-widest">{patent.date}</span>
                                                <div className="h-[1px] w-8 bg-white/10"></div>
                                                <span className="text-xs font-bold text-muted uppercase tracking-wider">{patent.organization}</span>
                                            </div>
                                            <h3 className="text-2xl md:text-3xl font-bold mb-4 md:mb-6 text-white group-hover:text-accent-primary transition-colors leading-[1.3] tracking-tight">{patent.title}</h3>
                                            <p className="text-base md:text-lg text-secondary leading-relaxed mb-6 font-light">{patent.description}</p>
                                        </div>
                                        {patent.link && (
                                            <div className="shrink-0 w-full lg:w-48">
                                                <a
                                                    href={patent.link}
                                                    target="_blank"
                                                    rel="noopener noreferrer"
                                                    className="flex justify-center items-center gap-2.5 md:gap-3 px-5 md:px-6 py-3.5 md:py-4 bg-white/5 hover:bg-accent-primary/10 border border-white/5 hover:border-accent-primary/40 rounded-2xl text-base md:text-md font-bold text-white transition-all transform hover:scale-105"
                                                >
                                                    <ExternalLink size={18} className="md:size-[20px]" />
                                                    View Patent
                                                </a>
                                            </div>
                                        )}
                                    </div>
                                </motion.div>
                            ))}
                        </div>
                    )}

                    {/* Publications Section */}
                    <div className="space-y-8">
                        <h3 className="text-2xl font-bold text-white/50 uppercase tracking-[0.2em] flex items-center gap-3 mb-12">
                            <FileText size={20} className="text-accent-primary" />
                            Publications
                        </h3>
                        {publications.map((pub, index) => (
                            <motion.div
                                key={index}
                                initial={{ opacity: 0, y: 20 }}
                                whileInView={{ opacity: 1, y: 0 }}
                                viewport={{ once: true }}
                                transition={{ delay: index * 0.1 }}
                                className="group glass p-6 md:p-10 rounded-3xl hover:bg-white/[0.04] transition-all duration-500 border border-white/5 hover:border-accent-primary/30 relative overflow-hidden"
                            >
                                {/* Background Glow */}
                                <div className="absolute top-0 right-0 w-64 h-64 bg-accent-primary opacity-0 group-hover:opacity-[0.03] rounded-full blur-[80px] transition-opacity duration-700"></div>

                                <div className="flex flex-col lg:flex-row justify-between items-start gap-10">
                                    <div className="flex-1">
                                        <div className="flex items-center gap-3 mb-4">
                                            <span className="px-3 py-1 bg-accent-primary/10 rounded-lg text-xs font-black text-accent-primary uppercase tracking-widest">{pub.date}</span>
                                            <div className="h-[1px] w-8 bg-white/10"></div>
                                            <span className="text-xs font-bold text-muted uppercase tracking-wider">{pub.journal.split(',')[0]}</span>
                                        </div>

                                        <h3 className="text-2xl md:text-3xl font-bold mb-4 md:mb-6 text-white group-hover:text-accent-primary transition-colors leading-[1.3] tracking-tight">{pub.title}</h3>

                                        <div className="flex items-start gap-3 mb-4 text-secondary/80">
                                            <div className="mt-1 md:mt-1.5 shrink-0 px-2 py-0.5 md:py-0.5 bg-white/5 rounded text-[9px] md:text-[10px] uppercase font-bold text-muted">AUTHORS</div>
                                            <p className="text-base md:text-lg font-medium leading-relaxed italic">{pub.authors}</p>
                                        </div>

                                        <div className="flex items-center gap-2 text-muted">
                                            <ChevronRight size={16} className="text-accent-primary" />
                                            <p className="text-sm font-semibold tracking-wide">{pub.journal}</p>
                                        </div>
                                    </div>

                                    <div className="flex flex-col gap-4 shrink-0 w-full lg:w-48 relative z-10">
                                        <a
                                            href={pub.link}
                                            target="_blank"
                                            rel="noopener noreferrer"
                                            className="flex justify-center items-center gap-2.5 md:gap-3 px-5 md:px-6 py-3.5 md:py-4 bg-white/5 hover:bg-accent-primary/10 border border-white/5 hover:border-accent-primary/40 rounded-2xl text-base md:text-md font-bold text-white transition-all transform hover:scale-105 pointer-events-auto"
                                        >
                                            <FileText size={18} className="md:size-[20px]" />
                                            Full Paper
                                        </a>

                                        {pub.extra && pub.extra.map((item, i) => (
                                            <a
                                                key={i}
                                                href={item.link}
                                                target="_blank"
                                                rel="noopener noreferrer"
                                                className="flex justify-center items-center gap-2.5 md:gap-3 px-5 md:px-6 py-3.5 md:py-4 bg-accent-primary/10 hover:bg-accent-primary/20 border border-accent-primary/20 rounded-2xl text-base md:text-md font-bold text-accent-primary transition-all transform hover:scale-105 shadow-[0_4px_20px_rgba(59,130,246,0.1)] pointer-events-auto"
                                            >
                                                {item.label.toLowerCase().includes('code') || item.label.toLowerCase().includes('github') ? <Github size={18} className="md:size-[20px]" /> : <ExternalLink size={18} className="md:size-[20px]" />}
                                                {item.label.split(' ')[0]}
                                            </a>
                                        ))}
                                    </div>
                                </div>
                            </motion.div>
                        ))}
                    </div>
                </div>
            </div>
        </section>
    );
};

export default Publications;
