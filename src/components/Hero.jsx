import { motion } from 'framer-motion';
import { ArrowRight, Download } from 'lucide-react';

export default function Hero() {
  return (
    <section
      id="home"
      className="min-h-screen flex items-center justify-center pt-20 relative overflow-hidden"
    >
      {/* Dynamic Background Particles */}
      {[...Array(20)].map((_, i) => (
        <motion.div
          key={i}
          initial={{ opacity: 0, y: Math.random() * 100 }}
          animate={{ 
            opacity: [0, 0.5, 0], 
            y: [Math.random() * 100, Math.random() * -200],
            x: Math.random() * 100 - 50
          }}
          transition={{ 
            duration: Math.random() * 10 + 10, 
            repeat: Infinity, 
            delay: Math.random() * 5 
          }}
          className="absolute w-1 h-1 bg-[var(--color-primary)] rounded-full blur-[1px]"
          style={{
            left: `${Math.random() * 100}%`,
            top: `${Math.random() * 100}%`
          }}
        />
      ))}

      {/* Glowing orbs */}
      <motion.div 
        animate={{ scale: [1, 1.2, 1], opacity: [0.2, 0.4, 0.2] }}
        transition={{ duration: 8, repeat: Infinity }}
        className="absolute top-1/4 left-1/4 w-[30rem] h-[30rem] bg-[var(--color-primary)]/20 rounded-full blur-[120px] -z-10" 
      />
      <motion.div 
        animate={{ scale: [1, 1.3, 1], opacity: [0.2, 0.5, 0.2] }}
        transition={{ duration: 10, repeat: Infinity, delay: 2 }}
        className="absolute bottom-1/4 right-1/4 w-[30rem] h-[30rem] bg-[var(--color-secondary)]/20 rounded-full blur-[120px] -z-10" 
      />

      <div className="container mx-auto px-6 lg:px-12 grid lg:grid-cols-2 gap-12 items-center">
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8, ease: 'easeOut' }}
          className="flex flex-col space-y-6 text-center lg:text-left"
        >
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            transition={{ delay: 0.2, duration: 0.8 }}
            className="inline-block px-4 py-1.5 rounded-full border border-[var(--color-card-border)] bg-[var(--color-card)] backdrop-blur-sm text-sm font-medium text-[var(--color-primary)] w-fit mx-auto lg:mx-0"
          >
            Available for opportunities
          </motion.div>
          
          <h1 className="text-5xl lg:text-7xl font-bold tracking-tight leading-tight">
            Hi, I'm <br />
            <span className="neon-text text-[var(--color-primary)]">Sameer Alam</span>
          </h1>
          
          <p className="text-lg lg:text-xl text-gray-400 max-w-xl mx-auto lg:mx-0">
            Dedicated software engineer and web developer by day, content creator by night—building modern, high-performance digital products and documenting the journey for the next generation of devs.
          </p>
          
          <div className="flex flex-col sm:flex-row items-center gap-4 justify-center lg:justify-start pt-4">
            <a
              href="#projects"
              className="px-8 py-3 rounded-full bg-[var(--color-primary)] text-black font-semibold hover:bg-[var(--color-primary-dark)] transition-colors duration-300 flex items-center gap-2"
            >
              View My Work
              <ArrowRight size={18} />
            </a>
            <a
              href="#contact"
              className="px-8 py-3 rounded-full bg-transparent border border-[var(--color-primary)] text-[var(--color-primary)] font-semibold hover:bg-[var(--color-primary)]/10 transition-colors duration-300 neon-box flex items-center gap-2"
            >
              Contact Me
            </a>
          </div>
          
          <motion.div 
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            transition={{ delay: 0.6 }}
            className="pt-8"
          >
            <a 
              href="/Sameer.resume.pdf" 
              download="Sameer.resume.pdf"
              className="flex items-center gap-2 text-sm text-gray-400 hover:text-[var(--color-primary)] transition-colors mx-auto lg:mx-0"
            >
              <Download size={16} />
              Download Resume
            </a>
          </motion.div>
        </motion.div>

        <motion.div
          initial={{ opacity: 0, scale: 0.9 }}
          animate={{ opacity: 1, scale: 1, y: [0, -20, 0] }}
          transition={{ 
            opacity: { duration: 0.8, delay: 0.2 },
            scale: { duration: 0.8, delay: 0.2 },
            y: { duration: 6, repeat: Infinity, ease: "easeInOut" }
          }}
          className="relative flex justify-center"
        >
          {/* Animated pulsing rings */}
          <div className="absolute inset-0 rounded-full animate-ping opacity-30 bg-[var(--color-primary)]" style={{ animationDuration: '3s' }}></div>
          <div className="absolute inset-[-20px] rounded-full animate-pulse opacity-20 bg-[var(--color-secondary)]" style={{ animationDuration: '4s' }}></div>
          
          <div className="w-72 h-72 lg:w-96 lg:h-96 rounded-full p-2 neon-box bg-gradient-to-tr from-[var(--color-primary)] via-[var(--color-secondary)] to-[var(--color-primary-dark)] relative z-10 shadow-[0_0_50px_rgba(0,240,255,0.4)] hover:shadow-[0_0_80px_rgba(255,0,234,0.6)] transition-shadow duration-700">
            <div className="w-full h-full bg-[#111] rounded-full overflow-hidden border-4 border-black relative">
              <img
                src="https://i.ibb.co/cKG5D61P/Sameer-image1.jpg"
                alt="Sameer Alam"
                className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-500"
              />
              <div className="absolute inset-0 bg-gradient-to-t from-black/40 to-transparent"></div>
            </div>
          </div>
        </motion.div>
      </div>
    </section>
  );
}
