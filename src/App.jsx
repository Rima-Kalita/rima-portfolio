import { ArrowUpRight, Github, Linkedin, Mail, Menu, X, Download } from 'lucide-react';
import { useEffect, useState } from 'react';

export default function ModernRimaPortfolio() {
  const [isMenuOpen, setIsMenuOpen] = useState(false);
  const [scrollY, setScrollY] = useState(0);
  const [formData, setFormData] = useState({ name: '', email: '', message: '' });
  const [lightboxItem, setLightboxItem] = useState(null); // { image, title, subtitle }
  const [formStatus, setFormStatus] = useState('idle'); // idle | sending | success | error

  useEffect(() => {
    const handleScroll = () => setScrollY(window.scrollY);
    window.addEventListener('scroll', handleScroll);
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  // Close lightbox on Escape
  useEffect(() => {
    const handleKey = (e) => {
      if (e.key === 'Escape') setLightboxItem(null);
    };
    window.addEventListener('keydown', handleKey);
    return () => window.removeEventListener('keydown', handleKey);
  }, []);

  const scrollToSection = (id) => {
    const element = document.getElementById(id);
    element?.scrollIntoView({ behavior: 'smooth' });
    setIsMenuOpen(false);
  };

  // ---- IMAGE-BACKED CONTENT ----
  // Everything below points at real files in /public. If a file 404s, the
  // onError handler on <ImageTile> swaps it for the emoji fallback, so a
  // wrong path shows up as an obvious placeholder instead of a broken icon.

  const profilePhoto = '/images/profile-photo.jpg';

  // Design Works — add more entries here any time; each just needs a path
  // under /public/design-works/
  const designWorks = [
    { title: 'YouTube Thumbnail 1', category: 'Social Media Design', icon: '📹', image: '/design-works/youtube-thumbnail-1.png' },
    { title: 'YouTube Thumbnail 2', category: 'Content Design', icon: '📹', image: '/design-works/youtube-thumbnail-2.png' },
    { title: 'YouTube Thumbnail 3', category: 'Graphic Design', icon: '📹', image: '/design-works/youtube-thumbnail-3.png' },
    { title: 'YouTube Thumbnail 4', category: 'Visual Design', icon: '📹', image: '/design-works/youtube-thumbnail-4.png' },
    { title: 'YouTube Thumbnail 5', category: 'Thumbnail Design', icon: '📹', image: '/design-works/youtube-thumbnail-5.png' },
    { title: 'Dental Clinic Branding', category: 'Logo Design', icon: '🦷', image: '/design-works/dental-clinic-branding.png' },
  ];

  // Extra photos that don't fit projects/certs/design — volunteering, events,
  // behind-the-scenes, etc. Add more objects here as you post new ones.
  const gallery = [
    { title: 'Volunteer Work', subtitle: 'ETTIS 2026', icon: '🤝', image: '/images/ettis-2026-volunteer.jpg' },
  ];

  const projects = [
    {
      title: 'JobConnect',
      subtitle: 'AI Powered Job Recommendation Platform',
      description: 'Full-stack placement platform connecting students with recruiters with intelligent recommendations.',
      techStack: ['React.js', 'Node.js', 'Express.js', 'MongoDB', 'Socket.io'],
      github: 'https://github.com/Rima-Kalita/JobConnect',
      live: '#',
      icon: '🎯'
    },
    {
      title: 'DesignVault',
      subtitle: 'Freelance Designer Marketplace',
      description: 'Digital marketplace connecting freelance designers with clients for project collaborations.',
      techStack: ['React.js', 'Node.js', 'Express.js', 'MongoDB'],
      github: 'https://github.com/Rima-Kalita/DesignVault',
      live: '#',
      icon: '🎨'
    },
    {
      title: 'ParkEase',
      subtitle: 'Smart Parking Real-Time System',
      description: 'Real-time parking system with instant availability updates and efficient space allocation.',
      techStack: ['HTML', 'CSS', 'JavaScript', 'Node.js'],
      github: 'https://github.com/Rima-Kalita/parkease',
      live: 'https://parkease-frontend-c5ff.onrender.com/',
      icon: '🅿️'
    },
    {
      title: 'Meter Reading Management',
      subtitle: 'Desktop Electricity Management',
      description: 'Automated meter reading system for efficient consumer record management.',
      techStack: ['Java', 'MySQL', 'HTML', 'CSS', 'JavaScript'],
      github: '#',
      live: '#',
      icon: '⚡'
    }
  ];

  const experience = [
    {
      role: 'Full Stack Developer Intern',
      company: 'Primeor Solutions',
      period: 'Jun 2026 - Jul 2026',
      icon: '💻',
      type: 'Development',
      achievements: [
        'Developed responsive web interfaces using React.js',
        'Worked on REST API integration and backend development',
        'Collaborated with developers using Git and GitHub',
        'Followed Agile development practices'
      ]
    },
    {
      role: 'Freelance Graphic Designer',
      company: 'Self-Employed',
      period: 'Jan 2023 - Dec 2024 | Currently Inactive',
      icon: '🎨',
      type: 'Design',
      achievements: [
        '15+ logo designs and brand identities created',
        'Expertise in brand strategy and visual identity',
        'Created cohesive design systems for startups',
        'Portfolio showcased in Design Works section below'
      ]
    },
    {
      role: 'Web Developer Intern',
      company: 'Assam Power Distribution Company',
      period: 'Aug 2023 - Nov 2023',
      icon: '⚡',
      type: 'Development',
      achievements: [
        'Architected system improving efficiency by 60%',
        'Optimized SQL queries reducing execution time by 35%',
        'Developed responsive system with thousands of daily transactions',
        'Implemented optimized database design'
      ]
    },
    {
      role: 'Placement Coordinator',
      company: 'C-DAC, Noida',
      period: 'Jan 2025 - Present',
      icon: '👥',
      type: 'Coordination',
      achievements: [
        'Engineered data management system for 140+ students',
        'Optimized workflows reducing manual effort by 45%',
        'Coordinated operations achieving 92% coordination efficiency',
        'Maintained zero data integrity issues'
      ]
    }
  ];

  const skills = {
    'Languages': ['Java', 'JavaScript (ES6+)', 'C++', 'SQL', 'HTML5', 'CSS3'],
    'Frontend': ['React.js', 'Tailwind CSS', 'Bootstrap', 'Responsive Design'],
    'Backend': ['Node.js', 'Express.js', 'REST APIs', 'JWT Authentication'],
    'Database': ['MongoDB', 'MySQL'],
    'Tools': ['Git', 'GitHub', 'VS Code', 'npm', 'Vercel', 'Render'],
    'Design': ['Logo Design', 'Brand Identity', 'UI/UX Concepts', 'Adobe Suite'],
    'Currently Learning': ['Data Structures & Algorithms (Java)', 'System Design']
  };

  // Note: fixed "ctf" cert to point at ctf.jpeg — that's the real filename
  // in your public/certificates folder (the others are all .jpg).
  const certifications = [
    { icon: '🏅', title: 'HackerRank SQL', subtitle: 'Advanced Certification', date: 'May 2026', image: '/certificates/hackerrank-sql-certification.jpg' },
    { icon: '☁️', title: 'AWS with AI', subtitle: 'Cloud & AI Skills', date: 'Unstop Platform', image: '/certificates/aws-ai-certification.jpg' },
    { icon: '📜', title: 'Primeor Internship', subtitle: 'Web Developer', date: 'Jun-Jul 2026', image: '/certificates/primeor-internship-certificate.jpg' },
    { icon: '💼', title: 'Letter of Recommendation', subtitle: 'Primeor CEO', date: 'July 2026', image: '/certificates/primeor-letter-of-recommendation.jpg' },
    { icon: '⚡', title: 'APDCL Project', subtitle: 'Meter Management', date: 'Nov 2023', image: '/certificates/apdcl-meter-reading-certificate.jpg' },
    { icon: '🥉', title: 'CTF Hackathon', subtitle: '3rd Prize Winner', date: 'Jan 2026', image: '/certificates/ctf-hackathon-certificate.jpg' }
  ];

  const handleFormSubmit = async (e) => {
    e.preventDefault();
    setFormStatus('sending');
    try {
      const response = await fetch('https://api.web3forms.com/submit', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({
          access_key: '3afaa10c-f843-40cb-afd2-3653373c95b5',
          name: formData.name,
          email: formData.email,
          message: formData.message,
          subject: `Portfolio Contact from ${formData.name}`,
        }),
      });
      const result = await response.json();
      if (result.success) {
        setFormStatus('success');
        setFormData({ name: '', email: '', message: '' });
      } else {
        setFormStatus('error');
      }
    } catch (err) {
      setFormStatus('error');
    }
  };

  // Reusable image tile: shows the real image, falls back to the emoji
  // if the file is missing or fails to load.
  const ImageTile = ({ src, icon, alt, className = '' }) => {
    const [errored, setErrored] = useState(false);
    if (errored || !src) {
      return (
        <div className={`w-full h-full flex items-center justify-center bg-gradient-to-br from-slate-800 to-slate-900 ${className}`}>
          <span className="text-6xl">{icon}</span>
        </div>
      );
    }
    return (
      <img
        src={src}
        alt={alt}
        onError={() => setErrored(true)}
        className={`w-full h-full object-cover ${className}`}
      />
    );
  };

  return (
    <div className="bg-black text-white min-h-screen" style={{ backgroundColor: '#0a0e27' }}>
      {/* Animated gradient background */}
      <div className="fixed inset-0 -z-10">
        <div className="absolute inset-0 bg-gradient-to-br from-slate-950 via-slate-900 to-black"></div>
        <div className="absolute top-20 left-10 w-80 h-80 bg-cyan-500/5 rounded-full filter blur-3xl opacity-30"></div>
        <div className="absolute bottom-20 right-10 w-80 h-80 bg-blue-500/5 rounded-full filter blur-3xl opacity-30"></div>
        <div className="absolute top-1/2 left-1/2 w-96 h-96 bg-purple-500/3 rounded-full filter blur-3xl opacity-20"></div>
      </div>

      {/* Modern Navbar */}
      <nav className="fixed top-0 w-full z-50 backdrop-blur-lg bg-black/40 border-b border-white/10">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="flex justify-between items-center h-20">
            <div className="text-3xl font-black bg-gradient-to-r from-cyan-400 via-blue-500 to-purple-600 bg-clip-text text-transparent">
              RK.
            </div>

            <div className="hidden md:flex gap-8">
              {['home', 'about', 'design', 'projects', 'skills', 'experience', 'certificates', 'gallery', 'contact'].map((item) => (
                <button
                  key={item}
                  onClick={() => scrollToSection(item)}
                  className="capitalize text-slate-300 hover:text-cyan-400 transition-all duration-300 font-medium text-sm relative group"
                >
                  {item}
                  <span className="absolute -bottom-2 left-0 w-0 h-0.5 bg-gradient-to-r from-cyan-400 to-blue-500 group-hover:w-full transition-all duration-300"></span>
                </button>
              ))}
            </div>

            <button className="md:hidden" onClick={() => setIsMenuOpen(!isMenuOpen)}>
              {isMenuOpen ? <X size={28} /> : <Menu size={28} />}
            </button>
          </div>

          {isMenuOpen && (
            <div className="md:hidden pb-6 flex flex-col gap-4">
              {['home', 'about', 'design', 'projects', 'skills', 'experience', 'certificates', 'gallery', 'contact'].map((item) => (
                <button
                  key={item}
                  onClick={() => scrollToSection(item)}
                  className="capitalize text-left text-slate-300 hover:text-cyan-400 transition-colors font-medium text-sm"
                >
                  {item}
                </button>
              ))}
            </div>
          )}
        </div>
      </nav>

      {/* Hero Section */}
      <section id="home" className="min-h-screen flex items-center justify-center pt-20 relative">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 w-full">
          <div className="grid md:grid-cols-2 gap-12 items-center">
            <div className="space-y-8" style={{ opacity: Math.max(0, 1 - scrollY / 600) }}>
              <div className="space-y-4">
                <p className="text-cyan-400 font-semibold text-sm tracking-widest uppercase">Welcome to my portfolio</p>

                <h1 className="text-6xl md:text-7xl font-black leading-tight">
                  <span className="bg-gradient-to-r from-cyan-400 via-blue-500 to-purple-600 bg-clip-text text-transparent">
                    Rima Kalita
                  </span>
                </h1>

                <p className="text-2xl md:text-3xl font-bold text-slate-200">
                  Full Stack Developer <span className="text-cyan-400">&</span> Creative Designer
                </p>

                <p className="text-lg text-slate-400 max-w-xl leading-relaxed">
                  Crafting beautiful digital experiences through code and design. From scalable web applications to brand identities that captivate.
                </p>
              </div>

              <div className="flex flex-wrap gap-4 pt-4">
                <button
                  onClick={() => scrollToSection('projects')}
                  className="px-8 py-4 bg-gradient-to-r from-cyan-500 to-blue-500 hover:from-cyan-600 hover:to-blue-600 rounded-lg font-semibold transition-all duration-300 hover:shadow-lg hover:shadow-cyan-500/50 flex items-center gap-2"
                >
                  Explore Work <ArrowUpRight size={20} />
                </button>
                <button
                  onClick={() => scrollToSection('contact')}
                  className="px-8 py-4 border-2 border-slate-500 hover:border-cyan-400 rounded-lg font-semibold transition-all duration-300 text-slate-300 hover:text-cyan-400"
                >
                  Get In Touch
                </button>
              </div>

              <div className="flex gap-6 pt-4">
                {[{ icon: Github, link: 'https://github.com/Rima-Kalita' },
                  { icon: Linkedin, link: 'https://linkedin.com/in/rima-kalita-241414221' },
                  { icon: Mail, link: 'mailto:rimakalita345@gmail.com' }].map((item, idx) => (
                  <a
                    key={idx}
                    href={item.link}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="p-3 rounded-full border border-slate-600 hover:border-cyan-400 hover:bg-cyan-400/10 transition-all duration-300"
                  >
                    <item.icon size={24} />
                  </a>
                ))}
              </div>
            </div>

            {/* Profile photo replaces the emoji placeholder card */}
            <div className="hidden md:block relative h-96">
              <div className="absolute inset-0 bg-gradient-to-br from-cyan-500/20 to-blue-500/20 rounded-3xl blur-2xl"></div>
              <div className="absolute inset-0 rounded-3xl border border-slate-700/50 overflow-hidden">
                <ImageTile src={profilePhoto} icon="✨" alt="Rima Kalita" />
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* About Section */}
      <section id="about" className="py-32 relative">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <h2 className="text-5xl font-black mb-16 bg-gradient-to-r from-cyan-400 to-blue-500 bg-clip-text text-transparent">About Me</h2>

          <div className="grid md:grid-cols-2 gap-12">
            <div className="space-y-6">
              <p className="text-lg text-slate-300 leading-relaxed">
                I'm <span className="font-bold text-cyan-400">Rima Kalita</span>, an MCA student at C-DAC Noida with a multidisciplinary approach to digital creation. I seamlessly blend full-stack development with graphic design to deliver complete digital solutions.
              </p>
              <p className="text-lg text-slate-300 leading-relaxed">
                My journey spans from building scalable web applications to crafting compelling brand identities. I believe great products require both technical excellence and thoughtful design.
              </p>
              <div className="grid grid-cols-2 gap-4 pt-4">
                <div className="p-4 bg-gradient-to-br from-slate-800 to-slate-900 rounded-lg border border-slate-700">
                  <p className="text-sm text-slate-400">Education</p>
                  <p className="text-lg font-bold mt-2">MCA - 8.25 CGPA</p>
                </div>
                <div className="p-4 bg-gradient-to-br from-slate-800 to-slate-900 rounded-lg border border-slate-700">
                  <p className="text-sm text-slate-400">Focus</p>
                  <p className="text-lg font-bold mt-2">DSA & System Design</p>
                </div>
              </div>
            </div>

            <div className="space-y-6">
              <div className="p-6 bg-gradient-to-br from-slate-800/50 to-slate-900/50 rounded-2xl border border-cyan-500/20 backdrop-blur-sm">
                <p className="text-sm text-cyan-400 font-semibold uppercase mb-3">Key Strengths</p>
                <ul className="space-y-3">
                  {['Full-Stack MERN Development', 'UI/UX & Branding', 'Performance Optimization', 'Problem Solving'].map((item, i) => (
                    <li key={i} className="flex items-center gap-3 text-slate-300">
                      <span className="w-2 h-2 bg-cyan-400 rounded-full"></span>
                      {item}
                    </li>
                  ))}
                </ul>
              </div>

              <div className="p-6 bg-gradient-to-br from-slate-800/50 to-slate-900/50 rounded-2xl border border-blue-500/20 backdrop-blur-sm">
                <p className="text-sm text-blue-400 font-semibold uppercase mb-3">Currently</p>
                <p className="text-slate-300">Actively pursuing SDE1 roles while maintaining my graphic design portfolio. Open to collaborative projects that blend code and creativity.</p>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Design Works Section */}
      <section id="design" className="py-32 relative bg-gradient-to-b from-transparent via-cyan-500/5 to-transparent">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <h2 className="text-5xl font-black mb-16 bg-gradient-to-r from-cyan-400 to-blue-500 bg-clip-text text-transparent">Design Works</h2>

          <div className="space-y-8">
            <div className="p-8 bg-gradient-to-br from-slate-800/50 to-slate-900/50 rounded-2xl border border-slate-700/50 backdrop-blur-sm">
              <div className="flex items-center gap-4 mb-6">
                <span className="text-4xl">🎨</span>
                <div>
                  <h3 className="text-2xl font-bold">Freelance Graphic Designer</h3>
                  <p className="text-cyan-400 font-semibold">Self-Employed | Jan 2023 - Dec 2024</p>
                </div>
              </div>
              <p className="text-slate-400 mb-4">Currently Inactive • Available for Projects</p>

              <div className="space-y-3 mb-6">
                <p className="text-slate-300">✓ Created 15+ professional logo designs and brand identities</p>
                <p className="text-slate-300">✓ Specialized in startup branding and visual identity systems</p>
                <p className="text-slate-300">✓ Expertise in cohesive design strategies across multiple platforms</p>
              </div>
            </div>
          </div>

          <div className="mt-16">
            <h3 className="text-2xl font-bold mb-8 text-slate-200">Featured Design Projects</h3>
            <div className="grid md:grid-cols-3 gap-6">
              {designWorks.map((work, idx) => (
                <div
                  key={idx}
                  className="group cursor-pointer"
                  onClick={() => setLightboxItem(work)}
                >
                  <div className="relative rounded-xl overflow-hidden border border-slate-700 hover:border-cyan-400 transition-all duration-300 aspect-square">
                    <div className="w-full h-full group-hover:scale-105 transition-transform duration-300">
                      <ImageTile src={work.image} icon={work.icon} alt={work.title} />
                    </div>
                  </div>
                  <p className="mt-3 font-semibold text-slate-300">{work.title}</p>
                  <p className="text-sm text-cyan-400 font-semibold">{work.category}</p>
                </div>
              ))}
            </div>
            <p className="mt-6 text-sm text-slate-500">
              Have more pieces to add? Drop the file in <code className="text-cyan-400">public/design-works/</code> and add one line to the <code className="text-cyan-400">designWorks</code> array at the top of this file.
            </p>
          </div>
        </div>
      </section>

      {/* Projects Section */}
      <section id="projects" className="py-32 relative">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <h2 className="text-5xl font-black mb-16 bg-gradient-to-r from-cyan-400 to-blue-500 bg-clip-text text-transparent">Web Projects</h2>

          <div className="space-y-6">
            {projects.map((project, idx) => (
              <div key={idx} className="group">
                <div className="p-8 bg-gradient-to-br from-slate-800/30 to-slate-900/30 rounded-2xl border border-slate-700/50 hover:border-cyan-500/50 backdrop-blur-sm transition-all duration-300">
                  <div className="flex items-start justify-between mb-4">
                    <div className="flex items-start gap-4">
                      <span className="text-4xl">{project.icon}</span>
                      <div>
                        <h3 className="text-2xl font-bold">{project.title}</h3>
                        <p className="text-cyan-400 text-sm font-semibold">{project.subtitle}</p>
                      </div>
                    </div>
                  </div>

                  <p className="text-slate-300 mb-4">{project.description}</p>

                  <div className="flex flex-wrap gap-2 mb-6">
                    {project.techStack.map((tech, i) => (
                      <span key={i} className="px-3 py-1 bg-cyan-500/20 border border-cyan-500/50 rounded-full text-xs font-semibold text-cyan-300">
                        {tech}
                      </span>
                    ))}
                  </div>

                  <div className="flex gap-4">
                    <a href={project.github} target="_blank" rel="noopener noreferrer" className="px-6 py-2 bg-slate-700 hover:bg-slate-600 rounded-lg text-sm font-semibold transition-colors">
                      GitHub
                    </a>
                    {project.live !== '#' && (
                      <a href={project.live} target="_blank" rel="noopener noreferrer" className="px-6 py-2 bg-cyan-500/20 hover:bg-cyan-500/30 border border-cyan-500/50 rounded-lg text-sm font-semibold text-cyan-300 transition-colors">
                        Live Demo
                      </a>
                    )}
                  </div>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Skills Section */}
      <section id="skills" className="py-32 relative bg-gradient-to-b from-transparent via-blue-500/5 to-transparent">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <h2 className="text-5xl font-black mb-16 bg-gradient-to-r from-cyan-400 to-blue-500 bg-clip-text text-transparent">Skills & Expertise</h2>

          <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-6">
            {Object.entries(skills).map(([category, items]) => (
              <div key={category} className="p-6 bg-gradient-to-br from-slate-800/50 to-slate-900/50 rounded-xl border border-slate-700/50 hover:border-cyan-500/50 transition-all duration-300">
                <h3 className="text-lg font-bold text-cyan-400 mb-4">{category}</h3>
                <div className="space-y-2">
                  {items.map((skill, i) => (
                    <p key={i} className="text-sm text-slate-300 flex items-center gap-2">
                      <span className="w-1.5 h-1.5 bg-cyan-400 rounded-full"></span>
                      {skill}
                    </p>
                  ))}
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Experience Section */}
      <section id="experience" className="py-32 relative">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <h2 className="text-5xl font-black mb-16 bg-gradient-to-r from-cyan-400 to-blue-500 bg-clip-text text-transparent">Experience</h2>

          <div className="space-y-6">
            {experience.map((exp, idx) => (
              <div key={idx} className="group">
                <div className="p-8 bg-gradient-to-br from-slate-800/30 to-slate-900/30 rounded-2xl border border-slate-700/50 hover:border-cyan-500/50 backdrop-blur-sm transition-all duration-300">
                  <div className="flex items-start gap-4 mb-4">
                    <span className="text-4xl">{exp.icon}</span>
                    <div className="flex-1">
                      <div className="flex items-start justify-between gap-4">
                        <div>
                          <h3 className="text-2xl font-bold">{exp.role}</h3>
                          <p className="text-cyan-400 font-semibold">{exp.company}</p>
                        </div>
                        <span className="text-xs bg-slate-700/50 px-3 py-1 rounded-full text-slate-400 whitespace-nowrap">{exp.period}</span>
                      </div>
                    </div>
                  </div>

                  <div className="space-y-3">
                    {exp.achievements.map((achievement, i) => (
                      <p key={i} className="text-slate-300 flex items-start gap-3">
                        <span className="text-cyan-400 font-bold mt-1">→</span>
                        <span>{achievement}</span>
                      </p>
                    ))}
                  </div>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Certificates Section */}
      <section id="certificates" className="py-32 relative bg-gradient-to-b from-transparent via-purple-500/5 to-transparent">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <h2 className="text-5xl font-black mb-16 bg-gradient-to-r from-cyan-400 to-blue-500 bg-clip-text text-transparent">Certifications</h2>

          <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-6">
            {certifications.map((cert, idx) => (
              <div key={idx} className="group bg-gradient-to-br from-slate-800/50 to-slate-900/50 rounded-xl border border-slate-700/50 hover:border-cyan-500/50 backdrop-blur-sm transition-all duration-300 overflow-hidden">
                <button
                  onClick={() => setLightboxItem(cert)}
                  className="block w-full aspect-[4/3] overflow-hidden"
                >
                  <ImageTile src={cert.image} icon={cert.icon} alt={cert.title} className="group-hover:scale-105 transition-transform duration-300" />
                </button>
                <div className="p-6">
                  <h3 className="text-lg font-bold text-white mb-1">{cert.title}</h3>
                  <p className="text-cyan-400 text-sm font-semibold mb-2">{cert.subtitle}</p>
                  <p className="text-xs text-slate-400 mb-4">{cert.date}</p>
                  <a
                    href={cert.image}
                    download
                    onClick={(e) => e.stopPropagation()}
                    className="flex items-center justify-center gap-2 text-xs bg-cyan-500/20 hover:bg-cyan-500/30 border border-cyan-500/50 rounded-lg py-2 text-cyan-300 font-semibold transition-colors"
                  >
                    <Download size={14} /> Download
                  </a>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Gallery Section — volunteering / events / other photos you post */}
      <section id="gallery" className="py-32 relative">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <h2 className="text-5xl font-black mb-4 bg-gradient-to-r from-cyan-400 to-blue-500 bg-clip-text text-transparent">Gallery</h2>
          <p className="text-slate-400 mb-16">Moments beyond the code — events, volunteering, and everything else worth sharing.</p>

          <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-6">
            {gallery.map((item, idx) => (
              <div
                key={idx}
                className="group cursor-pointer"
                onClick={() => setLightboxItem(item)}
              >
                <div className="relative rounded-xl overflow-hidden border border-slate-700 hover:border-cyan-400 transition-all duration-300 aspect-[4/3]">
                  <div className="w-full h-full group-hover:scale-105 transition-transform duration-300">
                    <ImageTile src={item.image} icon={item.icon} alt={item.title} />
                  </div>
                </div>
                <p className="mt-3 font-semibold text-slate-300">{item.title}</p>
                <p className="text-sm text-cyan-400 font-semibold">{item.subtitle}</p>
              </div>
            ))}
          </div>
          <p className="mt-6 text-sm text-slate-500">
            To add more, drop the photo in <code className="text-cyan-400">public/images/</code> and add one line to the <code className="text-cyan-400">gallery</code> array at the top of this file.
          </p>
        </div>
      </section>

      {/* Contact Section */}
      <section id="contact" className="py-32 relative">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <h2 className="text-5xl font-black mb-16 bg-gradient-to-r from-cyan-400 to-blue-500 bg-clip-text text-transparent">Get In Touch</h2>

          <div className="grid md:grid-cols-2 gap-12">
            <div className="space-y-6">
              <p className="text-xl text-slate-300 leading-relaxed">
                Let's create something amazing together. Whether it's a web application or a design project, I'm ready to collaborate.
              </p>

              <div className="space-y-4">
                {[
                  { icon: Mail, text: 'rimakalita345@gmail.com', link: 'mailto:rimakalita345@gmail.com' },
                  { icon: Github, text: 'github.com/Rima-Kalita', link: 'https://github.com/Rima-Kalita' },
                  { icon: Linkedin, text: 'linkedin.com/in/rima-kalita', link: 'https://linkedin.com/in/rima-kalita-241414221' }
                ].map((item, idx) => (
                  <a
                    key={idx}
                    href={item.link}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="flex items-center gap-4 p-4 bg-slate-800/50 border border-slate-700 hover:border-cyan-400 rounded-lg transition-all duration-300"
                  >
                    <item.icon size={24} className="text-cyan-400" />
                    <span className="text-slate-300 hover:text-cyan-400 transition-colors">{item.text}</span>
                  </a>
                ))}
              </div>
            </div>

            <form onSubmit={handleFormSubmit} className="space-y-4">
              <input
                type="text"
                placeholder="Your Name"
                value={formData.name}
                onChange={(e) => setFormData({...formData, name: e.target.value})}
                required
                className="w-full bg-slate-800/50 border border-slate-700 rounded-lg px-4 py-3 text-white placeholder-slate-500 focus:border-cyan-400 focus:outline-none transition"
              />
              <input
                type="email"
                placeholder="Your Email"
                value={formData.email}
                onChange={(e) => setFormData({...formData, email: e.target.value})}
                required
                className="w-full bg-slate-800/50 border border-slate-700 rounded-lg px-4 py-3 text-white placeholder-slate-500 focus:border-cyan-400 focus:outline-none transition"
              />
              <textarea
                placeholder="Your Message"
                rows="5"
                value={formData.message}
                onChange={(e) => setFormData({...formData, message: e.target.value})}
                required
                className="w-full bg-slate-800/50 border border-slate-700 rounded-lg px-4 py-3 text-white placeholder-slate-500 focus:border-cyan-400 focus:outline-none transition resize-none"
              ></textarea>
              <button
                type="submit"
                disabled={formStatus === 'sending'}
                className="w-full bg-gradient-to-r from-cyan-500 to-blue-500 hover:from-cyan-600 hover:to-blue-600 disabled:opacity-60 disabled:cursor-not-allowed text-white px-6 py-3 rounded-lg font-bold transition-all duration-300 hover:shadow-lg hover:shadow-cyan-500/50"
              >
                {formStatus === 'sending' ? 'Sending...' : 'Send Message'}
              </button>

              {formStatus === 'success' && (
                <p className="text-center text-cyan-400 font-semibold">✅ Message sent! I'll get back to you soon.</p>
              )}
              {formStatus === 'error' && (
                <p className="text-center text-red-400 font-semibold">Something went wrong. Please try emailing me directly at rimakalita345@gmail.com.</p>
              )}
            </form>
          </div>
        </div>
      </section>

      {/* Footer */}
      <footer className="border-t border-slate-800 py-8 text-center text-slate-400">
        <p>© 2026 Rima Kalita. Full Stack Developer & Graphic Designer.</p>
      </footer>

      {/* Lightbox — click any design work, certificate, or gallery image to view full-size */}
      {lightboxItem && (
        <div
          className="fixed inset-0 z-[100] bg-black/90 backdrop-blur-sm flex items-center justify-center p-6"
          onClick={() => setLightboxItem(null)}
        >
          <button
            className="absolute top-6 right-6 p-2 rounded-full border border-slate-600 hover:border-cyan-400 text-slate-300 hover:text-cyan-400 transition-colors"
            onClick={() => setLightboxItem(null)}
          >
            <X size={28} />
          </button>
          <div className="max-w-4xl max-h-[85vh] w-full flex flex-col items-center gap-4" onClick={(e) => e.stopPropagation()}>
            <img
              src={lightboxItem.image}
              alt={lightboxItem.title}
              className="max-h-[75vh] w-auto rounded-xl border border-slate-700 object-contain"
            />
            <div className="text-center">
              <p className="text-lg font-bold text-white">{lightboxItem.title}</p>
              {lightboxItem.subtitle && <p className="text-cyan-400 text-sm">{lightboxItem.subtitle}</p>}
            </div>
          </div>
        </div>
      )}
    </div>
  );
}