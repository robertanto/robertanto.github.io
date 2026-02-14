import React from 'react';
import { motion } from 'framer-motion';
import { ChevronDown, ArrowRight, Zap } from 'lucide-react';
import profileImg from '../assets/profile.png';
import { bio } from '../data/portfolio';

const Hero = () => {
    return (
        <section id="home" className="min-h-screen flex flex-col justify-center relative overflow-hidden pt-20 md:pt-24 pb-8 md:pb-12">
            {/* Dynamic Background Elements */}
            <div className="absolute top-[10%] left-[5%] w-[300px] md:w-[500px] h-[300px] md:h-[500px] bg-accent-glow rounded-full blur-[100px] md:blur-[150px] -z-10 animate-pulse opacity-30 md:opacity-40"></div>
            <div className="absolute bottom-[10%] right-[0%] w-[250px] md:w-[400px] h-[250px] md:h-[400px] bg-blue-900/10 rounded-full blur-[80px] md:blur-[120px] -z-10 opacity-15 md:opacity-20"></div>

            {/* Grid Pattern */}
            <div className="absolute inset-0 bg-[url('https://grainy-gradients.vercel.app/noise.svg')] opacity-20 pointer-events-none -z-10"></div>
            <div className="absolute inset-0 bg-[linear-gradient(to_right,#80808012_1px,transparent_1px),linear-gradient(to_bottom,#80808012_1px,transparent_1px)] bg-[size:40px_40px] -z-10"></div>

            <div className="container mx-auto px-6">
                <div className="flex flex-col lg:flex-row items-center gap-12 lg:gap-24">

                    <div className="flex-1 order-2 lg:order-1 text-center lg:text-left">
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
                            className="text-4xl md:text-7xl lg:text-8xl font-bold mb-6 md:mb-8 leading-[1.1] tracking-tight"
                            initial={{ opacity: 0, y: 30 }}
                            animate={{ opacity: 1, y: 0 }}
                            transition={{ duration: 0.8, delay: 0.2 }}
                        >
                            Architecting <span className="text-accent-primary italic font-serif">Intelligence </span><br className="hidden md:block" />
                            at scale.
                        </motion.h1>

                        <motion.p
                            className="text-lg md:text-2xl lg:text-2xl text-secondary mb-10 md:mb-12 max-w-2xl mx-auto lg:mx-0 leading-relaxed font-medium"
                            initial={{ opacity: 0, y: 20 }}
                            animate={{ opacity: 1, y: 0 }}
                            transition={{ duration: 0.8, delay: 0.4 }}
                        >
                            {bio}
                        </motion.p>

                        <motion.div
                            className="flex flex-wrap justify-center lg:justify-start gap-4 md:gap-6"
                            initial={{ opacity: 0, y: 20 }}
                            animate={{ opacity: 1, y: 0 }}
                            transition={{ duration: 0.8, delay: 0.6 }}
                        >
                            <a
                                href="#projects"
                                className="px-8 md:px-10 py-3.5 md:py-4 bg-accent-primary hover:bg-accent-secondary text-white rounded-xl font-bold flex items-center gap-3 transition-all transform hover:scale-105 shadow-[0_0_30px_rgba(59,130,246,0.5)]"
                            >
                                Explore Projects
                                <ArrowRight size={20} />
                            </a>
                            <a
                                href="/resume.pdf"
                                target="_blank"
                                rel="noreferrer"
                                className="px-8 md:px-10 py-3.5 md:py-4 glass hover:bg-white/10 text-white rounded-xl font-bold transition-all transform hover:scale-105"
                            >
                                Resume
                            </a>
                        </motion.div>
                    </div>

                    <motion.div
                        className="flex-shrink-0 order-1 lg:order-2 relative"
                        initial={{ opacity: 0, scale: 0.8 }}
                        animate={{ opacity: 1, scale: 1 }}
                        transition={{ duration: 1, delay: 0.3 }}
                    >
                        {/* Image Container with Glows */}
                        <div className="relative z-10">
                            <div className="absolute -inset-4 bg-accent-primary opacity-20 blur-2xl rounded-full -z-10 animate-pulse"></div>
                            <div className="w-56 h-56 md:w-80 md:h-80 rounded-full border-4 border-white/10 overflow-hidden relative group">
                                <img
                                    src={profileImg}
                                    alt="Antonio Roberto"
                                    className="w-full h-full object-cover transition-transform duration-700 group-hover:scale-110 filter brightness-95 contrast-105 shadow-inner"
                                />
                                {/* Subtle overlay */}
                                <div className="absolute inset-0 bg-blue-500/10 mix-blend-overlay"></div>
                            </div>

                            {/* Badge Overlay */}
                            <div className="absolute -bottom-2 -right-2 bg-[#111] border border-white/10 rounded-2xl p-3 md:p-4 shadow-2xl backdrop-blur-xl">
                                <div className="flex gap-1 text-accent-primary font-bold text-[10px] md:text-xs uppercase tracking-tighter italic">
                                    <span className="opacity-40 select-none">///</span> PhD AI & ROBOTICS
                                </div>
                            </div>
                        </div>

                        {/* Spinning ring background effect */}
                        <div className="absolute -inset-10 border border-white/5 rounded-full -z-10 animate-[spin_60s_linear_infinite]"></div>
                        <div className="absolute -inset-20 border border-white/[0.02] rounded-full -z-10 animate-[spin_45s_linear_infinite_reverse]"></div>
                    </motion.div>
                </div>
            </div>

            <motion.div
                className="absolute bottom-12 left-1/2 -translate-x-1/2 cursor-pointer pt-8"
                initial={{ opacity: 0 }}
                animate={{ opacity: 1 }}
                transition={{ delay: 1.5, duration: 1, repeat: Infinity, repeatType: "reverse" }}
                onClick={() => {
                    const nextSection = document.getElementById('experience');
                    if (nextSection) {
                        nextSection.scrollIntoView({ behavior: 'smooth' });
                    }
                }}
            >
                <ChevronDown size={40} className="text-muted" />
            </motion.div>
        </section>
    );
};

export default Hero;
