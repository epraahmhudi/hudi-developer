import React from 'react';
import { Mail, Phone, MapPin, Send } from 'lucide-react';
import { motion } from 'framer-motion';

const Contact = () => {
    return (
        <section id="contact" className="py-24 bg-light dark:bg-dark transition-colors duration-300">
            <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
                <div className="text-center mb-16">
                    <motion.div
                        initial={{ opacity: 0, y: 20 }}
                        whileInView={{ opacity: 1, y: 0 }}
                        viewport={{ once: true }}
                        transition={{ duration: 0.5 }}
                    >
                        <h2 className="text-3xl md:text-4xl font-bold text-dark dark:text-white mb-4">Get In Touch</h2>
                        <p className="text-lg text-secondary dark:text-gray-400 max-w-2xl mx-auto">
                            Have a project in mind? Let's discuss how we can work together.
                        </p>
                    </motion.div>
                </div>

                <div className="grid grid-cols-1 md:grid-cols-2 gap-12">
                    {/* Contact Info */}
                    <div className="space-y-8">
                        <a href="mailto:epraahmmohamet@gmail.com" className="flex items-start space-x-4 hover:opacity-80 transition-opacity">
                            <div className="bg-primary/10 p-3 rounded-lg text-primary">
                                <Mail size={24} />
                            </div>
                            <div>
                                <h3 className="text-xl font-bold text-dark dark:text-white mb-2">Email Me</h3>
                                <p className="text-secondary dark:text-gray-400">epraahmmohamet@gmail.com</p>
                            </div>
                        </a>
                        <a href="https://wa.me/252907701253" target="_blank" rel="noopener noreferrer" className="flex items-start space-x-4 hover:opacity-80 transition-opacity">
                            <div className="bg-primary/10 p-3 rounded-lg text-primary">
                                <Phone size={24} />
                            </div>
                            <div>
                                <h3 className="text-xl font-bold text-dark dark:text-white mb-2">Call Me</h3>
                                <p className="text-secondary dark:text-gray-400">907701253</p>
                            </div>
                        </a>
                        <div className="flex items-start space-x-4">
                            <div className="bg-primary/10 p-3 rounded-lg text-primary">
                                <MapPin size={24} />
                            </div>
                            <div>
                                <h3 className="text-xl font-bold text-dark dark:text-white mb-2">Location</h3>
                                <p className="text-secondary dark:text-gray-400">Remote</p>
                            </div>
                        </div>
                    </div>

                    {/* Contact Form */}
                    <motion.form
                        initial={{ opacity: 0, x: 20 }}
                        whileInView={{ opacity: 1, x: 0 }}
                        viewport={{ once: true }}
                        transition={{ duration: 0.5 }}
                        className="bg-white dark:bg-gray-800 p-8 rounded-2xl shadow-lg border border-gray-100 dark:border-gray-700"
                    >
                        <div className="mb-6">
                            <label className="block text-sm font-medium text-secondary dark:text-gray-300 mb-2">Your Name</label>
                            <input type="text" className="w-full px-4 py-3 rounded-lg bg-gray-50 dark:bg-gray-700 border border-gray-200 dark:border-gray-600 focus:ring-2 focus:ring-primary focus:border-transparent outline-none transition-colors text-dark dark:text-white" placeholder="John Doe" />
                        </div>
                        <div className="mb-6">
                            <label className="block text-sm font-medium text-secondary dark:text-gray-300 mb-2">Email Address</label>
                            <input type="email" className="w-full px-4 py-3 rounded-lg bg-gray-50 dark:bg-gray-700 border border-gray-200 dark:border-gray-600 focus:ring-2 focus:ring-primary focus:border-transparent outline-none transition-colors text-dark dark:text-white" placeholder="john@example.com" />
                        </div>
                        <div className="mb-6">
                            <label className="block text-sm font-medium text-secondary dark:text-gray-300 mb-2">Message</label>
                            <textarea rows="4" className="w-full px-4 py-3 rounded-lg bg-gray-50 dark:bg-gray-700 border border-gray-200 dark:border-gray-600 focus:ring-2 focus:ring-primary focus:border-transparent outline-none transition-colors text-dark dark:text-white resize-none" placeholder="Tell me about your project..."></textarea>
                        </div>
                        <button type="submit" className="w-full bg-primary text-white font-bold py-4 rounded-lg hover:bg-blue-700 transition-all duration-300 flex items-center justify-center shadow-lg hover:shadow-primary/50 transform hover:-translate-y-1 hover:scale-[1.02]">
                            Send Message <Send size={20} className="ml-2" />
                        </button>
                    </motion.form>
                </div>
            </div>
        </section>
    );
};

export default Contact;
