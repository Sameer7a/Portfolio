import { motion } from 'framer-motion';
import { ExternalLink } from 'lucide-react';

const Github = ({ size }) => (
  <svg xmlns="http://www.w3.org/2000/svg" width={size} height={size} viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
    <path d="M15 22v-4a4.8 4.8 0 0 0-1-3.2c3-.3 6-1.5 6-6.5a4.6 4.6 0 0 0-1.3-3.2 4.2 4.2 0 0 0-.1-3.2s-1.1-.3-3.5 1.3a12.3 12.3 0 0 0-6.2 0C6.5 2.8 5.4 3.1 5.4 3.1a4.2 4.2 0 0 0-.1 3.2A4.6 4.6 0 0 0 4 9.5c0 5 3 6.2 6 6.5a4.8 4.8 0 0 0-1 3.2v4"></path>
  </svg>
);

const techLinks = {
  'Node.js': 'https://nodejs.org/',
  'Express': 'https://expressjs.com/',
  'EJS': 'https://ejs.co/',
  'MongoDB': 'https://www.mongodb.com/',
  'Tailwind CSS': 'https://tailwindcss.com/',
  'Tailwind': 'https://tailwindcss.com/',
  'Python': 'https://www.python.org/',
  'TensorFlow': 'https://www.tensorflow.org/',
  'OpenCV': 'https://opencv.org/',
  'React': 'https://react.dev/',
  'Next.js': 'https://nextjs.org/',
  'Socket.io': 'https://socket.io/',
  'Supabase': 'https://supabase.com/',
  'TensorFlow.js': 'https://www.tensorflow.org/js',
  'WebGL': 'https://developer.mozilla.org/en-US/docs/Web/API/WebGL_API',
  'BroadcastChannel': 'https://developer.mozilla.org/en-US/docs/Web/API/BroadcastChannel'
};

const projects = [
  {
    id: 1,
    title: 'BidZo',
    description: 'A comprehensive bidding platform allowing users to engage in real-time auctions, place bids, and track their favorite items with a seamless UI and robust backend.',
    tech: ['Node.js', 'Express', 'EJS', 'MongoDB', 'Tailwind CSS'],
    github: 'https://github.com/Sameer7a/BidZo',
    demo: '#',
    image: 'https://images.unsplash.com/photo-1555421689-491a97ff2040?ixlib=rb-4.0.3&auto=format&fit=crop&w=800&q=80'
  },
  {
    id: 2,
    title: 'AI Video Analytics Pipeline',
    description: 'An intelligent video processing pipeline utilizing TensorFlow.js and WebGL to run real-time object detection directly in the browser.',
    tech: ['TensorFlow.js', 'WebGL', 'React', 'Tailwind CSS'],
    github: '#',
    demo: '/ai-demo/index.html',
    image: 'https://images.unsplash.com/photo-1620712943543-bcc4688e7485?ixlib=rb-4.0.3&auto=format&fit=crop&w=800&q=80'
  },
  {
    id: 3,
    title: 'Real-time Chat App',
    description: 'A responsive messaging application featuring real-time bidirectional cross-tab communication and an intelligent Echo Bot.',
    tech: ['React', 'Tailwind CSS', 'BroadcastChannel'],
    github: '#',
    demo: '/chat-demo/index.html',
    image: 'https://images.unsplash.com/photo-1611162617474-5b21e879e113?ixlib=rb-4.0.3&auto=format&fit=crop&w=800&q=80'
  }
];

export default function Projects() {
  return (
    <section id="projects" className="py-24 relative">
      <div className="container mx-auto px-6 lg:px-12">
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.6 }}
          className="text-center mb-16"
        >
          <h2 className="text-3xl md:text-4xl font-bold mb-4">
            Featured <span className="text-[var(--color-primary)]">Projects</span>
          </h2>
          <p className="text-gray-400 max-w-2xl mx-auto">
            A selection of my recent work, showcasing both full-stack applications and AI-driven solutions.
          </p>
        </motion.div>

        <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-8">
          {projects.map((project, idx) => (
            <motion.div
              key={project.id}
              initial={{ opacity: 0, y: 30 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.5, delay: idx * 0.1 }}
              className="glass rounded-2xl overflow-hidden group flex flex-col h-full hover:neon-box hover:border-[var(--color-primary)] transition-all duration-500"
            >
              <div className="relative h-48 overflow-hidden">
                <div className="absolute inset-0 bg-black/40 group-hover:bg-transparent transition-colors duration-300 z-10" />
                <img 
                  src={project.image} 
                  alt={project.title} 
                  className="w-full h-full object-cover group-hover:scale-110 transition-transform duration-700"
                />
              </div>
              
              <div className="p-6 flex flex-col flex-grow relative">
                <div className="absolute -top-6 right-6 flex gap-3 z-20">
                  {project.github !== '#' && (
                    <a 
                      href={project.github}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="w-12 h-12 rounded-full bg-[var(--color-background)] border border-[var(--color-card-border)] flex items-center justify-center text-white hover:text-[var(--color-primary)] hover:border-[var(--color-primary)] transition-all duration-300 shadow-lg"
                    >
                      <Github size={20} />
                    </a>
                  )}
                  {project.demo !== '#' && (
                    <a 
                      href={project.demo}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="w-12 h-12 rounded-full bg-[var(--color-primary)] text-black flex items-center justify-center hover:bg-white transition-all duration-300 shadow-lg"
                    >
                      <ExternalLink size={20} />
                    </a>
                  )}
                </div>

                <h3 className="text-xl font-bold mt-4 mb-2 group-hover:text-[var(--color-primary)] transition-colors">
                  {project.title}
                </h3>
                <p className="text-gray-400 text-sm mb-6 flex-grow">
                  {project.description}
                </p>
                
                <div className="flex flex-wrap gap-2 mt-auto pt-4 border-t border-[var(--color-card-border)]">
                  {project.tech.map((t) => (
                    <a 
                      key={t} 
                      href={techLinks[t] || '#'}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="text-xs font-medium text-[var(--color-primary)] bg-[var(--color-primary)]/10 px-2 py-1 rounded hover:bg-[var(--color-primary)] hover:text-black transition-colors duration-300"
                    >
                      {t}
                    </a>
                  ))}
                </div>
              </div>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
}
