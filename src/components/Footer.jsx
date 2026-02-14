import React from 'react';
import { Heart } from 'lucide-react';

const Footer = () => {
    return (
        <footer className="py-12 border-t border-border-color">
            <div className="container flex flex-col md:flex-row justify-between items-center gap-6">
                <p className="text-secondary text-sm">
                    © {new Date().getFullYear()} Antonio Roberto. All rights reserved.
                </p>
                <div className="flex items-center gap-2 text-muted text-sm italic">
                    Built with <Heart size={14} className="text-red-500 fill-red-500" /> & React
                </div>
            </div>
        </footer>
    );
};

export default Footer;
