/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import React from 'react';
import { motion, useScroll, useSpring, useTransform, useMotionValue } from 'motion/react';
import { Github, Linkedin, Mail, ChevronDown, ExternalLink, Code2, Terminal, Cpu, Database, Phone } from 'lucide-react';

// 3D Tilt Card Component
function ProjectCard({ project, fadeUpVariant }: { project: any, fadeUpVariant: any, key?: string }) {
  const x = useMotionValue(0);
  const y = useMotionValue(0);

  const rotateX = useTransform(y, [-200, 200], [10, -10]);
  const rotateY = useTransform(x, [-200, 200], [-10, 10]);

  function handleMouse(event: React.MouseEvent<HTMLDivElement>) {
    const rect = event.currentTarget.getBoundingClientRect();
    x.set(event.clientX - rect.left - rect.width / 2);
    y.set(event.clientY - rect.top - rect.height / 2);
  }

  function handleMouseLeave() {
    x.set(0);
    y.set(0);
  }

  return (
    <motion.div
      variants={fadeUpVariant}
      onMouseMove={handleMouse}
      onMouseLeave={handleMouseLeave}
      style={{ rotateX, rotateY, transformStyle: "preserve-3d", transformPerspective: 1000 }}
      whileHover={{ scale: 1.02, zIndex: 10 }}
      className="group rounded-3xl overflow-hidden bg-zinc-900/50 border border-white/5 hover:border-cyan-500/30 transition-colors relative"
    >
      <div className="aspect-video overflow-hidden relative" style={{ transform: "translateZ(30px)" }}>
        <img
          src={project.image}
          alt={project.title}
          className="w-full h-full object-cover opacity-80 group-hover:opacity-100 group-hover:scale-110 transition-all duration-700"
          referrerPolicy="no-referrer"
        />
        <div className="absolute inset-0 bg-gradient-to-t from-zinc-950 via-zinc-950/20 to-transparent"></div>
      </div>
      <div className="p-8 relative -mt-12" style={{ transform: "translateZ(50px)" }}>
        <h3 className="text-2xl font-display font-bold text-white mb-3 flex items-center justify-between">
          {project.title}
          <motion.a 
            whileHover={{ scale: 1.2, rotate: 15 }}
            href="#" 
            className="text-zinc-500 hover:text-cyan-400 transition-colors"
          >
            <ExternalLink className="w-5 h-5" />
          </motion.a>
        </h3>
        <p className="text-zinc-400 mb-6 line-clamp-2">
          {project.desc}
        </p>
        <div className="flex flex-wrap gap-2">
          {project.tags.map((tag: string) => (
            <span key={tag} className="text-xs font-medium px-3 py-1 rounded-full bg-white/5 text-zinc-300 border border-white/10">
              {tag}
            </span>
          ))}
        </div>
      </div>
    </motion.div>
  );
}

export default function App() {
  const { scrollYProgress } = useScroll();
  const scaleX = useSpring(scrollYProgress, {
    stiffness: 100,
    damping: 30,
    restDelta: 0.001
  });

  const backgroundY = useTransform(scrollYProgress, [0, 1], ["0%", "50%"]);

  const navLinks = [
    { name: 'Home', href: '#home' },
    { name: 'About', href: '#about' },
    { name: 'Skills', href: '#skills' },
    { name: 'Projects', href: '#projects' },
    { name: 'Contact', href: '#contact' },
  ];

  const staggerContainer = {
    hidden: { opacity: 0 },
    show: {
      opacity: 1,
      transition: { staggerChildren: 0.15 }
    }
  };

  const fadeUpVariant = {
    hidden: { opacity: 0, y: 30 },
    show: { opacity: 1, y: 0, transition: { type: "spring", stiffness: 300, damping: 24 } }
  };

  const textTypingVariant = {
    hidden: { opacity: 0, display: "none" },
    show: { opacity: 1, display: "inline-block", transition: { staggerChildren: 0.05 } }
  };

  const letterVariant = {
    hidden: { opacity: 0, y: 20 },
    show: { opacity: 1, y: 0, transition: { type: "spring", stiffness: 300, damping: 24 } }
  };

  const titleText = "Hi, I'm Shaurya.";

  return (
    <div className="min-h-screen bg-zinc-950 text-zinc-50 font-sans selection:bg-cyan-500/30 relative overflow-hidden">
      {/* Scroll Progress Bar */}
      <motion.div
        className="fixed top-0 left-0 right-0 h-1 bg-cyan-400 origin-left z-[60]"
        style={{ scaleX }}
      />

      {/* Global Parallax Background Grid */}
      <motion.div 
        className="fixed inset-0 z-0 pointer-events-none opacity-[0.03]"
        style={{ 
          backgroundImage: 'linear-gradient(to right, #ffffff 1px, transparent 1px), linear-gradient(to bottom, #ffffff 1px, transparent 1px)',
          backgroundSize: '4rem 4rem',
          y: backgroundY
        }}
      />

      {/* Navigation */}
      <motion.nav 
        initial={{ y: -100 }}
        animate={{ y: 0 }}
        transition={{ type: "spring", stiffness: 300, damping: 30 }}
        className="fixed top-0 w-full z-50 bg-zinc-950/80 backdrop-blur-md border-b border-white/5"
      >
        <div className="max-w-7xl mx-auto px-6 h-20 flex items-center justify-between">
          <motion.a 
            href="#home" 
            className="text-xl font-display font-bold tracking-tighter text-white"
            whileHover={{ scale: 1.05 }}
            whileTap={{ scale: 0.95 }}
          >
            Shaurya<span className="text-cyan-400">.</span>
          </motion.a>
          <div className="hidden md:flex gap-8">
            {navLinks.map((link, i) => (
              <motion.a
                key={link.name}
                href={link.href}
                initial={{ opacity: 0, y: -20 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ delay: i * 0.1 + 0.3 }}
                whileHover={{ y: -2, color: '#22d3ee' }}
                className="text-sm font-medium text-zinc-400 transition-colors relative group"
              >
                {link.name}
                <span className="absolute -bottom-1 left-0 w-0 h-[2px] bg-cyan-400 transition-all duration-300 group-hover:w-full"></span>
              </motion.a>
            ))}
          </div>
          <motion.a
            href="#contact"
            whileHover={{ scale: 1.05, backgroundColor: "rgba(34, 211, 238, 0.1)" }}
            whileTap={{ scale: 0.95 }}
            className="md:hidden text-sm font-medium text-cyan-400 border border-cyan-400/30 px-4 py-2 rounded-full"
          >
            Say Hi
          </motion.a>
        </div>
      </motion.nav>

      <main className="relative z-10">
        {/* Hero Section */}
        <section
          id="home"
          className="min-h-screen flex items-center justify-center pt-20 relative"
        >
          {/* Background Glow */}
          <motion.div 
            animate={{ 
              scale: [1, 1.2, 1],
              opacity: [0.15, 0.3, 0.15],
              rotate: [0, 90, 0]
            }}
            transition={{ duration: 15, repeat: Infinity, ease: "easeInOut" }}
            className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[600px] h-[600px] bg-cyan-500/20 rounded-full blur-[120px] pointer-events-none" 
          />
          
          <div className="max-w-7xl mx-auto px-6 grid lg:grid-cols-2 gap-12 items-center relative z-10">
            <motion.div
              variants={staggerContainer}
              initial="hidden"
              animate="show"
            >
              <motion.div variants={fadeUpVariant} className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-white/5 border border-white/10 text-cyan-400 text-sm font-medium mb-6">
                <span className="relative flex h-2 w-2">
                  <span className="animate-ping absolute inline-flex h-full w-full rounded-full bg-cyan-400 opacity-75"></span>
                  <span className="relative inline-flex rounded-full h-2 w-2 bg-cyan-500"></span>
                </span>
                First-Year Student
              </motion.div>
              
              <motion.h1 className="text-5xl md:text-7xl font-display font-bold tracking-tight mb-6 leading-tight flex flex-wrap gap-x-3">
                <motion.span variants={textTypingVariant} initial="hidden" animate="show">
                  {titleText.split('').map((char, index) => (
                    <motion.span key={index} variants={letterVariant} className={char === 'S' || char === 'h' || char === 'a' || char === 'u' || char === 'r' || char === 'y' || char === 'a' && index > 6 ? "text-transparent bg-clip-text bg-gradient-to-r from-cyan-400 to-blue-500" : ""}>
                      {char}
                    </motion.span>
                  ))}
                </motion.span>
                <motion.span variants={fadeUpVariant} className="block w-full mt-2">
                  I build things.
                </motion.span>
              </motion.h1>

              <motion.p variants={fadeUpVariant} className="text-lg text-zinc-400 max-w-xl mb-8 leading-relaxed">
                I'm a first-year college student passionate about software engineering, design, and creating impactful digital experiences. Always learning, always building.
              </motion.p>
              <motion.div variants={fadeUpVariant} className="flex items-center gap-4">
                <motion.a
                  whileHover={{ scale: 1.05, boxShadow: "0 0 20px rgba(34, 211, 238, 0.4)" }}
                  whileTap={{ scale: 0.95 }}
                  href="#projects"
                  className="px-6 py-3 bg-cyan-500 text-zinc-950 font-semibold rounded-full transition-colors relative overflow-hidden group"
                >
                  <span className="relative z-10">View My Work</span>
                  <span className="absolute inset-0 bg-white/20 translate-y-full group-hover:translate-y-0 transition-transform duration-300"></span>
                </motion.a>
                <motion.a
                  whileHover={{ scale: 1.05, backgroundColor: "rgba(255,255,255,0.1)" }}
                  whileTap={{ scale: 0.95 }}
                  href="#contact"
                  className="px-6 py-3 bg-white/5 text-white font-medium rounded-full border border-white/10 transition-colors"
                >
                  Contact Me
                </motion.a>
              </motion.div>
            </motion.div>
            
            <motion.div
              initial={{ opacity: 0, scale: 0.8, rotate: -5 }}
              animate={{ opacity: 1, scale: 1, rotate: 0 }}
              transition={{ duration: 1, type: "spring", delay: 0.5 }}
              className="relative hidden lg:block"
            >
              <motion.div 
                animate={{ y: [-15, 15, -15], rotate: [-2, 2, -2] }}
                transition={{ duration: 6, repeat: Infinity, ease: "easeInOut" }}
                className="aspect-square rounded-full overflow-hidden border border-white/10 bg-zinc-900 relative shadow-[0_0_50px_rgba(34,211,238,0.15)]"
              >
                <img
                  src="https://images.unsplash.com/photo-1517694712202-14dd9538aa97?q=80&w=1000&auto=format&fit=crop"
                  alt="Coding workspace"
                  className="w-full h-full object-cover opacity-60 mix-blend-luminosity hover:mix-blend-normal transition-all duration-700 hover:scale-110"
                  referrerPolicy="no-referrer"
                />
                <div className="absolute inset-0 bg-gradient-to-tr from-cyan-500/20 to-transparent mix-blend-overlay pointer-events-none"></div>
              </motion.div>
              
              {/* Floating decorative elements */}
              <motion.div 
                animate={{ y: [0, -20, 0], x: [0, 10, 0], rotate: [0, 45, 0] }}
                transition={{ duration: 5, repeat: Infinity, ease: "easeInOut", delay: 1 }}
                className="absolute -top-10 -right-10 w-20 h-20 bg-blue-500/20 rounded-2xl blur-xl"
              />
              <motion.div 
                animate={{ y: [0, 20, 0], x: [0, -10, 0], rotate: [0, -45, 0] }}
                transition={{ duration: 7, repeat: Infinity, ease: "easeInOut", delay: 2 }}
                className="absolute -bottom-10 -left-10 w-32 h-32 bg-cyan-500/20 rounded-full blur-xl"
              />
            </motion.div>
          </div>

          <motion.div 
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            transition={{ delay: 1.5, duration: 1 }}
            className="absolute bottom-10 left-1/2 -translate-x-1/2"
          >
            <motion.a 
              animate={{ y: [0, 10, 0] }}
              transition={{ duration: 2, repeat: Infinity, ease: "easeInOut" }}
              href="#about" 
              className="block text-zinc-500 hover:text-cyan-400 transition-colors"
            >
              <ChevronDown className="w-6 h-6" />
            </motion.a>
          </motion.div>
        </section>

        {/* About Section */}
        <section id="about" className="py-32 relative">
          <div className="max-w-7xl mx-auto px-6">
            <motion.div
              variants={staggerContainer}
              initial="hidden"
              whileInView="show"
              viewport={{ once: true, margin: "-100px" }}
              className="max-w-3xl"
            >
              <motion.h2 variants={fadeUpVariant} className="text-3xl md:text-4xl font-display font-bold mb-8 flex items-center gap-4">
                About <span className="text-cyan-400">Me</span>
                <motion.div 
                  initial={{ width: 0 }}
                  whileInView={{ width: 100 }}
                  transition={{ duration: 1, delay: 0.5 }}
                  className="h-[2px] bg-gradient-to-r from-cyan-400 to-transparent"
                />
              </motion.h2>
              <div className="space-y-6 text-lg text-zinc-400 leading-relaxed">
                <motion.p variants={fadeUpVariant} className="hover:text-zinc-300 transition-colors">
                  I'm currently in my first year of college, diving deep into the world of computer science and software development. My journey started with a simple curiosity about how things work on the internet, and it quickly evolved into a passion for building them myself.
                </motion.p>
                <motion.p variants={fadeUpVariant} className="hover:text-zinc-300 transition-colors">
                  When I'm not studying for my classes, you can find me tinkering with new frameworks, participating in hackathons, or trying to solve complex problems with elegant code. I believe that the best way to learn is by doing.
                </motion.p>
                <motion.p variants={fadeUpVariant} className="hover:text-zinc-300 transition-colors">
                  My goal is to bridge the gap between design and engineering, creating applications that are not only functional but also intuitive and beautiful.
                </motion.p>
              </div>
            </motion.div>
          </div>
        </section>

        {/* Skills Section */}
        <section id="skills" className="py-32 bg-zinc-900/50 border-y border-white/5 relative overflow-hidden">
          {/* Animated Background Elements */}
          <motion.div 
            animate={{ x: ["-100%", "100%"] }}
            transition={{ duration: 20, repeat: Infinity, ease: "linear" }}
            className="absolute top-10 left-0 w-full h-[1px] bg-gradient-to-r from-transparent via-cyan-500/20 to-transparent"
          />
          <motion.div 
            animate={{ x: ["100%", "-100%"] }}
            transition={{ duration: 25, repeat: Infinity, ease: "linear" }}
            className="absolute bottom-10 left-0 w-full h-[1px] bg-gradient-to-r from-transparent via-blue-500/20 to-transparent"
          />

          <div className="max-w-7xl mx-auto px-6 relative z-10">
            <motion.div
              variants={staggerContainer}
              initial="hidden"
              whileInView="show"
              viewport={{ once: true, margin: "-100px" }}
            >
              <motion.h2 variants={fadeUpVariant} className="text-3xl md:text-4xl font-display font-bold mb-12 text-center">
                What I <span className="text-cyan-400">Know</span>
              </motion.h2>
              
              <div className="grid grid-cols-2 md:grid-cols-4 gap-6">
                {[
                  { name: 'Frontend Dev', icon: <Code2 className="w-6 h-6" />, desc: 'React, HTML, CSS' },
                  { name: 'Backend Basics', icon: <Terminal className="w-6 h-6" />, desc: 'Node.js, Express' },
                  { name: 'Languages', icon: <Cpu className="w-6 h-6" />, desc: 'JavaScript, Python, C++' },
                  { name: 'Databases', icon: <Database className="w-6 h-6" />, desc: 'SQL, MongoDB' },
                ].map((skill, i) => (
                  <motion.div
                    key={skill.name}
                    variants={fadeUpVariant}
                    whileHover={{ y: -10, scale: 1.05, borderColor: "rgba(34, 211, 238, 0.5)", boxShadow: "0 10px 30px -10px rgba(34, 211, 238, 0.2)" }}
                    className="p-6 rounded-2xl bg-zinc-950 border border-white/5 transition-all duration-300 group cursor-default relative overflow-hidden"
                  >
                    <div className="absolute inset-0 bg-gradient-to-br from-cyan-500/5 to-transparent opacity-0 group-hover:opacity-100 transition-opacity duration-300"></div>
                    <motion.div 
                      whileHover={{ rotate: 360, scale: 1.2 }}
                      transition={{ duration: 0.5, type: "spring" }}
                      className="w-12 h-12 rounded-full bg-cyan-500/10 flex items-center justify-center text-cyan-400 mb-4 relative z-10"
                    >
                      {skill.icon}
                    </motion.div>
                    <h3 className="text-lg font-semibold text-white mb-2 relative z-10">{skill.name}</h3>
                    <p className="text-sm text-zinc-500 relative z-10">{skill.desc}</p>
                  </motion.div>
                ))}
              </div>
            </motion.div>
          </div>
        </section>

        {/* Projects Section */}
        <section id="projects" className="py-32 relative">
          <div className="max-w-7xl mx-auto px-6">
            <motion.div
              variants={staggerContainer}
              initial="hidden"
              whileInView="show"
              viewport={{ once: true, margin: "-100px" }}
              className="mb-16"
            >
              <motion.h2 variants={fadeUpVariant} className="text-3xl md:text-4xl font-display font-bold mb-4 flex items-center gap-4">
                Featured <span className="text-cyan-400">Projects</span>
                <motion.div 
                  initial={{ width: 0 }}
                  whileInView={{ width: 100 }}
                  transition={{ duration: 1, delay: 0.5 }}
                  className="h-[2px] bg-gradient-to-r from-cyan-400 to-transparent"
                />
              </motion.h2>
              <motion.p variants={fadeUpVariant} className="text-zinc-400 max-w-2xl">
                A selection of things I've built during my first year. From simple scripts to full-stack web applications.
              </motion.p>
            </motion.div>

            <motion.div 
              variants={staggerContainer}
              initial="hidden"
              whileInView="show"
              viewport={{ once: true, margin: "-100px" }}
              className="grid md:grid-cols-2 gap-8 perspective-1000"
            >
              {[
                {
                  title: 'StudySync',
                  desc: 'A collaborative study planner for college students to organize assignments and track progress.',
                  tags: ['React', 'Tailwind', 'Firebase'],
                  image: 'https://images.unsplash.com/photo-1434030216411-0b793f4b4173?q=80&w=1000&auto=format&fit=crop'
                },
                {
                  title: 'Weather CLI',
                  desc: 'A fast and beautiful command-line tool to check the weather, built to learn API integrations.',
                  tags: ['Node.js', 'REST API', 'Chalk'],
                  image: 'https://images.unsplash.com/photo-1555066931-4365d14bab8c?q=80&w=1000&auto=format&fit=crop'
                }
              ].map((project) => (
                <ProjectCard key={project.title} project={project} fadeUpVariant={fadeUpVariant} />
              ))}
            </motion.div>
          </div>
        </section>

        {/* Contact Section */}
        <section id="contact" className="py-32 bg-zinc-900/50 border-t border-white/5 relative overflow-hidden">
          <motion.div 
            animate={{ 
              scale: [1, 1.1, 1],
              opacity: [0.1, 0.2, 0.1],
            }}
            transition={{ duration: 10, repeat: Infinity, ease: "easeInOut" }}
            className="absolute bottom-0 left-1/2 -translate-x-1/2 w-[800px] h-[400px] bg-cyan-500/10 rounded-full blur-[120px] pointer-events-none" 
          />
          
          <div className="max-w-3xl mx-auto px-6 text-center relative z-10">
            <motion.div
              variants={staggerContainer}
              initial="hidden"
              whileInView="show"
              viewport={{ once: true, margin: "-100px" }}
            >
              <motion.h2 variants={fadeUpVariant} className="text-4xl md:text-5xl font-display font-bold mb-6">
                Let's <span className="text-cyan-400">Connect</span>
              </motion.h2>
              <motion.p variants={fadeUpVariant} className="text-lg text-zinc-400 mb-10">
                I'm currently looking for new opportunities, internships, and people to collaborate with. Whether you have a question or just want to say hi, I'll try my best to get back to you!
              </motion.p>
              
              <motion.div variants={fadeUpVariant} className="flex flex-col md:flex-row items-center justify-center gap-6 md:gap-12 mb-12">
                <motion.a 
                  whileHover={{ scale: 1.05, y: -2 }}
                  href="mailto:shaurya@gmail.com" 
                  className="flex items-center gap-3 text-lg font-medium text-zinc-300 hover:text-cyan-400 transition-colors group"
                >
                  <div className="p-3 rounded-full bg-white/5 border border-white/10 text-cyan-400 group-hover:bg-cyan-400/10 group-hover:border-cyan-400/50 transition-all">
                    <Mail className="w-5 h-5" />
                  </div>
                  shaurya@gmail.com
                </motion.a>
                
                <motion.a 
                  whileHover={{ scale: 1.05, y: -2 }}
                  href="tel:7977089902" 
                  className="flex items-center gap-3 text-lg font-medium text-zinc-300 hover:text-cyan-400 transition-colors group"
                >
                  <div className="p-3 rounded-full bg-white/5 border border-white/10 text-cyan-400 group-hover:bg-cyan-400/10 group-hover:border-cyan-400/50 transition-all">
                    <Phone className="w-5 h-5" />
                  </div>
                  7977089902
                </motion.a>
              </motion.div>

              <motion.div variants={fadeUpVariant} className="flex items-center justify-center gap-6 mb-16">
                <motion.a 
                  whileHover={{ scale: 1.1, y: -5, rotate: 5 }}
                  whileTap={{ scale: 0.9 }}
                  href="https://github.com" target="_blank" rel="noreferrer" 
                  className="p-4 rounded-full bg-white/5 border border-white/10 text-zinc-300 hover:text-cyan-400 hover:border-cyan-400/50 hover:bg-cyan-400/10 transition-colors"
                >
                  <Github className="w-6 h-6" />
                </motion.a>
                <motion.a 
                  whileHover={{ scale: 1.1, y: -5, rotate: -5 }}
                  whileTap={{ scale: 0.9 }}
                  href="https://linkedin.com" target="_blank" rel="noreferrer" 
                  className="p-4 rounded-full bg-white/5 border border-white/10 text-zinc-300 hover:text-cyan-400 hover:border-cyan-400/50 hover:bg-cyan-400/10 transition-colors"
                >
                  <Linkedin className="w-6 h-6" />
                </motion.a>
              </motion.div>
              
              <motion.a
                variants={fadeUpVariant}
                whileHover={{ scale: 1.05, boxShadow: "0 0 30px rgba(34, 211, 238, 0.5)" }}
                whileTap={{ scale: 0.95 }}
                href="mailto:shaurya@gmail.com"
                className="inline-flex items-center justify-center px-8 py-4 text-sm font-bold uppercase tracking-widest text-zinc-950 bg-cyan-400 rounded-full hover:bg-cyan-300 transition-colors relative overflow-hidden group"
              >
                <span className="relative z-10">Say Hello</span>
                <span className="absolute inset-0 bg-white/20 translate-y-full group-hover:translate-y-0 transition-transform duration-300"></span>
              </motion.a>
            </motion.div>
          </div>
        </section>
      </main>

      {/* Footer */}
      <footer className="py-8 text-center border-t border-white/5 bg-zinc-950 relative z-10">
        <p className="text-sm text-zinc-600">
          © {new Date().getFullYear()} Shaurya. Built with React & Tailwind.
        </p>
      </footer>
    </div>
  );
}
