import React, { useEffect } from "react";
import { SiFramer, SiFigma, SiReact, SiNodedotjs } from "react-icons/si";
import { FaLemon } from "react-icons/fa"; 
import { motion, useAnimation } from "framer-motion";
import { useInView } from "react-intersection-observer";

const stackItems = [
    {
        id: 1,
        name: "Framer",
        icon: <SiFramer size={64} />, 
        color: "text-emerald-300",
        delay: 0, // Staggering the floating animation start times
    },
    {
        id: 2,
        name: "Figma",
        icon: <SiFigma size={64} />,
        color: "text-emerald-300",
        delay: 0.2,
    },
    {
        id: 3,
        name: "React",
        icon: <SiReact size={64} />,
        color: "text-emerald-300",
        delay: 0.4,
    },
    {
        id: 4,
        name: "Node.js",
        icon: <SiNodedotjs size={64} />,
        color: "text-emerald-300",
        delay: 0.6,
    },
    {
        id: 5,
        name: "Lemon Squeezy",
        icon: <FaLemon size={64} />,
        color: "text-emerald-300",
        delay: 0.8,
    },
];

export const Stack = () => {
    const controls = useAnimation();
    const [ref, inView] = useInView({
        threshold: 0.1,
    });

    useEffect(() => {
        if (inView) {
            controls.start("visible");
        } else {
            controls.start("hidden");
        }
    }, [controls, inView]);

    // Initial enter animation variants
    const containerVariants = {
        hidden: {},
        visible: {
            transition: {
                staggerChildren: 0.08,
            }
        }
    };

    const itemVariants = {
        hidden: { opacity: 0, y: 25 },
        visible: { opacity: 1, y: 0, transition: { duration: 0.5, ease: "easeOut" } }
    };

    return (
        <section 
            ref={ref} 
            className="py-24 max-w-[1200px] mx-auto text-center bg-black overflow-hidden" 
            id="stack"
        >
            <h2 className="text-5xl md:text-6xl text-white font-bold mb-16 tracking-tight">
                My Stack
            </h2>

            <motion.div 
                className="flex flex-wrap justify-center items-center gap-6 px-4"
                variants={containerVariants}
                initial="hidden"
                animate={controls}
            >
                {stackItems.map((item) => (
                    <motion.div
                        key={item.id}
                        variants={itemVariants}
                        // Infinite gentle floating effect
                        animate={{
                            y: [0, -10, 0],
                        }}
                        transition={{
                            duration: 4,
                            repeat: Infinity,
                            ease: "easeInOut",
                            delay: item.delay, // Prevents them all from moving perfectly in sync
                        }}
                        // Magnetic lift, border glow, and shadow upgrade on mouse hover
                        whileHover={{ 
                            scale: 1.08,
                            y: -15, 
                            borderColor: "rgba(110, 231, 183, 0.3)",
                            boxShadow: "0px 10px 30px rgba(52, 211, 153, 0.15)"
                        }}
                        className="flex flex-col items-center justify-center w-40 h-40 bg-[#161616] rounded-2xl border border-white/[0.03] shadow-lg transition-colors duration-300"
                    >
                        {/* Icon scales up dynamically inside the card on hover */}
                        <motion.div 
                            className={`${item.color} mb-4`}
                            whileHover={{ scale: 1.1 }}
                            transition={{ type: "spring", stiffness: 300, damping: 10 }}
                        >
                            {item.icon}
                        </motion.div>
                        
                        <span className="text-sm text-white/50 font-medium tracking-wide">
                            {item.name}
                        </span>
                    </motion.div>
                ))}
            </motion.div>
        </section>
    );
};

export default Stack;