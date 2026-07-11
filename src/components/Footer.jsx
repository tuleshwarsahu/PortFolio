import React from "react";
import { Heart } from "lucide-react";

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

                    <div className="text-slate-500 text-sm flex items-center gap-1">
                        Made with <Heart size={14} className="text-red-500 animate-pulse" />
                    </div>
                </div>
            </div>
        </footer>
    );
};

export default Footer;
