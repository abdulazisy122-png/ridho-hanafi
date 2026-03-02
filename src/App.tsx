/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import React, { useState, useEffect, useRef } from 'react';
import { 
  Activity, 
  ArrowUpRight, 
  Cpu, 
  Database, 
  Github, 
  Globe, 
  Instagram, 
  Layers, 
  Linkedin, 
  Mail, 
  Maximize2, 
  Monitor, 
  Play, 
  Settings, 
  Terminal, 
  Zap 
} from 'lucide-react';
import { motion, useScroll, useSpring } from 'motion/react';

export default function App() {
  const [deployTime, setDeployTime] = useState(0);
  const [isDeploying, setIsDeploying] = useState(false);
  const { scrollYProgress } = useScroll();
  const scaleX = useSpring(scrollYProgress, {
    stiffness: 100,
    damping: 30,
    restDelta: 0.001
  });

  // Deployment Speed Test Logic
  useEffect(() => {
    let interval: any;
    if (isDeploying) {
      const startTime = Date.now();
      interval = setInterval(() => {
        setDeployTime((Date.now() - startTime) / 1000);
      }, 10);
      
      // Auto stop after a "fast" deploy
      setTimeout(() => {
        setIsDeploying(false);
        clearInterval(interval);
      }, Math.random() * 1000 + 500);
    }
    return () => clearInterval(interval);
  }, [isDeploying]);

  const handleDeploy = () => {
    setDeployTime(0);
    setIsDeploying(true);
  };

  return (
    <div className="min-h-screen relative overflow-x-hidden bg-bg">
      {/* Background Grid Lines */}
      <div className="fixed inset-0 grid-lines pointer-events-none z-0" />

      {/* Progress Bar */}
      <motion.div
        className="fixed top-0 left-0 right-0 h-1 bg-accent z-50 origin-left"
        style={{ scaleX }}
      />

      {/* Header / Navigation */}
      <header className="fixed top-0 w-full z-40 border-b border-white/10 bg-bg/80 backdrop-blur-md">
        <div className="max-w-7xl mx-auto px-6 h-16 flex items-center justify-between">
          <div className="flex items-center gap-2">
            <div className="w-8 h-8 bg-accent flex items-center justify-center">
              <span className="font-display font-bold italic text-black">MR</span>
            </div>
            <span className="font-display font-bold tracking-tighter text-xl hidden sm:block">
              RIDHO.SYS
            </span>
          </div>
          
          <div className="flex items-center gap-6">
            <div className="flex items-center gap-2 px-3 py-1 border border-accent/30 rounded-full bg-accent/5">
              <div className="w-2 h-2 bg-accent rounded-full animate-pulse" />
              <span className="text-[10px] font-mono uppercase tracking-widest text-accent">System Status: Online</span>
            </div>
          </div>
        </div>
      </header>

      <main className="relative z-10 pt-16">
        {/* Hero Section */}
        <section className="min-h-[90vh] flex flex-col justify-center px-6 max-w-7xl mx-auto relative">
          <motion.div 
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8 }}
            className="relative"
          >
            <div className="absolute -top-12 left-0 text-accent font-mono text-sm tracking-[0.3em] uppercase">
              [ Engineering Portfolio v2025 ]
            </div>
            <h1 className="text-[12vw] sm:text-[10vw] font-display font-black italic leading-[0.85] uppercase tracking-tighter">
              MUHAMMAD <br />
              <span className="text-accent">RIDHO</span> HANAFI
            </h1>
            <div className="mt-8 flex flex-col sm:flex-row sm:items-end justify-between gap-8">
              <div className="max-w-xl">
                <p className="text-xl sm:text-2xl font-light text-white/60 leading-tight">
                  TEKNIK INDUSTRI / SPECIALIST IN HIGH-SCALE WEB ARCHITECTURE AND INTERACTIVE DESIGN.
                </p>
              </div>
              <div className="flex gap-4">
                <a href="#contact" className="px-8 py-4 bg-accent text-black font-display font-bold italic uppercase hover:bg-white transition-colors">
                  Contact Me
                </a>
                <a href="#projects" className="px-8 py-4 border border-white/20 font-display font-bold italic uppercase hover:bg-white/10 transition-colors">
                  View Projects
                </a>
              </div>
            </div>
          </motion.div>

          {/* Deployment Widget (Absolute Positioned for Desktop) */}
          <div className="mt-20 sm:mt-0 sm:absolute sm:bottom-12 sm:left-6 w-full sm:w-64 p-4 border border-white/10 bg-white/5 backdrop-blur-sm">
            <div className="flex items-center justify-between mb-4">
              <span className="text-[10px] font-mono text-white/40 uppercase tracking-widest">Deployment Speed Test</span>
              <Activity size={14} className="text-accent" />
            </div>
            <div className="text-4xl font-display font-bold italic mb-4">
              {deployTime.toFixed(3)}s
            </div>
            <button 
              onClick={handleDeploy}
              disabled={isDeploying}
              className="w-full py-2 bg-accent/10 border border-accent/30 text-accent font-mono text-xs uppercase tracking-widest hover:bg-accent hover:text-black transition-all disabled:opacity-50"
            >
              {isDeploying ? 'DEPLOYING...' : 'START DEPLOY'}
            </button>
          </div>
        </section>

        {/* About Section */}
        <section className="py-32 px-6 border-y border-white/10 bg-white/[0.02]">
          <div className="max-w-7xl mx-auto grid grid-cols-1 lg:grid-cols-2 gap-16">
            <div>
              <h2 className="text-5xl font-display font-black italic uppercase mb-8 flex items-center gap-4">
                <span className="text-accent">01/</span> Philosophy
              </h2>
              <div className="space-y-6 text-lg text-white/70 leading-relaxed">
                <p>
                  Dalam dunia teknik industri dan arsitektur digital, kecepatan bukanlah apa-apa tanpa presisi. Saya menyebutnya <span className="text-white font-bold italic">"High-Octane Execution"</span>. 
                </p>
                <p>
                  Filosofi saya berakar pada optimasi sistem. Baik itu lini produksi fisik maupun infrastruktur cloud yang kompleks, tujuannya tetap sama: meminimalkan hambatan dan memaksimalkan output. Saya membangun produk digital dengan mentalitas seorang engineer—setiap baris kode adalah komponen dalam mesin yang harus berjalan tanpa cacat.
                </p>
              </div>
            </div>
            <div className="grid grid-cols-2 gap-4">
              {[
                { label: 'Efficiency', value: '99.9%', icon: Zap },
                { label: 'Precision', value: '0.001mm', icon: Maximize2 },
                { label: 'Uptime', value: '24/7', icon: Monitor },
                { label: 'Scale', value: 'Infinite', icon: Layers },
              ].map((stat, i) => (
                <div key={i} className="p-6 border border-white/10 bg-white/5 flex flex-col justify-between">
                  <stat.icon className="text-accent mb-4" size={24} />
                  <div>
                    <div className="text-[10px] font-mono text-white/40 uppercase tracking-widest">{stat.label}</div>
                    <div className="text-2xl font-display font-bold italic">{stat.value}</div>
                  </div>
                </div>
              ))}
            </div>
          </div>
        </section>

        {/* Experience Grid */}
        <section className="py-32 px-6 max-w-7xl mx-auto">
          <h2 className="text-5xl font-display font-black italic uppercase mb-16 flex items-center gap-4">
            <span className="text-accent">02/</span> Experience
          </h2>
          <div className="grid grid-cols-1 md:grid-cols-2 gap-px bg-white/10 border border-white/10">
            {[
              { year: '2023 - Present', role: 'Lead Systems Architect', company: 'TechNova Solutions', desc: 'Merancang infrastruktur mikroservis skala besar untuk klien Fortune 500.' },
              { year: '2021 - 2023', role: 'Industrial Engineer', company: 'Global Manufacturing Corp', desc: 'Optimasi alur kerja produksi menggunakan metodologi Lean Six Sigma.' },
              { year: '2019 - 2021', role: 'Fullstack Developer', company: 'Creative Pulse Agency', desc: 'Membangun dashboard analitik real-time dengan performa tinggi.' },
              { year: '2018 - 2019', role: 'Junior Web Engineer', company: 'StartUp Hub', desc: 'Fokus pada optimasi frontend dan integrasi API pihak ketiga.' },
            ].map((exp, i) => (
              <div key={i} className="p-8 bg-bg hover:bg-white/[0.03] transition-colors group">
                <div className="text-accent font-mono text-xs mb-2">{exp.year}</div>
                <h3 className="text-2xl font-display font-bold italic uppercase group-hover:text-accent transition-colors">{exp.role}</h3>
                <div className="text-white/40 font-mono text-sm mb-4 uppercase tracking-widest">{exp.company}</div>
                <p className="text-white/60">{exp.desc}</p>
              </div>
            ))}
          </div>
        </section>

        {/* Projects Showcase (Bento Grid) */}
        <section id="projects" className="py-32 px-6 max-w-7xl mx-auto">
          <h2 className="text-5xl font-display font-black italic uppercase mb-16 flex items-center gap-4">
            <span className="text-accent">03/</span> Projects
          </h2>
          <div className="grid grid-cols-1 md:grid-cols-12 gap-4">
            {/* Project 1 - Large */}
            <motion.div 
              whileHover={{ y: -5 }}
              className="md:col-span-8 p-8 border border-white/10 bg-white/5 relative group overflow-hidden min-h-[400px] flex flex-col justify-end"
            >
              <div className="absolute top-0 right-0 p-4 opacity-20 group-hover:opacity-100 transition-opacity">
                <ArrowUpRight size={32} />
              </div>
              <div className="relative z-10">
                <div className="flex gap-2 mb-4">
                  {['React', 'Node.js', 'AWS'].map(tag => (
                    <span key={tag} className="px-2 py-1 border border-accent/30 text-[10px] font-mono text-accent uppercase">{tag}</span>
                  ))}
                </div>
                <h3 className="text-4xl font-display font-black italic uppercase mb-2">Omni-Channel Logistics Engine</h3>
                <p className="text-white/60 max-w-md">Sistem manajemen logistik real-time yang menangani 1M+ transaksi per hari.</p>
              </div>
              <div className="absolute inset-0 bg-gradient-to-t from-bg to-transparent opacity-60" />
            </motion.div>

            {/* Project 2 - Small */}
            <motion.div 
              whileHover={{ y: -5 }}
              className="md:col-span-4 p-8 border border-white/10 bg-accent/5 flex flex-col justify-between"
            >
              <Cpu className="text-accent" size={40} />
              <div>
                <div className="flex gap-2 mb-4">
                  {['Go', 'Docker'].map(tag => (
                    <span key={tag} className="px-2 py-1 border border-white/20 text-[10px] font-mono text-white/40 uppercase">{tag}</span>
                  ))}
                </div>
                <h3 className="text-2xl font-display font-bold italic uppercase">Edge Compute Node</h3>
                <p className="text-sm text-white/60 mt-2">Optimasi latensi untuk pemrosesan data di level hardware.</p>
              </div>
            </motion.div>

            {/* Project 3 - Small */}
            <motion.div 
              whileHover={{ y: -5 }}
              className="md:col-span-4 p-8 border border-white/10 bg-white/5 flex flex-col justify-between"
            >
              <Database className="text-accent" size={40} />
              <div>
                <h3 className="text-2xl font-display font-bold italic uppercase">Data Pipeline V2</h3>
                <p className="text-sm text-white/60 mt-2">Automasi ETL untuk dataset industri manufaktur.</p>
              </div>
            </motion.div>

            {/* Project 4 - Large */}
            <motion.div 
              whileHover={{ y: -5 }}
              className="md:col-span-8 p-8 border border-white/10 bg-white/5 relative group overflow-hidden min-h-[300px] flex flex-col justify-center items-center text-center"
            >
              <div className="relative z-10">
                <div className="flex justify-center gap-2 mb-4">
                  {['Three.js', 'Typescript'].map(tag => (
                    <span key={tag} className="px-2 py-1 border border-accent/30 text-[10px] font-mono text-accent uppercase">{tag}</span>
                  ))}
                </div>
                <h3 className="text-4xl font-display font-black italic uppercase mb-2">Digital Twin Factory</h3>
                <p className="text-white/60 max-w-lg mx-auto">Visualisasi 3D real-time dari lini produksi pabrik untuk monitoring jarak jauh.</p>
              </div>
            </motion.div>
          </div>
        </section>

        {/* Services Section */}
        <section className="py-32 px-6 bg-accent text-black">
          <div className="max-w-7xl mx-auto">
            <h2 className="text-5xl font-display font-black italic uppercase mb-16 flex items-center gap-4">
              <span className="opacity-30">04/</span> Services
            </h2>
            <div className="grid grid-cols-1 md:grid-cols-3 gap-12">
              {[
                { title: 'Web Development', icon: Terminal, desc: 'Membangun aplikasi web berperforma tinggi dengan arsitektur modern.' },
                { title: 'UI/UX Audit', icon: Settings, desc: 'Analisis mendalam terhadap pengalaman pengguna dan optimasi konversi.' },
                { title: 'Performance Optimization', icon: Zap, desc: 'Mempercepat aplikasi Anda hingga batas maksimal untuk retensi user.' },
              ].map((service, i) => (
                <div key={i} className="space-y-4">
                  <service.icon size={48} strokeWidth={2.5} />
                  <h3 className="text-3xl font-display font-bold italic uppercase">{service.title}</h3>
                  <p className="text-black/70 text-lg font-medium">{service.desc}</p>
                </div>
              ))}
            </div>
          </div>
        </section>

        {/* Education & Certs */}
        <section className="py-32 px-6 max-w-7xl mx-auto">
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-16">
            <div>
              <h2 className="text-4xl font-display font-black italic uppercase mb-8">Education</h2>
              <div className="p-8 border border-white/10 bg-white/5">
                <div className="text-accent font-mono text-xs mb-2">2017 - 2021</div>
                <h3 className="text-2xl font-display font-bold italic uppercase">Teknik Industri</h3>
                <div className="text-white/40 font-mono text-sm uppercase tracking-widest">Universitas Indonesia</div>
              </div>
            </div>
            <div>
              <h2 className="text-4xl font-display font-black italic uppercase mb-8">Certifications</h2>
              <div className="space-y-4">
                {[
                  'AWS Certified Solutions Architect',
                  'Google Professional Cloud Developer',
                  'Lean Six Sigma Green Belt',
                  'Advanced React & Design Patterns'
                ].map((cert, i) => (
                  <div key={i} className="p-4 border border-white/10 flex items-center justify-between hover:bg-white/5 transition-colors">
                    <span className="font-display font-bold italic uppercase">{cert}</span>
                    <ArrowUpRight size={16} className="text-accent" />
                  </div>
                ))}
              </div>
            </div>
          </div>
        </section>

        {/* Contact Section */}
        <section id="contact" className="py-32 px-6 max-w-7xl mx-auto border-t border-white/10">
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-16">
            <div>
              <h2 className="text-6xl font-display font-black italic uppercase mb-8">Let's Build <br /><span className="text-accent">The Future.</span></h2>
              <p className="text-white/60 text-xl mb-12">Siap untuk mengoptimalkan sistem Anda? Hubungi saya untuk kolaborasi atau sekadar diskusi teknis.</p>
              <div className="flex gap-8">
                <a href="#" className="p-4 border border-white/10 hover:bg-accent hover:text-black transition-all">
                  <Linkedin size={32} />
                </a>
                <a href="#" className="p-4 border border-white/10 hover:bg-accent hover:text-black transition-all">
                  <Github size={32} />
                </a>
                <a href="#" className="p-4 border border-white/10 hover:bg-accent hover:text-black transition-all">
                  <Instagram size={32} />
                </a>
                <a href="mailto:abdulazisy122@gmail.com" className="p-4 border border-white/10 hover:bg-accent hover:text-black transition-all">
                  <Mail size={32} />
                </a>
              </div>
            </div>
            <form className="space-y-6" onSubmit={(e) => e.preventDefault()}>
              <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                <div className="space-y-2">
                  <label className="text-[10px] font-mono text-white/40 uppercase tracking-widest">Name</label>
                  <input type="text" className="w-full bg-white/5 border border-white/10 p-4 focus:border-accent outline-none transition-colors" placeholder="John Doe" />
                </div>
                <div className="space-y-2">
                  <label className="text-[10px] font-mono text-white/40 uppercase tracking-widest">Email</label>
                  <input type="email" className="w-full bg-white/5 border border-white/10 p-4 focus:border-accent outline-none transition-colors" placeholder="john@example.com" />
                </div>
              </div>
              <div className="space-y-2">
                <label className="text-[10px] font-mono text-white/40 uppercase tracking-widest">Message</label>
                <textarea rows={4} className="w-full bg-white/5 border border-white/10 p-4 focus:border-accent outline-none transition-colors" placeholder="Tell me about your project..." />
              </div>
              <button className="w-full py-4 bg-accent text-black font-display font-bold italic uppercase hover:bg-white transition-colors flex items-center justify-center gap-2">
                Send Transmission <Play size={16} fill="currentColor" />
              </button>
            </form>
          </div>
        </section>
      </main>

      {/* Footer Marquee */}
      <footer className="border-t border-white/10 bg-bg py-8 overflow-hidden">
        <div className="flex whitespace-nowrap animate-marquee">
          {[...Array(10)].map((_, i) => (
            <div key={i} className="flex items-center gap-8 px-4">
              <span className="text-4xl font-display font-black italic uppercase text-white/10">REACT</span>
              <span className="text-4xl font-display font-black italic uppercase text-accent">/</span>
              <span className="text-4xl font-display font-black italic uppercase text-white/10">NEXT.JS</span>
              <span className="text-4xl font-display font-black italic uppercase text-accent">/</span>
              <span className="text-4xl font-display font-black italic uppercase text-white/10">TAILWIND</span>
              <span className="text-4xl font-display font-black italic uppercase text-accent">/</span>
              <span className="text-4xl font-display font-black italic uppercase text-white/10">TYPESCRIPT</span>
              <span className="text-4xl font-display font-black italic uppercase text-accent">/</span>
              <span className="text-4xl font-display font-black italic uppercase text-white/10">GO</span>
              <span className="text-4xl font-display font-black italic uppercase text-accent">/</span>
              <span className="text-4xl font-display font-black italic uppercase text-white/10">AWS</span>
              <span className="text-4xl font-display font-black italic uppercase text-accent">/</span>
              <span className="text-4xl font-display font-black italic uppercase text-white/10">DOCKER</span>
              <span className="text-4xl font-display font-black italic uppercase text-accent">/</span>
            </div>
          ))}
        </div>
        <div className="max-w-7xl mx-auto px-6 mt-8 flex flex-col sm:flex-row justify-between items-center gap-4 text-[10px] font-mono text-white/20 uppercase tracking-[0.2em]">
          <span>© 2025 MUHAMMAD RIDHO HANAFI. ALL RIGHTS RESERVED.</span>
          <span>DESIGNED FOR HIGH-OCTANE EXECUTION.</span>
        </div>
      </footer>
    </div>
  );
}
