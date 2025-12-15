import React from 'react';
import { motion } from 'framer-motion';
import webDesignImg from '../assets/web-design.png';
import webDevImg from '../assets/web-development.png';
import graphicDesignImg from '../assets/graphic-design-v2.png';

const services = [
    {
        title: 'Web Design',
        description: 'Modern, responsive, user-focused designs that look great on all devices.',
        image: webDesignImg
    },
    {
        title: 'Web Development',
        description: 'Fast, scalable, and clean code solutions using the latest technologies.',
        image: webDevImg
    },
    {
        title: 'Graphic Design',
        description: 'Creative visuals and brand identity to make your business stand out.',
        image: graphicDesignImg
    }
];

const Services = () => {
    return (
        <section id="services" className="py-24 bg-light dark:bg-dark transition-colors duration-300">
            <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
                <div className="text-center mb-16">
                    <motion.div
                        initial={{ opacity: 0, y: 20 }}
                        whileInView={{ opacity: 1, y: 0 }}
                        viewport={{ once: true }}
                        transition={{ duration: 0.5 }}
                    >
                        <h2 className="text-3xl md:text-4xl font-bold text-dark dark:text-white mb-4">My Services</h2>
                        <p className="text-lg text-secondary dark:text-gray-400 max-w-2xl mx-auto">
                            I offer a range of services to help you build your online presence.
                        </p>
                    </motion.div>
                </div>

                <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
                    {services.map((service, index) => (
                        <motion.div
                            key={index}
                            initial={{ opacity: 0, y: 20 }}
                            whileInView={{ opacity: 1, y: 0 }}
                            viewport={{ once: true }}
                            transition={{ duration: 0.5, delay: index * 0.1 }}
                            className="bg-white dark:bg-gray-800 rounded-2xl shadow-lg hover:shadow-2xl hover:shadow-primary/30 transition-all duration-500 transform hover:-translate-y-4 hover:scale-105 hover:-rotate-1 border border-gray-100 dark:border-gray-700 hover:border-primary/50 overflow-hidden group relative z-10"
                        >
                            <div className="absolute inset-0 bg-gradient-to-br from-primary/5 to-transparent opacity-0 group-hover:opacity-100 transition-opacity duration-500 pointer-events-none"></div>
                            <div className="relative h-48 overflow-hidden">
                                <img
                                    src={service.image}
                                    alt={service.title}
                                    className="w-full h-full object-cover transition-transform duration-700 group-hover:scale-110"
                                />
                                <div className="absolute inset-0 bg-gradient-to-t from-dark/80 via-dark/20 to-transparent opacity-60 group-hover:opacity-40 transition-opacity duration-500"></div>
                            </div>
                            <div className="p-8 relative">
                                <h3 className="text-xl font-bold text-dark dark:text-white mb-3 group-hover:text-primary transition-colors duration-300">{service.title}</h3>
                                <p className="text-secondary dark:text-gray-400 leading-relaxed text-sm md:text-base group-hover:text-dark dark:group-hover:text-gray-200 transition-colors duration-300">
                                    {service.description}
                                </p>
                            </div>
                        </motion.div>
                    ))}
                </div>
            </div>
        </section>
    );
};

export default Services;
