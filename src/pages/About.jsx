import project1 from "../images/bank.png";
import project2 from "../images/nort.png";

export const About = () => {
    return(
        <section id="about" className="text-white p-8">
            <h2 className="text-6xl font-bold mb-8">
                About <span className="text-emerald-300">Me</span>
            </h2>
            
            {/* 3-Column Grid Section */}
            <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
                
                {/* Column 1: Background */}
                <div className="border border-white/20 rounded-lg p-6 flex flex-col justify-between">
                    <div>
                        <h3 className="text-2xl font-bold mb-2">01. Background</h3>
                        <p className="text-white/50 mb-6">
                            I'm a passionate full-stack developer with a strong foundation in 
                            Computer Engineering and a love for create innovative web solution.
                            My journey in tech started with a curiosity about how things work,
                            which led me to pursue a career in Web Development.
                        </p>
                    </div>

                    <div className="rounded-lg p-4 border border-white/20 bg-white/5">
                        <code className="text-emerald-200/50">
                            const skills = [ <br/>
                            &nbsp;&nbsp;'JavaScript', <br/>
                            &nbsp;&nbsp;'React', <br/>
                            &nbsp;&nbsp;'Node.js', <br/>
                            &nbsp;&nbsp;'Python', <br/>
                            &nbsp;&nbsp;'C', <br/>
                            &nbsp;&nbsp;'C++' <br/> 
                            ];
                        </code>
                    </div>
                </div>

                {/* Column 2: Expertise */}
                <div className="border border-white/20 rounded-lg p-6 flex flex-col justify-between overflow-hidden">
                    <div className="mb-6">
                        <h3 className="text-2xl font-bold mb-2">02. Expertise</h3>
                        <p className="text-white/50">
                            I specialize in building robust and scalable web application using modern technologies. My expertise spans both front-end and back-end
                            development, allowing me to create seamless, end-to-end solution.
                        </p>
                    </div>
                    
                    {/* Image seamlessly nested at the bottom of the card */}
                    <div className="relative border border-white/10 rounded-lg h-[180px] w-full overflow-hidden self-end">
                        <img
                            src={project1}
                            alt="Project 1"
                            className="absolute inset-0 w-full h-full object-cover"
                        />
                    </div>
                </div>

                {/* Column 3: Skills */}
                <div className="border border-white/20 rounded-lg p-6 flex flex-col justify-between">
                    <div>
                        <h3 className="text-2xl font-bold mb-2">03. Skills</h3>
                        <p className="text-white/50 mb-4">
                           I'm proficient in a wide range of technologies and constantly expanding my skill set to stay at the frontend of web development.
                        </p>
                    </div>
                    
                    <div className="grid grid-cols-1 text-center gap-4">
                        <div className="border border-white/20 rounded-lg p-3 bg-white/5">
                            <h4 className="text-emerald-300 font-medium mb-2">Frontend</h4>
                            <ul className="text-white/50 space-y-1 text-sm">
                                <li>React</li>
                                <li>Tailwind CSS</li>
                                <li>TypeScript</li>
                                <li>Framer Motion</li>
                            </ul>
                        </div>
                        <div className="border border-white/20 rounded-lg p-3 bg-white/5">
                            <h4 className="text-emerald-300 font-medium mb-2">Backend</h4>
                            <ul className="text-white/50 space-y-1 text-sm">
                                <li>Node.js</li>
                                <li>Python</li>
                                <li>PHP</li>
                            </ul>
                        </div>
                    </div>
                </div>
            </div>

            {/* Bottom container layout */}
            <div className="grid grid-cols-1 md:grid-cols-2 gap-8 mt-8">
                <div className="border border-white/20 rounded-lg p-6">
                    <div className="space-y-4">
                        <div>
                            <label className="block text-sm font-medium mb-1">
                                Front-end
                            </label>
                            <div className="w-full bg-white/10 rounded-full h-2">
                                <div className="bg-emerald-300 h-2 rounded-full" style={{ width: "90%" }}></div>
                            </div>
                        </div>
                        <div>
                            <label className="block text-sm font-medium mb-1">
                                Backend
                            </label>
                            <div className="w-full bg-white/10 rounded-full h-2">
                                <div className="bg-emerald-300 h-2 rounded-full" style={{ width: "85%" }}></div>
                            </div>
                        </div>
                        <div>
                            <label className="block text-sm font-medium mb-1">
                                DevOps
                            </label>
                            <div className="w-full bg-white/10 rounded-full h-2">
                                <div className="bg-emerald-300 h-2 rounded-full" style={{ width: "85%" }}></div>
                            </div>
                        </div>
                    </div>
                    
                    <h3 className="text-2xl font-bold mt-4 mb-2">04. Approach</h3>
                    <p className="text-white/50">
                        I believe in writing clean, maintainable code and following best
                        practices. My approach involves understanding clients needs, planning
                        thoroughly, and delivering high-quality solutions on time.
                    </p>
                </div>
                
                {/* Column 4 Showcase: Project 2 Box */}
                <div className="border border-white/20 rounded-lg p-6 flex flex-col justify-between">
                    <div className="relative border border-white/20 rounded-lg h-[200px] w-full overflow-hidden">
                        <img
                            src={project2} 
                            alt="Project 2"
                            className="absolute inset-0 w-full h-full object-cover" 
                        />
                    </div>
                    <div>
                        <h3 className="text-2xl font-bold mb-2">
                            05. Goals
                        </h3>
                        <p className="text-white/50">
                        My goal is to continue growing as a developer, tackling
                        challenging projects, and contributing to the tech community. I'm
                        always excited to learn new technologies and push the boundaries 
                        of what's possible in web development.
                        </p>
                    </div>
                </div>
            </div>
        </section>
    );
};

export default About;