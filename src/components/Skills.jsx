import { motion } from 'framer-motion';

const skillsData = [
  {
    category: 'Languages',
    skills: [
      { name: 'JavaScript', level: 90 },
      { name: 'Java', level: 85 },
      { name: 'Python', level: 80 },
      { name: 'C++', level: 85 },
      { name: 'PHP', level: 80 },
      { name: 'SQL', level: 85 },
    ]
  },
  {
    category: 'Frameworks & Libraries',
    skills: [
      { name: 'React.js', level: 90 },
      { name: 'Node.js', level: 85 },
      { name: 'Next.js', level: 75 },
      { name: 'Tailwind CSS', level: 95 },
      { name: 'Express.js', level: 85 },
      { name: 'Socket.io', level: 70 },
    ]
  },
  {
    category: 'Tools & Technologies',
    skills: [
      { name: 'MongoDB', level: 85 },
      { name: 'MS SQL Server', level: 80 },
      { name: 'Git & GitHub', level: 90 },
      { name: 'AWS', level: 65 },
      { name: 'Kubernetes', level: 60 },
    ]
  }
];

const SkillBar = ({ name, level, delay }) => (
  <div className="mb-4">
    <div className="flex justify-between mb-1">
      <span className="text-sm font-medium dark:text-gray-300 text-gray-700">{name}</span>
      <span className="text-sm font-medium text-accent">{level}%</span>
    </div>
    <div className="w-full bg-gray-200 dark:bg-white/10 rounded-full h-2.5 overflow-hidden">
      <motion.div 
        initial={{ width: 0 }}
        whileInView={{ width: `${level}%` }}
        viewport={{ once: true }}
        transition={{ duration: 1, delay, ease: "easeOut" }}
        className="bg-gradient-neon h-2.5 rounded-full relative"
      >
        <div className="absolute inset-0 bg-white/30 w-full animate-shimmer" style={{ backgroundImage: 'linear-gradient(90deg, transparent, rgba(255,255,255,0.4), transparent)' }}></div>
      </motion.div>
    </div>
  </div>
);

const Skills = () => {
  return (
    <section id="skills" className="py-20 px-6 lg:px-12 relative">
      <div className="max-w-7xl mx-auto">
        <motion.h2 
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          className="text-3xl md:text-5xl font-bold mb-16 text-center text-transparent bg-clip-text bg-gradient-neon"
        >
          Skills & Technologies
        </motion.h2>

        <div className="grid md:grid-cols-3 gap-8">
          {skillsData.map((category, idx) => (
            <motion.div 
              key={category.category}
              initial={{ opacity: 0, y: 50 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.6, delay: idx * 0.2 }}
              className="glass p-8 rounded-3xl hover:transform hover:-translate-y-2 transition-transform duration-300"
            >
              <h3 className="text-xl font-bold mb-6 text-primary">{category.category}</h3>
              <div className="flex flex-col gap-2">
                {category.skills.map((skill, sIdx) => (
                  <SkillBar key={skill.name} name={skill.name} level={skill.level} delay={0.3 + (sIdx * 0.1)} />
                ))}
              </div>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
};

export default Skills;
