import React from 'react';
import profileImg from '../assets/profile.jpg';
import { motion } from 'framer-motion';

const About = () => {
    return (
        <section id="about" className="py-24 bg-white dark:bg-gray-900 transition-colors duration-300">
            <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
                <div className="flex flex-col md:flex-row items-center gap-16">
                    {/* Image Column */}
                    <motion.div
                        initial={{ opacity: 0, x: -50 }}
                        whileInView={{ opacity: 1, x: 0 }}
                        viewport={{ once: true }}
                        transition={{ duration: 0.6 }}
                        className="w-full md:w-1/2 flex justify-center"
                    >
                        <div className="relative">
                            <div className="absolute inset-0 bg-primary/20 rounded-2xl transform rotate-6 scale-105 z-0"></div>
                            <img
                                src={profileImg}
                                alt="Hudi Developer"
                                className="relative rounded-2xl shadow-2xl w-full max-w-md object-cover z-10 border-4 border-white dark:border-gray-800 aspect-[3/4]"
                            />
                        </div>
                    </motion.div>

                    {/* Text Column */}
                    <motion.div
                        initial={{ opacity: 0, x: 50 }}
                        whileInView={{ opacity: 1, x: 0 }}
                        viewport={{ once: true }}
                        transition={{ duration: 0.6 }}
                        className="w-full md:w-1/2"
                    >
                        <h2 className="text-3xl md:text-4xl font-bold text-dark dark:text-white mb-6">
                            About Me
                        </h2>
                        <h3 className="text-xl text-primary font-semibold mb-4">
                            Passionate Developer & Designer
                        </h3>
                        <p className="text-secondary dark:text-gray-400 mb-6 leading-relaxed text-lg">
                            I am a passionate developer and designer specializing in modern web design, web development, and graphic design. I help individuals and businesses turn their ideas into visually stunning and functional digital products.
                        </p>
                        <p className="text-secondary dark:text-gray-400 mb-8 leading-relaxed text-lg">
                            With years of experience in React, Tailwind CSS, and UX/UI design, I focus on creating user-centered experiences that drive results.
                        </p>

                        <div className="flex gap-12">
                            <div>
                                <h4 className="text-4xl font-bold text-dark dark:text-white text-primary">2+</h4>
                                <span className="text-sm text-gray-500 uppercase tracking-wider font-semibold">Years Exp.</span>
                            </div>
                            <div>
                                <h4 className="text-4xl font-bold text-dark dark:text-white text-primary">20+</h4>
                                <span className="text-sm text-gray-500 uppercase tracking-wider font-semibold">Projects</span>
                            </div>
                        </div>
                    </motion.div>
                </div>
            </div>
        </section>
    );
};

export default About;
