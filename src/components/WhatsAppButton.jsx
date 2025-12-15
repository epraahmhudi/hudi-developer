import React from 'react';
import { MessageCircle } from 'lucide-react';
import { motion } from 'framer-motion';

const WhatsAppButton = () => {
    const phoneNumber = "907701253";
    const whatsappUrl = `https://wa.me/${phoneNumber}`;

    return (
        <motion.a
            href={whatsappUrl}
            target="_blank"
            rel="noopener noreferrer"
            initial={{ scale: 0, opacity: 0 }}
            animate={{ scale: 1, opacity: 1 }}
            transition={{ type: "spring", stiffness: 260, damping: 20, delay: 1 }}
            className="fixed bottom-6 right-6 z-50 bg-[#25D366] text-white p-4 rounded-full shadow-lg hover:shadow-xl hover:bg-[#128C7E] transition-all duration-300 transform hover:-translate-y-1 group flex items-center justify-center"
            title="Chat on WhatsApp"
        >
            <MessageCircle size={32} className="text-white" />
            <span className="absolute right-full mr-4 bg-white dark:bg-gray-800 text-dark dark:text-gray-200 text-sm font-medium px-3 py-1.5 rounded-lg shadow-md opacity-0 group-hover:opacity-100 transition-opacity whitespace-nowrap">
                Chat with me
            </span>
        </motion.a>
    );
};

export default WhatsAppButton;
