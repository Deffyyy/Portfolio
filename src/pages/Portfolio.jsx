import { motion, AnimatePresence } from "framer-motion";
import { useState } from "react";
import project1 from "../images/bank.png";
import project2 from "../images/nort.png";
import { FaGithub } from "react-icons/fa"; 
import { HiOutlineExternalLink } from "react-icons/hi"; 
import { FiChevronDown } from "react-icons/fi"; 

export const Portfolio = () => {
    const [expandedIndex, setExpandedIndex] = useState(null);

    const projects = [
        {
            id: 1,
            num: "01",
            title: "Banking Application",
            description: "A secure fullstack web application designed to manage transaction histories and account balances seamlessly.",
            image: project1,
            gitLink: "#",
            liveLink: "#",
            tags: ["React", "Tailwind", "Node.js"]
        },
        {
            id: 2,
            num: "02",
            title: "Nort Portal Layout",
            description: "An interactive, highly optimized dashboard management interface providing top-tier user analytics.",
            image: project2,
            gitLink: "#",
            liveLink: "#",
            tags: ["React", "TypeScript", "Tailwind"]
        },
    ];

    return (
        <section id="portfolio" className="text-white py-24 bg-[#080808]">
            <div className="max-w-4xl mx-auto px-4">
                
                {/* Section Title */}
                <h2 className="text-3xl font-bold text-center mb-12">
                    Selected <span className="text-emerald-400">Projects</span>
                </h2>

                {/* Accordion Container */}
                <div 
                    className="space-y-4"
                    onMouseLeave={() => setExpandedIndex(null)} // Optional: Closes the item when your mouse leaves the entire area
                >
                    {projects.map((project, index) => {
                        const isOpen = expandedIndex === index;
                        
                        return (
                            <div 
                                key={project.id} 
                                className="border border-white/5 rounded-lg bg-[#111111] overflow-hidden transition-colors duration-200"
                                onMouseEnter={() => setExpandedIndex(index)} // Opens instantly on hover
                            >
                                {/* Accordion Header */}
                                <div className="w-full flex items-center justify-between p-5 text-left font-medium bg-transparent">
                                    <span className="text-base tracking-wide text-white/90">
                                        {project.title}
                                    </span>
                                    
                                    <div className="flex items-center gap-3 text-emerald-400 text-sm font-mono">
                                        <span>{project.num}</span>
                                        <motion.div
                                            animate={{ rotate: isOpen ? 180 : 0 }}
                                            transition={{ duration: 0.2 }}
                                            className="text-white/40"
                                        >
                                            <FiChevronDown size={18} />
                                        </motion.div>
                                    </div>
                                </div>

                                {/* Accordion Body Content */}
                                <AnimatePresence initial={false}>
                                    {isOpen && (
                                        <motion.div
                                            initial={{ height: 0, opacity: 0 }}
                                            animate={{ height: "auto", opacity: 1 }}
                                            exit={{ height: 0, opacity: 0 }}
                                            transition={{ duration: 0.25, ease: "easeInOut" }}
                                        >
                                            <div className="p-6 pt-0 border-t border-white/5 grid grid-cols-1 md:grid-cols-2 gap-6 bg-black/20">
                                                
                                                {/* Left side: Info */}
                                                <div className="flex flex-col justify-between pt-4">
                                                    <div>
                                                        <p className="text-white/60 text-sm leading-relaxed mb-4">
                                                            {project.description}
                                                        </p>
                                                        <div className="flex flex-wrap gap-2 mb-6">
                                                            {project.tags.map((tag, idx) => (
                                                                <span key={idx} className="text-[11px] bg-emerald-500/10 text-emerald-400 border border-emerald-500/10 px-2.5 py-0.5 rounded-full">
                                                                    {tag}
                                                                </span>
                                                            ))}
                                                        </div>
                                                    </div>

                                                    {/* Links */}
                                                    <div className="flex gap-4 items-center">
                                                        <a 
                                                            href={project.gitLink} 
                                                            className="text-white/40 hover:text-white transition-colors text-lg"
                                                            aria-label="GitHub"
                                                        >
                                                            <FaGithub />
                                                        </a>
                                                        <a 
                                                            href={project.liveLink} 
                                                            className="text-white/40 hover:text-emerald-400 transition-colors flex items-center gap-1 text-xs font-medium"
                                                        >
                                                            Live Demo <HiOutlineExternalLink />
                                                        </a>
                                                    </div>
                                                </div>

                                                {/* Right side: Preview Image */}
                                                <div className="relative h-44 rounded-xl overflow-hidden border border-white/10 bg-black/40 mt-4 md:mt-0">
                                                    <img 
                                                        src={project.image} 
                                                        alt={project.title} 
                                                        className="w-full h-full object-cover"
                                                    />
                                                </div>

                                            </div>
                                        </motion.div>
                                    )}
                                </AnimatePresence>
                            </div>
                        );
                    })}
                </div>

            </div>
        </section>
    );
};

export default Portfolio;