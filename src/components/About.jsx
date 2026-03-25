import { motion } from 'framer-motion';
import { FiUser } from 'react-icons/fi';

const About = () => {
  return (
    <section id="about" className="min-h-screen py-20 px-6 lg:px-12 flex items-center">
      <div className="max-w-7xl mx-auto w-full">
        <motion.h2 
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, amount: 0.2 }}
          transition={{ duration: 0.6 }}
          className="text-3xl md:text-5xl font-bold mb-12 text-center text-transparent bg-clip-text bg-gradient-neon"
        >
          About Me
        </motion.h2>

        <div className="grid md:grid-cols-3 gap-12 items-center">
          <motion.div 
            initial={{ opacity: 0, x: -50 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true, amount: 0.2 }}
            transition={{ duration: 0.6 }}
            className="md:col-span-1 flex justify-center"
          >
            <div className="relative w-64 h-64 md:w-80 md:h-80 rounded-full glass flex items-center justify-center group overflow-hidden">
              <div className="absolute inset-0 bg-gradient-neon opacity-20 group-hover:opacity-40 transition-opacity duration-500 z-10 pointer-events-none"></div>
              <img 
                src="/profile.jpg" 
                alt="Shiv Naresh" 
                className="absolute inset-0 w-full h-full object-cover z-0 transition-transform duration-700 group-hover:scale-110"
              />
            </div>
          </motion.div>

          <motion.div 
            initial={{ opacity: 0, x: 50 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true, amount: 0.2 }}
            transition={{ duration: 0.6, delay: 0.2 }}
            className="md:col-span-2 glass p-8 md:p-12 rounded-3xl"
          >
            <p className="text-lg md:text-xl text-slate-700 dark:text-slate-300 leading-relaxed mb-6">
              I am a passionate Full Stack Web Developer currently pursuing my B.Tech in Computer Science at <span className="text-accent font-semibold">Lovely Professional University</span>. I specialize in building scalable, secure, and user-friendly applications using React, Node.js, and PHP.
            </p>
            <p className="text-lg md:text-xl text-slate-700 dark:text-slate-300 leading-relaxed">
              My journey involves diving deep into UI/UX design, mastering modern frontend frameworks, and architecting robust backend APIs. When I'm not coding, you can find me solving problems on competitive programming platforms or exploring the latest trends in cloud computing and AI.
            </p>
          </motion.div>
        </div>
      </div>
    </section>
  );
};

export default About;
