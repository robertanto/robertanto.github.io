import React from 'react';
import { motion } from 'framer-motion';
import { projects } from '../data/portfolio';
import { Github, ExternalLink, Code2 } from 'lucide-react';

const Projects = () => {
    return (
        <section id="projects" className="py-32 bg-bg-secondary relative overflow-hidden">
            {/* Subtle Background Accent */}
            <div className="absolute top-0 right-0 w-[600px] h-[600px] bg-accent-glow rounded-full blur-[180px] -z-10 opacity-10"></div>

            <div className="container mx-auto px-6">
                <motion.div
                    initial={{ opacity: 0, y: 20 }}
                    whileInView={{ opacity: 1, y: 0 }}
                    viewport={{ once: true }}
                    className="mb-12 md:mb-20 text-center"
                >
                    <h2 className="text-3xl md:text-5xl font-bold mb-4 tracking-tight">Technical <span className="text-accent-primary">Projects</span></h2>
                    <div className="h-1.5 w-24 bg-accent-primary mx-auto rounded-full shadow-[0_0_15px_rgba(59,130,246,0.5)]"></div>
                </motion.div>

                <div className="grid grid-cols-1 md:grid-cols-2 gap-10">
                    {projects.map((project, index) => (
                        <motion.div
                            key={index}
                            initial={{ opacity: 0, scale: 0.95 }}
                            whileInView={{ opacity: 1, scale: 1 }}
                            viewport={{ once: true }}
                            transition={{ delay: index * 0.1 }}
                            className="flex flex-col glass rounded-3xl overflow-hidden group hover:shadow-[0_40px_80px_rgba(0,0,0,0.6)] transition-all duration-700 border border-white/5 hover:border-accent-primary/40 h-full"
                        >
                            <div className="h-48 md:h-64 bg-gradient-to-br from-[#1a1a1a] to-[#0a0a0a] flex items-center justify-center relative overflow-hidden flex-shrink-0">
                                {project.image ? (
                                    <img
                                        src={project.image}
                                        alt={project.title}
                                        className="w-full h-full object-cover group-hover:scale-110 transition-transform duration-700 opacity-60 group-hover:opacity-100"
                                    />
                                ) : (
                                    <>
                                        <div className="absolute inset-0 bg-accent-primary opacity-0 group-hover:opacity-10 transition-opacity duration-700"></div>
                                        <div className="absolute inset-0 bg-[url('https://grainy-gradients.vercel.app/noise.svg')] opacity-20 pointer-events-none"></div>

                                        <motion.div
                                            animate={{
                                                rotate: [0, 5, -5, 0],
                                            }}
                                            transition={{
                                                duration: 10,
                                                repeat: Infinity,
                                                ease: "easeInOut"
                                            }}
                                        >
                                            <Code2 size={60} className="md:size-[80px] text-white/10 group-hover:text-accent-primary/60 transition-colors duration-700" />
                                        </motion.div>
                                    </>
                                )}

                                <div className="absolute top-4 right-4">
                                    <span className="px-3 py-1 bg-black/40 backdrop-blur-md rounded-full text-[10px] font-bold text-secondary border border-white/5 uppercase tracking-widest">{project.date}</span>
                                </div>
                            </div>

                            <div className="p-6 md:p-10 flex flex-col flex-1">
                                <h3 className="text-2xl md:text-3xl font-bold text-white mb-3 md:mb-4 group-hover:text-accent-primary transition-colors cursor-default tracking-tight">{project.title}</h3>

                                <p className="text-secondary text-base md:text-lg mb-6 md:mb-8 flex-1 leading-relaxed font-light italic opacity-80 group-hover:opacity-100 transition-opacity">
                                    {project.description}
                                </p>

                                <div className="flex flex-wrap gap-2 mb-8 md:mb-10">
                                    {project.tech.map(t => (
                                        <span key={t} className="px-2.5 py-1 bg-white/5 border border-white/10 rounded-lg text-[10px] md:text-xs font-bold text-muted uppercase tracking-tighter">
                                            {t}
                                        </span>
                                    ))}
                                </div>

                                {project.link && (
                                    <a
                                        href={project.link}
                                        target="_blank"
                                        rel="noreferrer"
                                        className="inline-flex items-center gap-2.5 md:gap-3 text-base md:text-lg font-bold text-white hover:text-accent-primary transition-all group/link w-fit"
                                    >
                                        <div className="p-2 bg-white/5 rounded-lg group-hover/link:bg-accent-primary/10 transition-colors">
                                            <Github size={20} className="md:size-[24px]" />
                                        </div>
                                        Explore Codebase
                                        <ExternalLink size={16} className="translate-x-0 group-hover/link:translate-x-1 opacity-0 group-hover/link:opacity-100 transition-all" />
                                    </a>
                                )}
                            </div>
                        </motion.div>
                    ))}
                </div>
            </div>
        </section>
    );
};

export default Projects;
