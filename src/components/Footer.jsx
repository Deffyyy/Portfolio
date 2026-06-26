import React from "react";
import {
    AiFillGithub,
    AiOutlineTwitter,
    AiFillFacebook,
    AiFillInstagram,
} from "react-icons/ai";
import { FaTelegramPlane } from "react-icons/fa";

export const Footer = () => {
    const socials = [
        { icon: <AiFillGithub size={24} />, link: "https://github.com/Deffyyy", label: "GitHub" },
        { icon: <AiOutlineTwitter size={24} />, link: "#", label: "Twitter" },
        { icon: <AiFillFacebook size={24} />, link: "#", label: "Facebook" },
        { icon: <AiFillInstagram size={24} />, link: "#", label: "Instagram" },
        { icon: <FaTelegramPlane size={24} />, link: "#", label: "Telegram" },
    ];

    return (
        <footer className="py-16 bg-black border-t border-white/5" id="contact">
            <div className="max-w-[1200px] mx-auto px-4">
                
                {/* Top Layout Section: Info Columns */}
                <div className="grid grid-cols-1 md:grid-cols-2 gap-12 items-start justify-between">
                    
                    {/* Left Column: Get In Touch */}
                    <div className="space-y-6">
                        <h2 className="text-4xl md:text-7xl font-bold text-white/50 tracking-tight">
                            Get in <span className="text-gray-400">Touch</span>
                        </h2>
                        <a 
                            className="inline-block text-2xl sm:text-4xl md:text-5xl font-semibold text-white underline decoration-gray-400 decoration-2 underline-offset-8 hover:text-emerald-300 hover:decoration-emerald-300 transition duration-300 break-all"
                            href="mailto:danfredciervo06@gmail.com"
                        >
                            danfredciervo06@gmail.com
                        </a>
                    </div>

                    {/* Right Column: Phone and Address Details */}
                    <div className="text-white/50 flex flex-col sm:flex-row gap-8 md:justify-end md:text-right">
                        <div>
                            <p className="text-lg text-white/30 mb-1">Phone</p>
                            <a 
                                href="tel:09655221263"
                                className="text-2xl font-semibold text-white underline decoration-gray-400 decoration-2 underline-offset-4 hover:text-emerald-300 hover:decoration-emerald-300 transition duration-300"
                            >
                                0965 522 1263
                            </a>
                        </div>

                        <div>
                            <p className="text-lg text-white/30 mb-1">Location</p>
                            <div className="text-xl font-medium text-white/80 leading-relaxed">
                                <p className="font-bold text-white">Philippines</p>
                                <p>City of Malolos, Bulacan</p>
                                <p>Purok 1, Riverside</p>
                            </div>
                        </div>
                    </div>
                </div>

                {/* Middle Layout Section: Oversized Background Text Branding */}
                <div className="relative z-0 text-center select-none my-6 pointer-events-none">
                    <h1 className="hidden md:block text-[10rem] md:text-[12rem] lg:text-[15rem] font-bold text-white opacity-[0.03] tracking-tighter leading-none">
                        DANFRED
                    </h1>
                    <h1 className="md:hidden text-7xl font-bold text-white opacity-[0.03] tracking-tighter leading-none py-6">
                        DANFRED <br /> CIERVO
                    </h1>
                </div>

                {/* Bottom Layout Section: Copyright and Social Icons row */}
                <div className="border-t border-white/5 pt-8 flex flex-col sm:flex-row justify-between items-center gap-6">
                    <p className="text-gray-500 text-sm">
                        &copy; 2026 Danfred Ciervo. All rights reserved.
                    </p>

                    {/* Dynamic Social Map Row */}
                    <div className="flex gap-3">
                        {socials.map((social, index) => (
                            <a
                                key={index}
                                href={social.link}
                                aria-label={social.label}
                                className="p-3 bg-[#111111] rounded-xl text-white/40 hover:text-emerald-300 hover:bg-[#161616] border border-white/[0.02] transition-all duration-200 flex items-center justify-center w-11 h-11"
                            >
                                {social.icon}
                            </a>
                        ))}
                    </div>
                </div>

            </div>
        </footer>
    );
};

export default Footer;