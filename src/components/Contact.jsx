import { motion } from 'framer-motion';
import { Mail, Phone, Send, FileText } from 'lucide-react';

const Github = ({ size }) => (
  <svg xmlns="http://www.w3.org/2000/svg" width={size} height={size} viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
    <path d="M15 22v-4a4.8 4.8 0 0 0-1-3.2c3-.3 6-1.5 6-6.5a4.6 4.6 0 0 0-1.3-3.2 4.2 4.2 0 0 0-.1-3.2s-1.1-.3-3.5 1.3a12.3 12.3 0 0 0-6.2 0C6.5 2.8 5.4 3.1 5.4 3.1a4.2 4.2 0 0 0-.1 3.2A4.6 4.6 0 0 0 4 9.5c0 5 3 6.2 6 6.5a4.8 4.8 0 0 0-1 3.2v4"></path>
  </svg>
);

const Linkedin = ({ size }) => (
  <svg xmlns="http://www.w3.org/2000/svg" width={size} height={size} viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
    <path d="M16 8a6 6 0 0 1 6 6v7h-4v-7a2 2 0 0 0-2-2 2 2 0 0 0-2 2v7h-4v-7a6 6 0 0 1 6-6z"></path>
    <rect x="2" y="9" width="4" height="12"></rect>
    <circle cx="4" cy="4" r="2"></circle>
  </svg>
);

const Youtube = ({ size }) => (
  <svg xmlns="http://www.w3.org/2000/svg" width={size} height={size} viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
    <path d="M22.54 6.42a2.78 2.78 0 0 0-1.94-2C18.88 4 12 4 12 4s-6.88 0-8.6.46a2.78 2.78 0 0 0-1.94 2A29 29 0 0 0 1 11.75a29 29 0 0 0 .46 5.33A2.78 2.78 0 0 0 3.4 19c1.72.46 8.6.46 8.6.46s6.88 0 8.6-.46a2.78 2.78 0 0 0 1.94-2 29 29 0 0 0 .46-5.25 29 29 0 0 0-.46-5.33z"></path>
    <polygon points="9.75 15.02 15.5 11.75 9.75 8.48 9.75 15.02"></polygon>
  </svg>
);

const contactInfo = [
  {
    icon: <Mail size={20} />,
    label: 'Email',
    value: 'mohdsameeralam24@gmail.com',
    href: 'mailto:mohdsameeralam24@gmail.com'
  },
  {
    icon: <Phone size={20} />,
    label: 'Phone',
    value: '+91 6396837334',
    href: 'tel:+916396837334'
  },
  {
    icon: <Linkedin size={20} />,
    label: 'LinkedIn',
    value: 'Sameer Alam',
    href: 'https://www.linkedin.com/in/sameer-alam-a14797314',
    target: '_blank'
  },
  {
    icon: <Github size={20} />,
    label: 'GitHub',
    value: 'Sameer7a',
    href: 'https://github.com/Sameer7a',
    target: '_blank'
  },
  {
    icon: <Youtube size={20} />,
    label: 'YouTube',
    value: '@expressvtu4all',
    href: 'https://youtube.com/@expressvtu4all',
    target: '_blank'
  },
  {
    icon: <FileText size={20} />,
    label: 'Resume',
    value: 'View / Download PDF',
    href: '/Sameer.resume.pdf',
    target: '_blank'
  }
];

export default function Contact() {
  return (
    <section id="contact" className="py-24 relative">
      <div className="container mx-auto px-6 lg:px-12">
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.6 }}
          className="text-center mb-16"
        >
          <h2 className="text-3xl md:text-4xl font-bold mb-4">
            Get in <span className="text-[var(--color-primary)]">Touch</span>
          </h2>
          <p className="text-gray-400 max-w-2xl mx-auto">
            Have a project in mind or looking for a developer? Let's talk about how we can build something amazing together.
          </p>
        </motion.div>

        <div className="grid lg:grid-cols-5 gap-12">
          {/* Contact Information Grid */}
          <motion.div
            initial={{ opacity: 0, x: -30 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.6 }}
            className="lg:col-span-2 space-y-6"
          >
            <h3 className="text-2xl font-bold mb-6">Contact Information</h3>
            <div className="grid gap-4">
              {contactInfo.map((info) => (
                <a
                  key={info.label}
                  href={info.href}
                  target={info.target}
                  rel={info.target === '_blank' ? 'noopener noreferrer' : undefined}
                  className="glass p-4 rounded-xl flex items-center gap-4 hover:border-[var(--color-primary)] transition-colors group hover:neon-box duration-500"
                >
                  <div className="w-10 h-10 rounded-full bg-[var(--color-primary)]/10 text-[var(--color-primary)] flex items-center justify-center group-hover:bg-[var(--color-primary)] group-hover:text-black transition-colors">
                    {info.icon}
                  </div>
                  <div>
                    <p className="text-sm text-gray-400">{info.label}</p>
                    <p className="font-medium text-gray-200 group-hover:text-[var(--color-primary)] transition-colors">
                      {info.value}
                    </p>
                  </div>
                </a>
              ))}
            </div>
          </motion.div>

          {/* Contact Form */}
          <motion.div
            initial={{ opacity: 0, x: 30 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.6 }}
            className="lg:col-span-3 glass p-8 rounded-2xl"
          >
            <h3 className="text-2xl font-bold mb-6">Send Me a Message</h3>
            <form className="space-y-6" onSubmit={(e) => e.preventDefault()}>
              <div className="grid md:grid-cols-2 gap-6">
                <div className="space-y-2">
                  <label htmlFor="name" className="text-sm text-gray-400">Your Name</label>
                  <input
                    type="text"
                    id="name"
                    className="w-full bg-[var(--color-background)] border border-[var(--color-card-border)] rounded-lg px-4 py-3 text-white focus:outline-none focus:border-[var(--color-primary)] transition-colors"
                    placeholder="John Doe"
                  />
                </div>
                <div className="space-y-2">
                  <label htmlFor="email" className="text-sm text-gray-400">Your Email</label>
                  <input
                    type="email"
                    id="email"
                    className="w-full bg-[var(--color-background)] border border-[var(--color-card-border)] rounded-lg px-4 py-3 text-white focus:outline-none focus:border-[var(--color-primary)] transition-colors"
                    placeholder="john@example.com"
                  />
                </div>
              </div>
              <div className="space-y-2">
                <label htmlFor="message" className="text-sm text-gray-400">Message</label>
                <textarea
                  id="message"
                  rows="5"
                  className="w-full bg-[var(--color-background)] border border-[var(--color-card-border)] rounded-lg px-4 py-3 text-white focus:outline-none focus:border-[var(--color-primary)] transition-colors resize-none"
                  placeholder="How can I help you?"
                ></textarea>
              </div>
              <button
                type="submit"
                className="w-full bg-[var(--color-primary)] text-black font-semibold py-3 px-6 rounded-lg hover:bg-[var(--color-primary-dark)] transition-colors flex items-center justify-center gap-2"
              >
                Send Message
                <Send size={18} />
              </button>
            </form>
          </motion.div>
        </div>

        {/* YouTube DSA Videos */}
        <motion.div
          initial={{ opacity: 0, y: 40 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.8 }}
          className="mt-32 relative"
        >
          {/* Animated Background Blur for YouTube Section */}
          <div className="absolute inset-0 bg-gradient-to-r from-red-500/10 via-purple-500/10 to-blue-500/10 blur-[80px] -z-10 rounded-full" />
          
          <div className="text-center mb-12">
            <div className="inline-flex items-center justify-center gap-2 px-4 py-2 rounded-full glass border border-[var(--color-primary)]/30 text-[var(--color-primary)] mb-6 text-sm font-medium">
              <Youtube size={16} className="text-red-500" />
              <span>2.5K+ Subscribers &middot; 500K+ Views</span>
            </div>
            <h3 className="text-3xl md:text-5xl font-bold mb-4 tracking-tight">
              Master <span className="neon-text text-[var(--color-primary)]">Maths Concept</span> along with <span className="neon-text text-[var(--color-secondary)]">DSA</span>
            </h3>
            <p className="text-gray-400 max-w-2xl mx-auto text-lg">
              Dive deep into complex Engineering Mathematics and Computer Science concepts with my structured video tutorials.
            </p>
          </div>

          <div className="grid md:grid-cols-2 gap-10 max-w-6xl mx-auto">
            {/* Video 1 */}
            <div className="group relative">
              <div className="absolute -inset-1 bg-gradient-to-r from-[var(--color-primary)] to-purple-600 rounded-2xl blur opacity-25 group-hover:opacity-75 transition duration-1000 group-hover:duration-200"></div>
              <div className="relative glass p-3 rounded-2xl flex flex-col h-full bg-[#111]/80 backdrop-blur-xl border border-white/10">
                <div className="rounded-xl overflow-hidden aspect-video relative group-hover:scale-[1.02] transition-transform duration-500">
                  <iframe 
                    width="100%" 
                    height="100%" 
                    src="https://www.youtube.com/embed/vQ838N_1d_8" 
                    title="YouTube video player" 
                    frameBorder="0" 
                    allow="accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture" 
                    allowFullScreen
                    className="absolute inset-0 w-full h-full"
                  ></iframe>
                </div>
                <div className="p-4 mt-2">
                  <h4 className="text-xl font-bold text-gray-100 mb-2 group-hover:text-[var(--color-primary)] transition-colors">Mathematics & DSA Foundation</h4>
                  <p className="text-sm text-gray-400">Master foundational mathematical concepts essential for logical problem solving and algorithms.</p>
                </div>
              </div>
            </div>

            {/* Video 2 */}
            <div className="group relative">
              <div className="absolute -inset-1 bg-gradient-to-r from-purple-600 to-[var(--color-secondary)] rounded-2xl blur opacity-25 group-hover:opacity-75 transition duration-1000 group-hover:duration-200"></div>
              <div className="relative glass p-3 rounded-2xl flex flex-col h-full bg-[#111]/80 backdrop-blur-xl border border-white/10">
                <div className="rounded-xl overflow-hidden aspect-video relative group-hover:scale-[1.02] transition-transform duration-500">
                  <iframe 
                    width="100%" 
                    height="100%" 
                    src="https://www.youtube.com/embed/rAXiaylFKwo" 
                    title="YouTube video player" 
                    frameBorder="0" 
                    allow="accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture" 
                    allowFullScreen
                    className="absolute inset-0 w-full h-full"
                  ></iframe>
                </div>
                <div className="p-4 mt-2">
                  <h4 className="text-xl font-bold text-gray-100 mb-2 group-hover:text-[var(--color-primary)] transition-colors">Advanced Problem Solving</h4>
                  <p className="text-sm text-gray-400">Deep dive into advanced mathematical problem solving integrated with core DSA.</p>
                </div>
              </div>
            </div>

            {/* Video 3 */}
            <div className="group relative">
              <div className="absolute -inset-1 bg-gradient-to-r from-[var(--color-primary)] to-[var(--color-secondary)] rounded-2xl blur opacity-25 group-hover:opacity-75 transition duration-1000 group-hover:duration-200"></div>
              <div className="relative glass p-3 rounded-2xl flex flex-col h-full bg-[#111]/80 backdrop-blur-xl border border-white/10">
                <div className="rounded-xl overflow-hidden aspect-video relative group-hover:scale-[1.02] transition-transform duration-500">
                  <iframe 
                    width="100%" 
                    height="100%" 
                    src="https://www.youtube.com/embed/qrAHrzCq_Xw" 
                    title="YouTube video player" 
                    frameBorder="0" 
                    allow="accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture" 
                    allowFullScreen
                    className="absolute inset-0 w-full h-full"
                  ></iframe>
                </div>
                <div className="p-4 mt-2">
                  <h4 className="text-xl font-bold text-gray-100 mb-2 group-hover:text-[var(--color-primary)] transition-colors">Arrays & Hashing Mastery</h4>
                  <p className="text-sm text-gray-400">Learn the foundational patterns to solve complex array problems efficiently.</p>
                </div>
              </div>
            </div>

            {/* Video 4 */}
            <div className="group relative">
              <div className="absolute -inset-1 bg-gradient-to-r from-blue-600 to-purple-600 rounded-2xl blur opacity-25 group-hover:opacity-75 transition duration-1000 group-hover:duration-200"></div>
              <div className="relative glass p-3 rounded-2xl flex flex-col h-full bg-[#111]/80 backdrop-blur-xl border border-white/10">
                <div className="rounded-xl overflow-hidden aspect-video relative group-hover:scale-[1.02] transition-transform duration-500">
                  <iframe 
                    width="100%" 
                    height="100%" 
                    src="https://www.youtube.com/embed/xl12V-ltt4E" 
                    title="YouTube video player" 
                    frameBorder="0" 
                    allow="accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture" 
                    allowFullScreen
                    className="absolute inset-0 w-full h-full"
                  ></iframe>
                </div>
                <div className="p-4 mt-2">
                  <h4 className="text-xl font-bold text-gray-100 mb-2 group-hover:text-[var(--color-primary)] transition-colors">Dynamic Programming Unlocked</h4>
                  <p className="text-sm text-gray-400">Demystifying DP through tabulation and memoization strategies.</p>
                </div>
              </div>
            </div>
          </div>
          
          <div className="mt-12 text-center">
            <a 
              href="https://youtube.com/@expressvtu4all" 
              target="_blank" 
              rel="noopener noreferrer"
              className="inline-flex items-center gap-2 px-8 py-3 rounded-full bg-white/5 border border-white/10 hover:bg-red-500/20 hover:border-red-500/50 hover:text-red-400 transition-all duration-300 font-medium"
            >
              <Youtube size={20} />
              View More on YouTube
            </a>
          </div>
        </motion.div>
      </div>
    </section>
  );
}
