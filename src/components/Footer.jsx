import React from 'react';

const Footer = () => {
    return (
        <footer className="bg-white dark:bg-gray-900 py-8 border-t border-gray-200 dark:border-gray-800 transition-colors duration-300">
            <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 text-center">
                <p className="text-secondary dark:text-gray-400">
                    &copy; {new Date().getFullYear()} <span className="text-primary font-bold">Hudi Developer</span>. All rights reserved.
                </p>
            </div>
        </footer>
    );
};

export default Footer;
