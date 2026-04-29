import { motion } from 'framer-motion';
import { Code2, Layers, Cloud, Sparkles } from 'lucide-react';

const skillsData = [
  {
    title: 'Languages',
    icon: <Code2 size={24} />,
    skills: ['Java', 'Python', 'C++', 'JavaScript', 'TypeScript', 'SQL', 'HTML5', 'CSS3'],
    color: 'from-blue-500 to-cyan-400'
  },
  {
    title: 'Frameworks & Libraries',
    icon: <Layers size={24} />,
    skills: ['Next.js', 'React.js', 'Node.js', 'Express.js', 'Tailwind CSS', 'TensorFlow', 'LangGraph'],
    color: 'from-purple-500 to-pink-500'
  },
  {
    title: 'Cloud & Databases',
    icon: <Cloud size={24} />,
    skills: ['Google Cloud', 'MongoDB', 'Supabase', 'PostgreSQL', 'Firebase', 'Docker'],
    color: 'from-emerald-400 to-teal-500'
  },
  {
    title: 'AI & Tools',
    icon: <Sparkles size={24} />,
    skills: ['Generative AI', 'RAG Pipelines', 'Prompt Engineering', 'NLP', 'DaVinci Resolve', 'OBS', 'GitHub'],
    color: 'from-amber-400 to-orange-500'
  }
];

export default function Skills() {
  return (
    <section id="skills" className="py-24 relative">
      <div className="container mx-auto px-6 lg:px-12">
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.6 }}
          className="text-center mb-16"
        >
          <h2 className="text-3xl md:text-4xl font-bold mb-4">
            Technical <span className="text-[var(--color-primary)]">Skills</span>
          </h2>
          <p className="text-gray-400 max-w-2xl mx-auto">
            My arsenal of technologies and tools used to build modern, scalable solutions.
          </p>
        </motion.div>

        <div className="grid md:grid-cols-2 gap-8">
          {skillsData.map((category, idx) => (
            <motion.div
              key={category.title}
              initial={{ opacity: 0, y: 30 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.5, delay: idx * 0.1 }}
              className="glass p-8 rounded-2xl group hover:-translate-y-2 hover:neon-box hover:border-[var(--color-primary)] transition-all duration-500"
            >
              <div className="flex items-center gap-4 mb-6">
                <div className={`p-3 rounded-lg bg-gradient-to-br ${category.color} text-white shadow-lg`}>
                  {category.icon}
                </div>
                <h3 className="text-xl font-bold">{category.title}</h3>
              </div>
              
              <div className="flex flex-wrap gap-3">
                {category.skills.map((skill) => (
                  <span
                    key={skill}
                    className="px-4 py-2 bg-[var(--color-background)] border border-[var(--color-card-border)] rounded-full text-sm text-gray-300 group-hover:border-[var(--color-primary)]/40 transition-colors duration-300"
                  >
                    {skill}
                  </span>
                ))}
              </div>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
}
