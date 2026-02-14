import React from 'react';
import { motion } from 'framer-motion';
import { ChevronDown, ArrowRight, Zap } from 'lucide-react';

const Hero = () => {
    return (
        <section id="home" className="min-h-screen flex flex-col justify-center relative overflow-hidden pt-20">
            {/* Dynamic Background Elements */}
            <div className="absolute top-[10%] left-[5%] w-[500px] h-[500px] bg-accent-glow rounded-full blur-[150px] -z-10 animate-pulse opacity-40"></div>
            <div className="absolute bottom-[10%] right-[0%] w-[400px] h-[400px] bg-blue-900/10 rounded-full blur-[120px] -z-10 opacity-20"></div>

            {/* Grid Pattern */}
            <div className="absolute inset-0 bg-[url('https://grainy-gradients.vercel.app/noise.svg')] opacity-20 pointer-events-none -z-10"></div>
            <div className="absolute inset-0 bg-[linear-gradient(to_right,#80808012_1px,transparent_1px),linear-gradient(to_bottom,#80808012_1px,transparent_1px)] bg-[size:40px_40px] -z-10"></div>

            <div className="container mx-auto px-6">
                <div className="max-w-4xl">
                    <motion.div
                        initial={{ opacity: 0, scale: 0.9 }}
                        animate={{ opacity: 1, scale: 1 }}
                        transition={{ duration: 0.5 }}
                        className="inline-flex items-center gap-2 px-4 py-2 rounded-full bg-white/5 border border-white/10 text-accent-primary text-xs font-bold uppercase tracking-[0.2em] mb-8"
                    >
                        <Zap size={14} className="fill-accent-primary" />
                        Applied Scientist @ Amazon
                    </motion.div>

                    <motion.h1
                        className="text-6xl md:text-8xl font-bold mb-8 leading-[1.1] tracking-tight"
                        initial={{ opacity: 0, y: 30 }}
                        animate={{ opacity: 1, y: 0 }}
                        transition={{ duration: 0.8, delay: 0.2 }}
                    >
                        Building <span className="text-accent-primary italic">Intelligence</span><br />
                        that matters.
                    </motion.h1>

                    <motion.p
                        className="text-xl md:text-2xl text-secondary mb-12 max-w-2xl leading-relaxed"
                        initial={{ opacity: 0, y: 20 }}
                        animate={{ opacity: 1, y: 0 }}
                        transition={{ duration: 0.8, delay: 0.4 }}
                    >
                        I specialize in Machine Learning systems applied to Audio and Language analysis.
                        Transforming research into real-world applications at scale.
                    </motion.p>

                    <motion.div
                        className="flex flex-wrap gap-6"
                        initial={{ opacity: 0, y: 20 }}
                        animate={{ opacity: 1, y: 0 }}
                        transition={{ duration: 0.8, delay: 0.6 }}
                    >
                        <a
                            href="#projects"
                            className="px-10 py-4 bg-accent-primary hover:bg-accent-secondary text-white rounded-xl font-bold flex items-center gap-3 transition-all transform hover:scale-105 shadow-[0_0_30px_rgba(59,130,246,0.5)]"
                        >
                            Explore Projects
                            <ArrowRight size={20} />
                        </a>
                        <a
                            href="https://github.com/robertanto/robertanto.github.io/raw/master/files/resume.pdf"
                            target="_blank"
                            rel="noreferrer"
                            className="px-10 py-4 glass hover:bg-white/10 text-white rounded-xl font-bold transition-all transform hover:scale-105"
                        >
                            Resume
                        </a>
                    </motion.div>
                </div>
            </div>

            <motion.div
                className="absolute bottom-12 left-1/2 -translate-x-1/2 cursor-pointer"
                initial={{ opacity: 0 }}
                animate={{ opacity: 1 }}
                transition={{ delay: 1.5, duration: 1, repeat: Infinity, repeatType: "reverse" }}
                onClick={() => document.getElementById('experience').scrollIntoView()}
            >
                <ChevronDown size={40} className="text-muted" />
            </motion.div>
        </section>
    );
};

export default Hero;
