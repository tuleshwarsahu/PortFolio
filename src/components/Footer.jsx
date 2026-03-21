import React from "react";
import { Github, Linkedin, Instagram, Heart } from "lucide-react";

const Footer = () => {
    return (
        <footer className="py-12 bg-slate-950 border-t border-slate-900">
            <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
                <div className="flex flex-col md:flex-row items-center justify-between gap-8">
                    <div className="text-center md:text-left">
                        <img src="/logo.png" alt="Tuleshwar Logo" className="h-10 w-auto inline-block mb-2 scale-125" />
                        <p className="mt-2 text-slate-500 text-sm">
                            © {new Date().getFullYear()} Tuleshwar Kumar. All rights reserved.
                        </p>
                    </div>

                    <div className="flex items-center gap-6">
                        <a
                            href="https://github.com/tuleshwarsahu"
                            target="_blank"
                            rel="noopener noreferrer"
                            className="text-slate-500 hover:text-white transition-colors"
                        >
                            <Github size={20} />
                        </a>
                        <a
                            href="https://www.linkedin.com/in/tuleshwar-sahu-2588b8317/"
                            target="_blank"
                            rel="noopener noreferrer"
                            className="text-slate-500 hover:text-white transition-colors"
                        >
                            <Linkedin size={20} />
                        </a>
                        <a
                            href="https://www.instagram.com/tulesh_warsahu"
                            target="_blank"
                            rel="noopener noreferrer"
                            className="text-slate-500 hover:text-white transition-colors"
                        >
                            <Instagram size={20} />
                        </a>
                    </div>

                    <div className="text-slate-500 text-sm flex items-center gap-1">
                        Made with <Heart size={14} className="text-red-500 animate-pulse" />
                    </div>
                </div>
            </div>
        </footer>
    );
};

export default Footer;
