import { ArrowRight, Award, ExternalLink, Github, Instagram, Linkedin, Menu, X, Youtube, Zap } from 'lucide-react';
import { useEffect, useState } from 'react';

export default function Portfolio() {
  const [isMenuOpen, setIsMenuOpen] = useState(false);
  const [scrollY, setScrollY] = useState(0);
  const [formData, setFormData] = useState({ name: '', email: '', message: '' });
  const [activeTab, setActiveTab] = useState('all');

  useEffect(() => {
    const handleScroll = () => setScrollY(window.scrollY);
    window.addEventListener('scroll', handleScroll);
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  const scrollToSection = (id) => {
    const element = document.getElementById(id);
    element?.scrollIntoView({ behavior: 'smooth' });
    setIsMenuOpen(false);
  };

  const handleFormChange = (e) => {
    setFormData({ ...formData, [e.target.name]: e.target.value });
  };

  const handleFormSubmit = (e) => {
    e.preventDefault();
    const mailtoLink = `mailto:rimakalita345@gmail.com?subject=Portfolio Contact&body=${encodeURIComponent(
      `Name: ${formData.name}\nEmail: ${formData.email}\n\n${formData.message}`
    )}`;
    window.location.href = mailtoLink;
    setFormData({ name: '', email: '', message: '' });
  };

  const projects = [
    {
      id: 1,
      title: 'JobConnect',
      subtitle: 'Distributed Job Recommendation System',
      description: 'Engineered a distributed recommendation algorithm matching 500+ concurrent jobs with 87% accuracy using weighted scoring. Optimized MongoDB queries to sub-100ms response times.',
      tech: ['Node.js', 'MongoDB', 'Socket.io', 'JWT', 'Distributed Systems'],
      features: [
        'Real-time Socket.io system managing 100+ concurrent connections',
        'Sub-100ms response times with optimized indexing',
        'High-volume concurrent request handling',
        '87% accuracy recommendation algorithm',
      ],
      metrics: '500+ Jobs | 100+ Concurrent Users | 87% Accuracy',
      github: 'https://github.com/Rima-Kalita',
      color: 'from-blue-500 to-cyan-500',
      icon: '🔗',
    },
    {
      id: 2,
      title: 'DesignVault',
      subtitle: 'Designer Marketplace Platform',
      description: 'Built a scalable marketplace connecting 50+ service providers with 200+ clients. Integrated Stripe payment processing with secure escrow system and real-time messaging.',
      tech: ['React.js', 'Node.js', 'MongoDB', 'Stripe', 'Socket.io'],
      features: [
        'Stripe payment processing with webhook verification',
        'Real-time messaging with Socket.io',
        '98/100 Lighthouse performance score',
        'Secure escrow system for transactions',
      ],
      metrics: '50+ Providers | 200+ Clients | 98/100 Performance',
      github: 'https://github.com/Rima-Kalita',
      color: 'from-purple-500 to-pink-500',
      icon: '🎨',
    },
    {
      id: 3,
      title: 'ParkEase',
      subtitle: 'Smart Parking Real-Time System',
      description: 'Developed a real-time parking system with instant availability updates, responsive architecture, and optimized space allocation algorithms.',
      tech: ['HTML', 'CSS', 'JavaScript', 'Node.js', 'Real-time Updates'],
      features: [
        'Real-time parking availability updates',
        'Optimized space allocation algorithms',
        'Responsive architecture design',
        'Instant search efficiency',
      ],
      metrics: 'Real-time Updates | Optimized Search | Responsive Design',
      github: 'https://github.com/Rima-Kalita',
      color: 'from-green-500 to-emerald-500',
      icon: '🅿️',
    },
  ];

  const skills = {
    'Languages': ['Java', 'JavaScript', 'C++', 'Python', 'SQL', 'HTML/CSS'],
    'Frontend': ['React.js', 'Vite', 'Tailwind CSS', 'Socket.io (Client)', 'Responsive Design'],
    'Backend': ['Node.js', 'Express.js', 'MongoDB', 'Socket.io (Server)', 'JWT Authentication', 'Stripe API'],
    'Core Competencies': ['Data Structures', 'Algorithms', 'Distributed Systems', 'System Design', 'Database Optimization', 'Performance Tuning'],
    'Tools & Platforms': ['Git', 'GitHub', 'VS Code', 'MongoDB Atlas', 'Vercel', 'Railway', 'Postman'],
  };

  const experience = [
    {
      role: 'Placement Coordinator',
      company: 'C-DAC, Noida',
      period: 'Jan 2025 - Present',
      type: 'Current Role',
      highlights: [
        'Engineered data management system for 140+ students',
        'Optimized workflows reducing manual effort by 45%',
        'Coordinated with 5+ companies achieving 92% efficiency',
        'Zero data integrity issues maintained',
      ],
    },
    {
      role: 'Web Developer Intern',
      company: 'Assam Power Distribution Company Limited',
      period: 'Aug 2023 - Nov 2023',
      type: 'Professional',
      highlights: [
        'Architected Meter Reading Management System',
        'Improved efficiency by 60% through optimization',
        'Reduced SQL query execution time by 35%',
        'Supported thousands of daily transactions',
      ],
    },
    {
      role: 'Freelance Full-Stack Developer',
      company: 'Self-Employed',
      period: '2024 - 2025',
      type: 'Freelance',
      highlights: [
        'Designed professional logos and brand systems',
        'Developed responsive websites for 5+ clients',
        'Integrated design mockups with full-stack implementation',
        'Worked as Graphic Designer for multiple industries',
      ],
    },
  ];

  const stats = [
    { label: 'Projects Built', value: '3+', icon: '🚀' },
    { label: 'Clients Satisfied', value: '5+', icon: '😊' },
    { label: '1st Year CGPA', value: '8.24', icon: '📚' },
    { label: 'Concurrent Users', value: '500+', icon: '👥' },
  ];

  const certifications = [
    { title: '3rd Place - CTF Hackathon', org: 'C-DAC & IIT Roorkee', date: 'Jan 2026', category: 'Network Security' },
    { title: 'HackerRank SQL Certification', org: 'HackerRank', date: '2024', category: 'Database Optimization' },
  ];

  const socials = [
    { icon: Youtube, label: 'YouTube', link: 'https://youtube.com/@unscripted_with_rim', handle: 'Unscripted_with_Rim' },
    { icon: Instagram, label: 'Instagram', link: 'https://instagram.com/kalopsia.rim_', handle: '@kalopsia.rim_' },
    { icon: Github, label: 'GitHub', link: 'https://github.com/Rima-Kalita', handle: 'Rima-Kalita' },
    { icon: Linkedin, label: 'LinkedIn', link: 'https://linkedin.com/in/rima-kalita-241414221', handle: 'rima-kalita' },
  ];

  return (
    <div className="bg-gradient-to-br from-slate-950 via-slate-900 to-black text-slate-100 min-h-screen overflow-hidden">
      {/* Animated Background */}
      <div className="fixed inset-0 overflow-hidden pointer-events-none">
        <div className="absolute top-0 left-1/4 w-96 h-96 bg-blue-500/20 rounded-full mix-blend-screen filter blur-3xl animate-pulse"></div>
        <div className="absolute bottom-0 right-1/4 w-96 h-96 bg-purple-500/20 rounded-full mix-blend-screen filter blur-3xl animate-pulse" style={{ animationDelay: '2s' }}></div>
        <div className="absolute top-1/2 right-0 w-96 h-96 bg-cyan-500/20 rounded-full mix-blend-screen filter blur-3xl animate-pulse" style={{ animationDelay: '4s' }}></div>
      </div>

      {/* Navigation */}
      <nav className="fixed top-0 w-full z-50 backdrop-blur-md bg-slate-950/80 border-b border-slate-800/50">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="flex justify-between items-center h-16">
            <div className="relative">
              <div className="text-2xl bg-gradient-to-r from-blue-400 via-purple-500 to-pink-500 bg-clip-text text-transparent font-black">RK</div>
              <div className="absolute -bottom-1 left-0 w-full h-1 bg-gradient-to-r from-blue-400 to-purple-500 rounded-full scale-x-75"></div>
            </div>

            {/* Desktop Menu */}
            <div className="hidden md:flex gap-8">
              {['home', 'about', 'projects', 'skills', 'experience', 'contact'].map((item) => (
                <button
                  key={item}
                  onClick={() => scrollToSection(item)}
                  className="capitalize text-slate-300 hover:text-blue-400 transition-all duration-300 text-sm font-semibold relative group"
                >
                  {item}
                  <span className="absolute bottom-0 left-0 w-0 h-0.5 bg-gradient-to-r from-blue-400 to-purple-500 group-hover:w-full transition-all duration-300"></span>
                </button>
              ))}
            </div>

            {/* Mobile Menu Button */}
            <button className="md:hidden" onClick={() => setIsMenuOpen(!isMenuOpen)}>
              {isMenuOpen ? <X size={24} /> : <Menu size={24} />}
            </button>
          </div>

          {/* Mobile Menu */}
          {isMenuOpen && (
            <div className="md:hidden pb-4 border-t border-slate-800 space-y-2">
              {['home', 'about', 'projects', 'skills', 'experience', 'contact'].map((item) => (
                <button
                  key={item}
                  onClick={() => scrollToSection(item)}
                  className="block w-full text-left capitalize py-2 px-2 text-slate-300 hover:text-blue-400 hover:bg-blue-500/10 rounded-lg transition-all duration-300 text-sm font-medium"
                >
                  {item}
                </button>
              ))}
            </div>
          )}
        </div>
      </nav>

      {/* Hero Section */}
      <section id="home" className="relative max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 pt-32 pb-20">
        <div className="grid lg:grid-cols-2 gap-12 items-center">
          {/* Left Content */}
          <div className="space-y-8">
            {/* Animated Badge */}
            <div className="inline-block">
              <div className="bg-blue-500/20 border border-blue-500/50 rounded-full px-4 py-2 flex items-center gap-2 backdrop-blur-sm">
                <span className="w-2 h-2 bg-blue-400 rounded-full animate-pulse"></span>
                <span className="text-sm text-blue-300 font-medium">2nd Year MCA @ C-DAC Noida • SDE1 Ready</span>
              </div>
            </div>

            {/* Main Heading */}
            <div className="space-y-4">
              <h1 className="text-6xl md:text-7xl font-black leading-tight">
                <span className="bg-gradient-to-r from-blue-400 via-purple-500 to-pink-500 bg-clip-text text-transparent">
                  Full Stack
                </span>
                <br />
                <span className="text-white">Developer</span>
              </h1>
              <p className="text-xl text-slate-400 leading-relaxed max-w-lg">
                Building scalable systems with MERN stack. Passionate about distributed systems, real-time applications, and interview prep. Creator of "Unscripted with Rim".
              </p>
            </div>

            {/* Stats Row */}
            <div className="grid grid-cols-2 gap-4 max-w-md">
              {stats.map((stat, idx) => (
                <div key={idx} className="bg-gradient-to-br from-slate-800/50 to-slate-700/50 border border-slate-700/50 rounded-xl p-4 backdrop-blur-sm hover:border-blue-500/50 transition-all duration-300">
                  <div className="text-3xl font-bold mb-1">{stat.value}</div>
                  <div className="text-xs text-slate-400 font-medium">{stat.label}</div>
                </div>
              ))}
            </div>

            {/* CTA Buttons */}
            <div className="flex flex-wrap gap-4 pt-4">
              <button
                onClick={() => scrollToSection('projects')}
                className="group bg-gradient-to-r from-blue-500 to-purple-600 hover:from-blue-600 hover:to-purple-700 px-8 py-3 rounded-lg font-semibold transition-all duration-300 flex items-center gap-2 shadow-lg hover:shadow-blue-500/50"
              >
                View Projects
                <ArrowRight size={18} className="group-hover:translate-x-1 transition-transform" />
              </button>
              <button
                onClick={() => scrollToSection('contact')}
                className="border-2 border-blue-500/50 text-blue-300 hover:bg-blue-500/10 px-8 py-3 rounded-lg font-semibold transition-all duration-300"
              >
                Get in Touch
              </button>
            </div>

            {/* Social Links */}
            <div className="flex gap-4 pt-4">
              {socials.map((social, idx) => {
                const Icon = social.icon;
                return (
                  <a
                    key={idx}
                    href={social.link}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="group w-12 h-12 bg-gradient-to-br from-slate-800/50 to-slate-700/50 border border-slate-700/50 rounded-lg flex items-center justify-center hover:border-blue-500/50 hover:from-blue-500/20 transition-all duration-300"
                    title={social.label}
                  >
                    <Icon size={20} className="text-slate-400 group-hover:text-blue-400 transition-colors" />
                  </a>
                );
              })}
            </div>
          </div>

          {/* Right Side - 3D Visual */}
          <div className="hidden lg:block relative h-full min-h-96">
            <div className="absolute inset-0 bg-gradient-to-br from-blue-500/10 to-purple-500/10 rounded-3xl border border-slate-700/50 backdrop-blur-sm"></div>
            
            {/* Floating Cards */}
            <div className="absolute top-10 left-10 bg-gradient-to-br from-slate-800/80 to-slate-700/50 border border-slate-700/50 rounded-2xl p-6 backdrop-blur-md w-64 shadow-2xl transform hover:scale-105 transition-transform duration-300" style={{ transform: `translateY(${scrollY * 0.1}px)` }}>
              <div className="text-4xl mb-3">💻</div>
              <h3 className="font-bold text-white mb-2">MERN Stack</h3>
              <p className="text-sm text-slate-400">React, Node.js, MongoDB, Express</p>
            </div>

            <div className="absolute bottom-20 right-10 bg-gradient-to-br from-slate-800/80 to-slate-700/50 border border-slate-700/50 rounded-2xl p-6 backdrop-blur-md w-64 shadow-2xl transform hover:scale-105 transition-transform duration-300" style={{ transform: `translateY(${-scrollY * 0.1}px)` }}>
              <div className="text-4xl mb-3">⚡</div>
              <h3 className="font-bold text-white mb-2">System Design</h3>
              <p className="text-sm text-slate-400">Distributed Systems, Scalability, Optimization</p>
            </div>

            <div className="absolute top-1/2 right-5 bg-gradient-to-br from-slate-800/80 to-slate-700/50 border border-slate-700/50 rounded-2xl p-6 backdrop-blur-md w-64 shadow-2xl transform hover:scale-105 transition-transform duration-300" style={{ transform: `translateY(${scrollY * 0.05}px)` }}>
              <div className="text-4xl mb-3">🎯</div>
              <h3 className="font-bold text-white mb-2">SDE1 Ready</h3>
              <p className="text-sm text-slate-400">Interview prep & DSA optimization</p>
            </div>
          </div>
        </div>
      </section>

      {/* About Section */}
      <section id="about" className="relative max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-20 border-t border-slate-800/50">
        <h2 className="text-5xl font-black mb-12 bg-gradient-to-r from-white to-slate-300 bg-clip-text text-transparent">About Me</h2>
        
        <div className="grid lg:grid-cols-3 gap-8">
          {/* Main About */}
          <div className="lg:col-span-2 space-y-6">
            <div className="bg-gradient-to-br from-slate-800/50 to-slate-700/50 border border-slate-700/50 rounded-2xl p-8 backdrop-blur-sm hover:border-blue-500/30 transition-all duration-300">
              <h3 className="text-2xl font-bold text-white mb-4">Full Stack Developer & Content Creator</h3>
              <p className="text-slate-300 leading-relaxed mb-4">
                I'm a 2nd year MCA student at C-DAC Noida with a passion for building scalable, high-performance applications. With a strong foundation in data structures, algorithms, and distributed systems, I focus on crafting robust backend solutions and intuitive frontend experiences.
              </p>
              <p className="text-slate-300 leading-relaxed mb-4">
                Beyond coding, I run <span className="text-blue-300 font-semibold">"Unscripted with Rim"</span> on YouTube and Instagram, sharing authentic, bilingual content about tech, placements, and everyday life.
              </p>
              <p className="text-slate-300 leading-relaxed">
                Currently preparing for the SDE1 role by mastering DSA, system design, and building real-world MERN applications that solve actual problems.
              </p>
            </div>

            {/* Current Focus */}
            <div className="grid sm:grid-cols-2 gap-4">
              {[
                { icon: Zap, title: 'Current Focus', items: ['DSA Practice', 'Interview Prep', 'MERN Stack', 'System Design'] },
                { icon: Award, title: 'Target Role', items: ['SDE1 Position', 'FAANG/MAANG', 'Startup Scale-ups', 'High Growth'] },
              ].map((block, idx) => {
                const Icon = block.icon;
                return (
                  <div key={idx} className="bg-gradient-to-br from-slate-800/50 to-slate-700/50 border border-slate-700/50 rounded-xl p-6 backdrop-blur-sm">
                    <div className="flex items-center gap-3 mb-4">
                      <Icon className="text-blue-400" size={24} />
                      <h4 className="font-bold text-white">{block.title}</h4>
                    </div>
                    <ul className="space-y-2">
                      {block.items.map((item, i) => (
                        <li key={i} className="text-sm text-slate-300 flex items-center gap-2">
                          <span className="w-1.5 h-1.5 bg-blue-400 rounded-full"></span>
                          {item}
                        </li>
                      ))}
                    </ul>
                  </div>
                );
              })}
            </div>
          </div>

          {/* Education & Certifications */}
          <div className="space-y-6">
            {/* Education */}
            <div className="bg-gradient-to-br from-slate-800/50 to-slate-700/50 border border-slate-700/50 rounded-2xl p-6 backdrop-blur-sm">
              <h4 className="font-bold text-white mb-4 flex items-center gap-2">
                <span className="text-2xl">📚</span> Education
              </h4>
              <div className="space-y-4">
                <div>
                  <p className="text-blue-300 font-semibold">MCA (2nd Year)</p>
                  <p className="text-slate-400 text-sm">C-DAC Noida</p>
                  <p className="text-slate-300 font-bold mt-1">1st Year CGPA: 8.24</p>
                </div>
                <div className="border-t border-slate-700 pt-4">
                  <p className="text-blue-300 font-semibold">BCA</p>
                  <p className="text-slate-400 text-sm">Handique Girls' College, Guwahati</p>
                  <p className="text-slate-300 font-bold mt-1">CGPA: 7.8</p>
                </div>
              </div>
            </div>

            {/* Certifications */}
            <div className="bg-gradient-to-br from-slate-800/50 to-slate-700/50 border border-slate-700/50 rounded-2xl p-6 backdrop-blur-sm">
              <h4 className="font-bold text-white mb-4 flex items-center gap-2">
                <span className="text-2xl">🏆</span> Achievements
              </h4>
              <div className="space-y-3">
                {certifications.map((cert, idx) => (
                  <div key={idx} className="border-l-2 border-blue-500 pl-3 py-1">
                    <p className="text-slate-300 font-semibold text-sm">{cert.title}</p>
                    <p className="text-slate-400 text-xs">{cert.org}</p>
                  </div>
                ))}
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Projects Section */}
      <section id="projects" className="relative max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-20 border-t border-slate-800/50">
        <h2 className="text-5xl font-black mb-12 bg-gradient-to-r from-white to-slate-300 bg-clip-text text-transparent">Featured Projects</h2>

        <div className="grid lg:grid-cols-3 gap-8">
          {projects.map((project, idx) => (
            <div
              key={idx}
              className="group relative bg-gradient-to-br from-slate-800/50 to-slate-700/50 border border-slate-700/50 rounded-2xl overflow-hidden backdrop-blur-sm hover:border-blue-500/50 transition-all duration-300 hover:shadow-2xl hover:shadow-blue-500/20"
            >
              {/* Gradient Background on Hover */}
              <div className={`absolute inset-0 bg-gradient-to-br ${project.color} opacity-0 group-hover:opacity-10 transition-opacity duration-300`}></div>

              <div className="relative p-8 h-full flex flex-col">
                {/* Header */}
                <div className="mb-6">
                  <div className="text-5xl mb-3">{project.icon}</div>
                  <h3 className="text-2xl font-bold text-white mb-1">{project.title}</h3>
                  <p className="text-blue-400 text-sm font-semibold">{project.subtitle}</p>
                </div>

                {/* Description */}
                <p className="text-slate-300 text-sm mb-6 leading-relaxed flex-grow">
                  {project.description}
                </p>

                {/* Metrics */}
                <div className="bg-slate-900/50 rounded-lg px-4 py-3 mb-6 border border-slate-700/50">
                  <p className="text-xs text-slate-400 font-semibold">{project.metrics}</p>
                </div>

                {/* Tech Stack */}
                <div className="mb-6">
                  <p className="text-xs text-slate-400 font-semibold mb-3 uppercase">Tech Stack</p>
                  <div className="flex flex-wrap gap-2">
                    {project.tech.map((t, i) => (
                      <span key={i} className={`bg-gradient-to-r ${project.color} text-white px-3 py-1 rounded-full text-xs font-medium bg-opacity-20 border border-slate-700/50`}>
                        {t}
                      </span>
                    ))}
                  </div>
                </div>

                {/* Features */}
                <div className="mb-6">
                  <p className="text-xs text-slate-400 font-semibold mb-3 uppercase">Key Features</p>
                  <ul className="space-y-2">
                    {project.features.map((feature, i) => (
                      <li key={i} className="text-xs text-slate-300 flex items-start gap-2">
                        <span className="text-blue-400 mt-0.5">✓</span>
                        <span>{feature}</span>
                      </li>
                    ))}
                  </ul>
                </div>

                {/* Links */}
                <div className="flex gap-3 pt-6 border-t border-slate-700">
                  <a
                    href={project.github}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="flex-1 bg-blue-500/20 hover:bg-blue-500/30 border border-blue-500/50 text-blue-300 hover:text-blue-200 px-4 py-2 rounded-lg text-sm font-semibold transition-all duration-300 flex items-center justify-center gap-2"
                  >
                    <Github size={16} /> Code
                  </a>
                  <a
                    href="#"
                    className="flex-1 bg-purple-500/20 hover:bg-purple-500/30 border border-purple-500/50 text-purple-300 hover:text-purple-200 px-4 py-2 rounded-lg text-sm font-semibold transition-all duration-300 flex items-center justify-center gap-2"
                  >
                    <ExternalLink size={16} /> Demo
                  </a>
                </div>
              </div>
            </div>
          ))}
        </div>
      </section>

      {/* Skills Section */}
      <section id="skills" className="relative max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-20 border-t border-slate-800/50">
        <h2 className="text-5xl font-black mb-12 bg-gradient-to-r from-white to-slate-300 bg-clip-text text-transparent">Skills & Expertise</h2>

        <div className="grid sm:grid-cols-2 lg:grid-cols-3 gap-6">
          {Object.entries(skills).map(([category, items]) => (
            <div
              key={category}
              className="group bg-gradient-to-br from-slate-800/50 to-slate-700/50 border border-slate-700/50 rounded-xl p-6 backdrop-blur-sm hover:border-blue-500/50 transition-all duration-300 hover:shadow-lg hover:shadow-blue-500/20"
            >
              <h3 className="text-lg font-bold text-white mb-4 flex items-center gap-2">
                <span className="w-2 h-2 bg-gradient-to-r from-blue-400 to-purple-500 rounded-full"></span>
                {category}
              </h3>
              <div className="flex flex-wrap gap-2">
                {items.map((skill, idx) => (
                  <span
                    key={idx}
                    className="bg-slate-700/50 hover:bg-blue-500/30 text-slate-200 hover:text-blue-200 px-3 py-1.5 rounded-lg text-sm font-medium transition-all duration-300 border border-slate-600/50 hover:border-blue-500/50"
                  >
                    {skill}
                  </span>
                ))}
              </div>
            </div>
          ))}
        </div>
      </section>

      {/* Experience Section */}
      <section id="experience" className="relative max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-20 border-t border-slate-800/50">
        <h2 className="text-5xl font-black mb-12 bg-gradient-to-r from-white to-slate-300 bg-clip-text text-transparent">Professional Experience</h2>

        <div className="space-y-6">
          {experience.map((exp, idx) => (
            <div
              key={idx}
              className="group relative bg-gradient-to-r from-slate-800/50 to-slate-700/50 border border-slate-700/50 rounded-xl overflow-hidden backdrop-blur-sm hover:border-blue-500/30 transition-all duration-300 hover:shadow-lg hover:shadow-blue-500/20"
            >
              <div className="absolute left-0 top-0 h-full w-1 bg-gradient-to-b from-blue-500 to-purple-500 group-hover:w-2 transition-all duration-300"></div>

              <div className="p-8">
                <div className="flex flex-col sm:flex-row sm:items-start sm:justify-between gap-4 mb-4">
                  <div>
                    <h3 className="text-2xl font-bold text-white">{exp.role}</h3>
                    <p className="text-blue-400 font-semibold mt-1">{exp.company}</p>
                  </div>
                  <div className="flex items-center gap-2">
                    <span className="px-3 py-1 bg-blue-500/20 border border-blue-500/50 rounded-full text-xs font-semibold text-blue-300">
                      {exp.type}
                    </span>
                    <span className="text-slate-400 text-sm font-medium">{exp.period}</span>
                  </div>
                </div>

                <ul className="space-y-3">
                  {exp.highlights.map((highlight, i) => (
                    <li key={i} className="flex items-start gap-3 text-slate-300">
                      <span className="text-blue-400 font-bold mt-1">→</span>
                      <span>{highlight}</span>
                    </li>
                  ))}
                </ul>
              </div>
            </div>
          ))}
        </div>
      </section>

      {/* Contact Section */}
      <section id="contact" className="relative max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-20 border-t border-slate-800/50">
        <h2 className="text-5xl font-black mb-12 bg-gradient-to-r from-white to-slate-300 bg-clip-text text-transparent">Let's Connect</h2>

        <div className="grid lg:grid-cols-2 gap-12">
          {/* Contact Info */}
          <div className="space-y-8">
            <p className="text-slate-300 text-lg leading-relaxed">
              Open to discussing SDE1 opportunities, collaboration on projects, or just connecting with fellow developers. Let's build something amazing together!
            </p>

            {/* Quick Links */}
            <div className="space-y-4">
              {socials.map((social, idx) => {
                const Icon = social.icon;
                return (
                  <a
                    key={idx}
                    href={social.link}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="group flex items-center gap-4 p-4 bg-gradient-to-br from-slate-800/50 to-slate-700/50 border border-slate-700/50 rounded-xl hover:border-blue-500/50 transition-all duration-300 hover:shadow-lg hover:shadow-blue-500/20"
                  >
                    <div className="p-3 bg-blue-500/20 rounded-lg group-hover:bg-blue-500/30 transition-colors">
                      <Icon className="text-blue-400" size={24} />
                    </div>
                    <div className="flex-1">
                      <p className="text-slate-300 font-semibold text-sm">{social.label}</p>
                      <p className="text-slate-400 text-xs">{social.handle}</p>
                    </div>
                    <ExternalLink className="text-slate-400 group-hover:text-blue-400 transition-colors" size={18} />
                  </a>
                );
              })}
            </div>

            {/* Direct Email */}
            <div className="bg-gradient-to-br from-blue-900/20 to-purple-900/20 border border-blue-500/30 rounded-xl p-6">
              <p className="text-slate-300 text-sm mb-3">📧 Email me directly:</p>
              <a href="mailto:rimakalita345@gmail.com" className="text-blue-300 font-semibold hover:text-blue-200 transition-colors">
                rimakalita345@gmail.com
              </a>
            </div>
          </div>

          {/* Contact Form */}
          <form onSubmit={handleFormSubmit} className="space-y-5">
            <input
              type="text"
              name="name"
              placeholder="Your Name"
              value={formData.name}
              onChange={handleFormChange}
              required
              className="w-full bg-slate-800/50 border border-slate-700/50 rounded-lg px-5 py-3 text-slate-100 placeholder-slate-500 focus:border-blue-500 focus:outline-none focus:ring-2 focus:ring-blue-500/30 transition-all duration-300"
            />
            <input
              type="email"
              name="email"
              placeholder="Your Email"
              value={formData.email}
              onChange={handleFormChange}
              required
              className="w-full bg-slate-800/50 border border-slate-700/50 rounded-lg px-5 py-3 text-slate-100 placeholder-slate-500 focus:border-blue-500 focus:outline-none focus:ring-2 focus:ring-blue-500/30 transition-all duration-300"
            />
            <textarea
              name="message"
              placeholder="Your Message"
              rows="6"
              value={formData.message}
              onChange={handleFormChange}
              required
              className="w-full bg-slate-800/50 border border-slate-700/50 rounded-lg px-5 py-3 text-slate-100 placeholder-slate-500 focus:border-blue-500 focus:outline-none focus:ring-2 focus:ring-blue-500/30 transition-all duration-300 resize-none"
            ></textarea>
            <button
              type="submit"
              className="w-full bg-gradient-to-r from-blue-500 to-purple-600 hover:from-blue-600 hover:to-purple-700 text-white font-bold py-3 rounded-lg transition-all duration-300 shadow-lg hover:shadow-blue-500/50 flex items-center justify-center gap-2"
            >
              Send Message
              <ArrowRight size={20} />
            </button>
          </form>
        </div>
      </section>

      {/* Footer */}
      <footer className="relative max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8 border-t border-slate-800/50 text-center text-slate-500 text-sm">
        <p>© 2026 Rima Kalita. Crafted with React + Tailwind CSS. Deployed on Vercel.</p>
        <p className="mt-2 text-xs">SDE1 Ready | Full Stack Developer | Distributed Systems Enthusiast</p>
      </footer>
    </div>
  );
}