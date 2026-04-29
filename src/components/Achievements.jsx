import { motion } from 'framer-motion';
import { Trophy, Rocket, Cloud, Code } from 'lucide-react';

const Youtube = ({ size }) => (
  <svg xmlns="http://www.w3.org/2000/svg" width={size} height={size} viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
    <path d="M22.54 6.42a2.78 2.78 0 0 0-1.94-2C18.88 4 12 4 12 4s-6.88 0-8.6.46a2.78 2.78 0 0 0-1.94 2A29 29 0 0 0 1 11.75a29 29 0 0 0 .46 5.33A2.78 2.78 0 0 0 3.4 19c1.72.46 8.6.46 8.6.46s6.88 0 8.6-.46a2.78 2.78 0 0 0 1.94-2 29 29 0 0 0 .46-5.25 29 29 0 0 0-.46-5.33z"></path>
    <polygon points="9.75 15.02 15.5 11.75 9.75 8.48 9.75 15.02"></polygon>
  </svg>
);

const achievements = [
  {
    icon: <Trophy size={28} />,
    text: "MetaCode National Level Finalist",
    color: "from-yellow-400 to-orange-500"
  },
  {
    icon: <Rocket size={28} />,
    text: "Participant in EY Hackathon",
    color: "from-blue-400 to-indigo-500"
  },
  {
    icon: <Cloud size={28} />,
    text: "Google Cloud Digital Leader Certification",
    color: "from-green-400 to-emerald-500"
  },
  {
    icon: <Code size={28} />,
    text: "Meta Front-End Developer Professional Certificate",
    color: "from-[var(--color-primary)] to-[var(--color-primary-dark)]"
  },
  {
    icon: <Youtube size={28} />,
    text: "2500+ YouTube Subscribers and 500K+ Views",
    color: "from-red-500 to-rose-600"
  }
];

export default function Achievements() {
  return (
    <section id="achievements" className="py-24 relative">
      <div className="container mx-auto px-6 lg:px-12">
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.6 }}
          className="text-center mb-16"
        >
          <h2 className="text-3xl md:text-4xl font-bold mb-4">
            My <span className="text-[var(--color-primary)]">Achievements</span>
          </h2>
          <p className="text-gray-400 max-w-2xl mx-auto">
            Milestones and recognitions I have gathered throughout my journey as a developer and creator.
          </p>
        </motion.div>

        <div className="max-w-4xl mx-auto space-y-6">
          {achievements.map((achievement, idx) => (
            <motion.div
              key={idx}
              initial={{ opacity: 0, x: -30 }}
              whileInView={{ opacity: 1, x: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.5, delay: idx * 0.1 }}
              className="glass p-6 rounded-2xl flex items-center gap-6 group hover:-translate-y-1 hover:neon-box hover:border-[var(--color-primary)] transition-all duration-500"
            >
              <div className={`p-4 rounded-xl bg-gradient-to-br ${achievement.color} text-white shadow-lg group-hover:scale-110 transition-transform duration-300`}>
                {achievement.icon}
              </div>
              <h3 className="text-xl font-medium text-gray-200 group-hover:text-[var(--color-primary)] transition-colors duration-300">
                {achievement.text}
              </h3>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
}
