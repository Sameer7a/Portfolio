import { motion } from 'framer-motion';
import { MonitorSmartphone, ServerCog, BookOpen, Briefcase } from 'lucide-react';

const services = [
  {
    title: 'Web Development',
    description: 'Crafting responsive, high-performance, and visually stunning user interfaces using modern web technologies like React and Tailwind CSS.',
    icon: <MonitorSmartphone size={32} />
  },
  {
    title: 'Full Stack Development',
    description: 'Building end-to-end applications with robust Node.js/Express backends, secure databases, and seamless API integrations.',
    icon: <ServerCog size={32} />
  },
  {
    title: 'DSA Mentoring',
    description: 'Guiding students through Data Structures and Algorithms, helping them build strong problem-solving skills for technical interviews.',
    icon: <BookOpen size={32} />
  },
  {
    title: 'Internship Opportunities',
    description: 'Providing guidance and collaboration opportunities for aspiring developers looking to gain real-world project experience.',
    icon: <Briefcase size={32} />
  }
];

export default function Services() {
  return (
    <section id="services" className="py-24 relative">
      <div className="container mx-auto px-6 lg:px-12">
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.6 }}
          className="text-center mb-16"
        >
          <h2 className="text-3xl md:text-4xl font-bold mb-4">
            My <span className="text-[var(--color-primary)]">Services</span>
          </h2>
          <p className="text-gray-400 max-w-2xl mx-auto">
            What I can do for you. From building web applications to mentoring the next generation of developers.
          </p>
        </motion.div>

        <div className="grid md:grid-cols-2 lg:grid-cols-4 gap-6">
          {services.map((service, idx) => (
            <motion.div
              key={service.title}
              initial={{ opacity: 0, y: 30 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.5, delay: idx * 0.1 }}
              className="glass p-8 rounded-2xl group hover:bg-[var(--color-card-border)] transition-colors duration-300 flex flex-col items-center text-center relative overflow-hidden"
            >
              <div className="absolute top-0 left-0 w-full h-1 bg-[var(--color-primary)] scale-x-0 group-hover:scale-x-100 transition-transform duration-500 origin-left" />
              
              <div className="w-16 h-16 rounded-2xl bg-[var(--color-primary)]/10 text-[var(--color-primary)] flex items-center justify-center mb-6 group-hover:scale-110 transition-transform duration-300">
                {service.icon}
              </div>
              
              <h3 className="text-xl font-bold mb-3">{service.title}</h3>
              <p className="text-gray-400 text-sm leading-relaxed">
                {service.description}
              </p>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
}
