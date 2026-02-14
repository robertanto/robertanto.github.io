import React from 'react';
import { motion } from 'framer-motion';
import { detailedBio } from '../data/portfolio';
import { User, Cpu, BarChart, Rocket } from 'lucide-react';

const About = () => {
    const icons = [User, Cpu, BarChart, Rocket];

    return (
        <section id="about" className="py-32 relative overflow-hidden">
            {/* Background elements */}
            <div className="absolute top-0 right-0 w-[600px] h-[600px] bg-accent-primary/5 rounded-full blur-[120px] -z-10"></div>

            <div className="container mx-auto px-6">
                <motion.div
                    initial={{ opacity: 0, y: 20 }}
                    whileInView={{ opacity: 1, y: 0 }}
                    viewport={{ once: true }}
                    className="mb-12 md:mb-20"
                >
                    <h2 className="text-3xl md:text-5xl font-bold mb-4 tracking-tight">Technical <span className="text-accent-primary italic">Biography</span></h2>
                    <div className="h-1.5 w-24 bg-accent-primary rounded-full shadow-[0_0_15px_rgba(59,130,246,0.5)]"></div>
                </motion.div>

                <div className="grid grid-cols-1 lg:grid-cols-2 gap-16 items-start">
                    <motion.div
                        initial={{ opacity: 0, x: -30 }}
                        whileInView={{ opacity: 1, x: 0 }}
                        viewport={{ once: true }}
                        transition={{ duration: 0.8 }}
                        className="space-y-6 md:space-y-8"
                    >
                        {detailedBio.map((paragraph, index) => (
                            <p
                                key={index}
                                className="text-base md:text-xl text-secondary leading-relaxed font-light"
                            >
                                {paragraph}
                            </p>
                        ))}
                    </motion.div>

                    <motion.div
                        initial={{ opacity: 0, x: 30 }}
                        whileInView={{ opacity: 1, x: 0 }}
                        viewport={{ once: true }}
                        transition={{ duration: 0.8 }}
                        className="grid grid-cols-1 sm:grid-cols-2 gap-6"
                    >
                        {[
                            { title: "Generative AI", desc: "Specializing in Large Language Models, Agents, and RAG pipelines for massive scale.", icon: Cpu },
                            { title: "MLOps", desc: "Building robust, scalable pipelines on AWS SageMaker to streamline intelligence.", icon: BarChart },
                            { title: "Deep Learning", desc: "Expertise in audio analysis, speech processing, and multi-modal models.", icon: User },
                            { title: "Finance Tech", desc: "Pioneering AI applications in automated trading and financial analysis.", icon: Rocket }
                        ].map((card, i) => (
                            <div key={i} className="glass p-6 md:p-8 rounded-3xl border border-white/5 hover:border-accent-primary/20 transition-all duration-500 group">
                                <div className="p-2.5 md:p-3 bg-accent-primary/10 rounded-2xl text-accent-primary w-fit mb-4 md:mb-6 group-hover:bg-accent-primary group-hover:text-white transition-colors">
                                    <card.icon size={20} className="md:size-[24px]" />
                                </div>
                                <h3 className="text-lg md:text-xl font-bold mb-2 md:mb-3">{card.title}</h3>
                                <p className="text-xs md:text-sm text-muted leading-relaxed font-medium">{card.desc}</p>
                            </div>
                        ))}
                    </motion.div>
                </div>
            </div>
        </section>
    );
};

export default About;
