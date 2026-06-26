import React, { useState } from "react";
import { AiOutlineMenu, AiOutlineClose } from "react-icons/ai";

const navLinks = [
    { title: "About", path: "#about" },
    { title: "Portfolio", path: "#portfolio" },
    { title: "Stack", path: "#stack" },
    { title: "Contact", path: "#contact" },
];

export const Navbar = () => {
    const [nav, setNav] = useState(false);

    const toggleNav = () => {
        setNav(!nav);
    };

    const closeNav = () => {
        setNav(false);
    };

    return (
        <div className="z-50 fixed flex justify-center w-full text-white font-bold">
            
            {/* Desktop Navigation Floating Bar */}
            {/* Fixed: Split justify-centerp-2 into separate valid tailwind classes */}
            <div className="border border-white/20 mt-8 backdrop-blur-3xl rounded-3xl hidden md:flex items-center justify-center p-2 max-w-[400px] mx-auto shadow-lg">
                <ul className="flex flex-row p-2 space-x-8">
                    {navLinks.map((link, index) => (
                        <li key={index}>
                            <a 
                                href={link.path}
                                className="inline-block hover:text-emerald-300 transition-colors duration-300 ease-in-out font-medium tracking-wide text-sm"
                            >
                                {link.title}
                            </a>
                        </li>
                    ))}
                </ul>
            </div>

            {/* Mobile Hamburger Trigger Button */}
            <button 
                onClick={toggleNav}
                aria-label="Toggle Menu"
                className="md:hidden absolute top-5 right-5 border rounded-xl z-50 text-white/70 border-white/20 bg-black/40 backdrop-blur-md p-2 transition-colors hover:text-white"
            >
                {nav ? <AiOutlineClose size={24} /> : <AiOutlineMenu size={24} />}
            </button>

            {/* Mobile Fullscreen Menu Drawer overlay */}
            {/* Fixed: Converted container wrapping string quote paths to true native template backticks */}
            <div
                className={`fixed left-0 top-0 w-full h-screen bg-black/95 backdrop-blur-2xl flex flex-col items-center justify-center gap-8 transform transition-transform duration-300 ease-in-out z-40 ${
                    nav ? "translate-x-0" : "-translate-x-full"
                }`}
            >
                <ul className="flex flex-col items-center justify-center space-y-8 h-full">
                    {navLinks.map((link, index) => (
                        <li key={index}>
                            <a 
                                href={link.path}
                                onClick={closeNav} 
                                className="text-5xl"
                            >
                                {link.title}
                            </a>
                        </li>
                    ))}
                </ul>
            </div>

        </div>
    );
};

export default Navbar;