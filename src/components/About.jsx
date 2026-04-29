import { motion } from 'framer-motion';
import { GraduationCap, Calendar, MapPin } from 'lucide-react';

export default function About() {
  return (
    <section id="about" className="py-24 relative">
      <div className="container mx-auto px-6 lg:px-12">
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.6 }}
          className="text-center mb-16"
        >
          <h2 className="text-3xl md:text-4xl font-bold mb-4">
            About <span className="text-[var(--color-primary)]">Me</span>
          </h2>
          <p className="text-gray-400 max-w-2xl mx-auto">
            My journey in tech, driven by a passion for building scalable and intuitive applications.
          </p>
        </motion.div>

        <div className="max-w-4xl mx-auto">
          <motion.div
            initial={{ opacity: 0, x: -30 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.6, delay: 0.2 }}
            className="glass p-8 rounded-2xl relative overflow-hidden group hover:border-[var(--color-primary)]/50 transition-colors duration-500"
          >
            <div className="absolute top-0 left-0 w-1 h-full bg-gradient-to-b from-[var(--color-primary)] to-purple-600"></div>
            
            <div className="flex flex-col md:flex-row md:items-center justify-between gap-6">
              <div className="flex items-start gap-6">
                <div className="p-4 bg-[var(--color-primary)]/10 rounded-xl text-[var(--color-primary)] group-hover:scale-110 transition-transform duration-500">
                  <GraduationCap size={32} />
                </div>
                <div>
                  <h3 className="text-xl md:text-2xl font-bold mb-2">Bachelor of Engineering (B.Tech)</h3>
                  <p className="text-gray-300 font-medium mb-1">3rd Year Student</p>
                  <p className="text-gray-400 text-sm flex items-center gap-2">
                    <MapPin size={14} />
                    Sambhram Institute of Technology, Bangalore
                  </p>
                </div>
              </div>
              
              <div className="flex items-center gap-2 text-[var(--color-primary)] font-semibold md:self-start bg-[var(--color-primary)]/10 px-4 py-2 rounded-full w-fit">
                <Calendar size={16} />
                Expected 2027
              </div>
            </div>
          </motion.div>
        </div>
      </div>
    </section>
  );
}
