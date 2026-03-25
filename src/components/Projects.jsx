import { motion } from 'framer-motion';
import { FiGithub, FiExternalLink } from 'react-icons/fi';

const projectsData = [
  {
    title: 'Online Mentor Platform',
    desc: 'A comprehensive platform for finding mentors, scheduling sessions, and secure messaging. Includes detailed dashboards and secure authentication.',
    tech: ['PHP', 'MySQL', 'Tailwind CSS'],
    github: 'https://github.com/shiv22880/Online-Mentor-Platform',
    demo: '#'
  },
  {
    title: 'Interactive Budget Planner',
    desc: 'A desktop application to track daily expenses, manage budgets, and visualize financial reports with clean analytics.',
    tech: ['Java', 'Swing', 'MySQL'],
    github: 'https://github.com/shiv22880/interactive_budget_planner',
    demo: '#'
  },
  {
    title: 'Cooking Community',
    desc: 'An interactive web app for discovering, sharing, and reviewing cooking recipes across a passionate community.',
    tech: ['HTML5', 'CSS3', 'JavaScript'],
    github: 'https://github.com/shiv22880/Cooking-Communitiy',
    demo: '#'
  }
];

const ProjectCard = ({ project, index }) => {
  return (
    <motion.div 
      initial={{ opacity: 0, y: 50 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true }}
      transition={{ duration: 0.6, delay: index * 0.2 }}
      whileHover={{ y: -10 }}
      className="glass rounded-3xl p-8 flex flex-col h-full relative group overflow-hidden"
    >
      <div className="absolute inset-0 bg-gradient-neon opacity-0 group-hover:opacity-10 transition-opacity duration-300"></div>
      
      <div className="flex justify-between items-start mb-6 z-10">
        <div className="w-12 h-12 rounded-full bg-primary/20 flex items-center justify-center">
          <FiExternalLink className="text-primary" size={24} />
        </div>
        <div className="flex gap-3">
          <a href={project.github} className="text-gray-400 hover:text-white transition-colors">
            <FiGithub size={22} />
          </a>
          <a href={project.demo} className="text-gray-400 hover:text-accent transition-colors">
            <FiExternalLink size={22} />
          </a>
        </div>
      </div>

      <h3 className="text-2xl font-bold dark:text-white text-slate-800 mb-4 z-10">{project.title}</h3>
      <p className="dark:text-gray-300 text-slate-600 mb-6 flex-grow z-10 leading-relaxed">
        {project.desc}
      </p>

      <div className="flex flex-wrap gap-2 mt-auto z-10">
        {project.tech.map((t, i) => (
          <span 
            key={i} 
            className="text-xs font-mono px-3 py-1 rounded-full bg-slate-200 dark:bg-white/5 border border-slate-300 dark:border-white/10 text-accent font-semibold"
          >
            {t}
          </span>
        ))}
      </div>
    </motion.div>
  );
};

const Projects = () => {
  return (
    <section id="projects" className="py-20 px-6 lg:px-12">
      <div className="max-w-7xl mx-auto">
        <motion.h2 
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          className="text-3xl md:text-5xl font-bold mb-16 text-center text-transparent bg-clip-text bg-gradient-neon"
        >
          Featured Projects
        </motion.h2>

        <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-8">
          {projectsData.map((proj, idx) => (
            <ProjectCard key={proj.title} project={proj} index={idx} />
          ))}
        </div>
      </div>
    </section>
  );
};

export default Projects;
