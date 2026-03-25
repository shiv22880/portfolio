import { motion } from 'framer-motion';
import { FiAward, FiGithub } from 'react-icons/fi';

const Achievements = () => {
  return (
    <section id="achievements" className="py-20 px-6 lg:px-12">
      <div className="max-w-7xl mx-auto">
        <motion.h2 
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          className="text-3xl md:text-5xl font-bold mb-16 text-center text-transparent bg-clip-text bg-gradient-neon"
        >
          Achievements & Open Source
        </motion.h2>

        <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-8">
          
          {/* Competitive Programming */}
          <motion.div 
            initial={{ opacity: 0, x: -50 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.6 }}
            className="glass p-8 rounded-3xl group hover:-translate-y-2 transition-transform duration-300"
          >
            <div className="w-16 h-16 rounded-2xl bg-primary/20 flex items-center justify-center mb-6">
              <FiAward size={32} className="text-primary" />
            </div>
            <h3 className="text-2xl font-bold dark:text-white text-slate-800 mb-6">Competitive Programming</h3>
            
            <ul className="space-y-4">
              <li className="flex items-center gap-3">
                <div className="w-2 h-2 rounded-full bg-accent"></div>
                <span className="text-slate-700 dark:text-gray-300"><strong className="text-primary dark:text-white font-semibold">LeetCode:</strong> Active Problem Solver</span>
              </li>
              <li className="flex items-center gap-3">
                <div className="w-2 h-2 rounded-full bg-accent"></div>
                <span className="text-slate-700 dark:text-gray-300"><strong className="text-primary dark:text-white font-semibold">CodeChef:</strong> Regular Participant</span>
              </li>
              <li className="flex items-center gap-3">
                <div className="w-2 h-2 rounded-full bg-accent"></div>
                <span className="text-slate-700 dark:text-gray-300"><strong className="text-primary dark:text-white font-semibold">HackerRank:</strong> Verified Skills</span>
              </li>
            </ul>
          </motion.div>

          {/* Open Source */}
          <motion.div 
            initial={{ opacity: 0, x: 50 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.6, delay: 0.2 }}
            className="glass p-8 rounded-3xl group hover:-translate-y-2 transition-transform duration-300"
          >
            <div className="w-16 h-16 rounded-2xl bg-secondary/20 flex items-center justify-center mb-6">
              <FiGithub size={32} className="text-secondary" />
            </div>
            <h3 className="text-2xl font-bold dark:text-white text-slate-800 mb-6">Open Source</h3>
            <p className="text-slate-600 dark:text-gray-300 leading-relaxed mb-8">
              Actively contributing to various open-source platforms and building personal tools. I believe in learning in public and sharing knowledge with the developer community.
            </p>
            <a 
              href="https://github.com/shiv22880/" 
              target="_blank" 
              rel="noreferrer"
              className="inline-flex items-center gap-2 px-6 py-3 rounded-full border-2 border-secondary text-secondary font-semibold hover:bg-secondary hover:text-white transition-colors"
            >
              <FiGithub />
              <span>View GitHub Profile</span>
            </a>
          </motion.div>

          {/* Certifications */}
          <motion.div 
            initial={{ opacity: 0, y: 50 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.6, delay: 0.4 }}
            className="md:col-span-2 lg:col-span-1 glass p-8 rounded-3xl group hover:-translate-y-2 transition-transform duration-300"
          >
            <div className="w-16 h-16 rounded-2xl bg-accent/20 flex items-center justify-center mb-6">
              <FiAward size={32} className="text-accent" />
            </div>
            <h3 className="text-2xl font-bold dark:text-white text-slate-800 mb-6">Certifications</h3>
            
            <ul className="space-y-4">
              <li className="flex items-start gap-3">
                <div className="w-2 h-2 rounded-full bg-accent mt-2"></div>
                <div className="flex flex-col gap-2">
                  <strong className="text-primary dark:text-white font-semibold text-lg">Cloud Computing</strong>
                  <div className="flex flex-wrap gap-4 mt-1">
                    <a 
                      href="https://drive.google.com/file/d/17AXopk4TlOCUqll94pre7EZ5K3HDXE7_/view" 
                      target="_blank" 
                      rel="noreferrer" 
                      className="inline-flex items-center gap-2 px-4 py-2 rounded-lg bg-primary/10 text-primary dark:text-white dark:bg-white/10 hover:bg-primary hover:text-white dark:hover:bg-primary transition-all text-sm font-medium"
                    >
                      View Certificate
                    </a>
                    <a 
                      href="https://drive.google.com/uc?export=download&id=17AXopk4TlOCUqll94pre7EZ5K3HDXE7_" 
                      target="_blank" 
                      rel="noreferrer" 
                      className="inline-flex items-center gap-2 px-4 py-2 rounded-lg bg-accent/10 text-accent dark:text-white dark:bg-white/10 hover:bg-accent hover:text-white dark:hover:bg-accent transition-all text-sm font-medium"
                    >
                      Download
                    </a>
                  </div>
                </div>
              </li>
              <li className="flex items-start gap-3 mt-6 border-t border-slate-200 dark:border-white/10 pt-6">
                <div className="w-2 h-2 rounded-full bg-accent mt-2"></div>
                <div className="flex flex-col gap-2">
                  <strong className="text-primary dark:text-white font-semibold text-lg">Java Maestro</strong>
                  <div className="flex flex-wrap gap-4 mt-1">
                    <a 
                      href="https://drive.google.com/file/d/1TxXinfcr2r-7HcAJFpwSSSrjAgmY9umt/view" 
                      target="_blank" 
                      rel="noreferrer" 
                      className="inline-flex items-center gap-2 px-4 py-2 rounded-lg bg-primary/10 text-primary dark:text-white dark:bg-white/10 hover:bg-primary hover:text-white dark:hover:bg-primary transition-all text-sm font-medium"
                    >
                      View Certificate
                    </a>
                    <a 
                      href="https://drive.google.com/uc?export=download&id=1TxXinfcr2r-7HcAJFpwSSSrjAgmY9umt" 
                      target="_blank" 
                      rel="noreferrer" 
                      className="inline-flex items-center gap-2 px-4 py-2 rounded-lg bg-accent/10 text-accent dark:text-white dark:bg-white/10 hover:bg-accent hover:text-white dark:hover:bg-accent transition-all text-sm font-medium"
                    >
                      Download
                    </a>
                  </div>
                </div>
              </li>
              <li className="flex items-start gap-3 mt-6 border-t border-slate-200 dark:border-white/10 pt-6">
                <div className="w-2 h-2 rounded-full bg-accent mt-2"></div>
                <div className="flex flex-col gap-2">
                  <strong className="text-primary dark:text-white font-semibold text-lg">Computational Theory</strong>
                  <div className="flex flex-wrap gap-4 mt-1">
                    <a 
                      href="https://drive.google.com/file/d/1GlUNwazggQjLSkToGT9kiST0JBLthTT3/view" 
                      target="_blank" 
                      rel="noreferrer" 
                      className="inline-flex items-center gap-2 px-4 py-2 rounded-lg bg-primary/10 text-primary dark:text-white dark:bg-white/10 hover:bg-primary hover:text-white dark:hover:bg-primary transition-all text-sm font-medium"
                    >
                      View Certificate
                    </a>
                    <a 
                      href="https://drive.google.com/uc?export=download&id=1GlUNwazggQjLSkToGT9kiST0JBLthTT3" 
                      target="_blank" 
                      rel="noreferrer" 
                      className="inline-flex items-center gap-2 px-4 py-2 rounded-lg bg-accent/10 text-accent dark:text-white dark:bg-white/10 hover:bg-accent hover:text-white dark:hover:bg-accent transition-all text-sm font-medium"
                    >
                      Download
                    </a>
                  </div>
                </div>
              </li>
              <li className="flex items-start gap-3 mt-6 border-t border-slate-200 dark:border-white/10 pt-6">
                <div className="w-2 h-2 rounded-full bg-accent mt-2"></div>
                <div className="flex flex-col gap-2">
                  <strong className="text-primary dark:text-white font-semibold text-lg">Computer Networking</strong>
                  <div className="flex flex-wrap gap-4 mt-1">
                    <a 
                      href="https://drive.google.com/file/d/1InWAbbu9c9b3J6LpByipqmBhaaXc3GET/view" 
                      target="_blank" 
                      rel="noreferrer" 
                      className="inline-flex items-center gap-2 px-4 py-2 rounded-lg bg-primary/10 text-primary dark:text-white dark:bg-white/10 hover:bg-primary hover:text-white dark:hover:bg-primary transition-all text-sm font-medium"
                    >
                      View Certificate
                    </a>
                    <a 
                      href="https://drive.google.com/uc?export=download&id=1InWAbbu9c9b3J6LpByipqmBhaaXc3GET" 
                      target="_blank" 
                      rel="noreferrer" 
                      className="inline-flex items-center gap-2 px-4 py-2 rounded-lg bg-accent/10 text-accent dark:text-white dark:bg-white/10 hover:bg-accent hover:text-white dark:hover:bg-accent transition-all text-sm font-medium"
                    >
                      Download
                    </a>
                  </div>
                </div>
              </li>
            </ul>
          </motion.div>

        </div>
      </div>
    </section>
  );
};

export default Achievements;
