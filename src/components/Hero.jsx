import React from 'react';
import { motion } from 'framer-motion';
import { ArrowRight } from 'lucide-react';

const Hero = () => {
    return (
        <section id="home" className="min-h-screen flex items-center justify-center pt-16 bg-gradient-to-b from-light to-white dark:from-dark dark:to-gray-900 relative overflow-hidden">
            {/* Background elements */}
            <div className="absolute top-0 left-0 w-full h-full overflow-hidden z-0">
                <div className="absolute -top-40 -right-40 w-96 h-96 bg-primary/20 rounded-full blur-3xl opacity-70 animate-pulse"></div>
                <div className="absolute top-40 -left-20 w-72 h-72 bg-purple-500/20 rounded-full blur-3xl opacity-70"></div>
            </div>

            <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 flex flex-col items-center text-center relative z-10">

                <motion.div
                    initial={{ opacity: 0, y: 30 }}
                    animate={{ opacity: 1, y: 0 }}
                    transition={{ duration: 0.8 }}
                >
                    <span className="inline-block py-1 px-3 rounded-full bg-blue-100 dark:bg-blue-900/30 text-primary text-sm font-semibold mb-6 shadow-sm border border-blue-200 dark:border-blue-800">
                        Available for Freelance Projects
                    </span>
                    <h1 className="text-5xl md:text-7xl font-extrabold tracking-tight text-dark dark:text-white mb-6 leading-tight">
                        I Design & Build <br className="hidden md:block" />
                        <span className="bg-gradient-to-r from-primary to-purple-600 bg-clip-text text-transparent">
                            Modern Digital Experiences
                        </span>
                    </h1>
                    <p className="mt-4 text-xl text-gray-500 dark:text-gray-400 max-w-2xl mx-auto mb-10 leading-relaxed">
                        Helping individuals and businesses turn their ideas into visually stunning and functional digital products with clean code and premium design.
                    </p>

                    <div className="flex flex-col sm:flex-row gap-4 justify-center">
                        <a
                            href="#contact"
                            className="inline-flex items-center justify-center px-8 py-3 border border-transparent text-base font-medium rounded-lg text-white bg-primary hover:bg-blue-700 md:py-4 md:text-lg transition-all duration-300 shadow-lg hover:shadow-primary/50 transform hover:-translate-y-1 hover:scale-105"
                        >
                            Hire Me <ArrowRight className="ml-2 h-5 w-5" />
                        </a>
                        <a
                            href="#services"
                            className="inline-flex items-center justify-center px-8 py-3 border border-gray-300 dark:border-gray-700 text-base font-medium rounded-lg text-gray-700 dark:text-gray-300 bg-white dark:bg-gray-800 hover:bg-gray-50 dark:hover:bg-gray-700 md:py-4 md:text-lg transition-all duration-300 shadow-sm hover:shadow-lg transform hover:-translate-y-1"
                        >
                            View Services
                        </a>
                    </div>
                </motion.div>

            </div>
        </section>
    );
};

export default Hero;
