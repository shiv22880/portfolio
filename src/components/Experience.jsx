import { motion } from 'framer-motion';
import { FiBriefcase, FiAward, FiBookOpen } from 'react-icons/fi';

const Experience = () => {
  return (
    <section id="experience" className="py-20 px-6 lg:px-12">
      <div className="max-w-7xl mx-auto">
        <motion.h2 
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          className="text-3xl md:text-5xl font-bold mb-16 text-center text-transparent bg-clip-text bg-gradient-neon"
        >
          My Journey
        </motion.h2>

        <div className="grid md:grid-cols-2 gap-12">
          
          {/* Experience / Training */}
          <motion.div 
            initial={{ opacity: 0, scale: 0.9 }}
            whileInView={{ opacity: 1, scale: 1 }}
            viewport={{ once: true }}
            className="flex flex-col gap-6"
          >
            <div className="flex items-center gap-4 mb-4">
              <div className="w-12 h-12 rounded-full glass flex items-center justify-center text-primary">
                <FiBriefcase size={24} />
              </div>
              <h3 className="text-2xl font-bold dark:text-white text-slate-800">Experience</h3>
            </div>
            
            <div className="relative border-l border-slate-300 dark:border-white/20 pl-6 pb-6">
              <div className="absolute w-4 h-4 rounded-full bg-primary -left-[9px] top-1"></div>
              <h4 className="text-lg font-bold text-accent">Java Swing Training</h4>
              <p className="text-sm text-gray-500 dark:text-gray-400 mb-2">Lovely Professional University</p>
              <p className="text-slate-600 dark:text-gray-300 text-sm leading-relaxed">
                Built robust GUI applications utilizing JFrame, JTable, and advanced event-driven programming concepts.
              </p>
            </div>
          </motion.div>

          {/* Education */}
          <motion.div 
            initial={{ opacity: 0, scale: 0.9 }}
            whileInView={{ opacity: 1, scale: 1 }}
            viewport={{ once: true }}
            transition={{ delay: 0.2 }}
            className="flex flex-col gap-6"
          >
            <div className="flex items-center gap-4 mb-4">
              <div className="w-12 h-12 rounded-full glass flex items-center justify-center text-secondary">
                <FiBookOpen size={24} />
              </div>
              <h3 className="text-2xl font-bold dark:text-white text-slate-800">Education</h3>
            </div>
            
            <div className="relative border-l border-slate-300 dark:border-white/20 pl-6 pb-6">
              <div className="absolute w-4 h-4 rounded-full bg-secondary -left-[9px] top-1"></div>
              <h4 className="text-lg font-bold text-accent">B.Tech Computer Science</h4>
              <p className="text-sm text-gray-500 dark:text-gray-400 mb-1">Lovely Professional University</p>
              <p className="text-sm font-semibold text-primary">CGPA: 6.7</p>
            </div>
            <div className="relative border-l border-slate-300 dark:border-white/20 pl-6 pb-6 mt-[-1.5rem]">
              <div className="absolute w-4 h-4 rounded-full bg-secondary/50 -left-[9px] top-1"></div>
              <h4 className="text-lg font-bold dark:text-white text-slate-700">Intermediate</h4>
              <p className="text-sm text-gray-500 dark:text-gray-400">Score: 62%</p>
            </div>
            <div className="relative border-l border-transparent pl-6 pb-6 mt-[-1.5rem]">
              <div className="absolute w-4 h-4 rounded-full bg-secondary/30 -left-[9px] top-1"></div>
              <h4 className="text-lg font-bold dark:text-white text-slate-700">Matriculation</h4>
              <p className="text-sm text-gray-500 dark:text-gray-400">Score: 84%</p>
            </div>
          </motion.div>


        </div>
      </div>
    </section>
  );
};

export default Experience;
