import { motion } from 'framer-motion';
import { TypeAnimation } from 'react-type-animation';

const Hero = () => {
  return (
    <section id="home" className="min-h-screen relative flex items-center justify-center pt-20 px-6 lg:px-12">
      <div className="max-w-7xl w-full grid md:grid-cols-2 gap-12 items-center z-10">
        
        <motion.div 
          initial={{ opacity: 0, y: 50 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8 }}
          className="flex flex-col gap-6"
        >
          <h2 className="text-xl md:text-2xl text-primary font-semibold">Hi, I'm</h2>
          <h1 className="text-5xl md:text-7xl font-extrabold dark:text-white leading-tight">
            Shiv Naresh
          </h1>
          <div className="text-2xl md:text-4xl font-bold text-slate-700 dark:text-slate-300 h-16 sm:h-auto">
            <TypeAnimation
              sequence={[
                'Full Stack Web Developer', 2000,
                'React & Node.js Expert', 2000,
                'Building modern web apps', 2000,
              ]}
              wrapper="span"
              speed={50}
              repeat={Infinity}
            />
          </div>
          <p className="text-lg text-slate-600 dark:text-slate-400 max-w-lg">
            Building scalable, secure, and user-friendly applications using React, Node.js, and modern web technologies.
          </p>
          <div className="flex flex-wrap gap-4 mt-4">
            <a href="#projects" className="px-8 py-3 rounded-full bg-gradient-neon text-white font-semibold shadow-lg hover:shadow-[0_0_20px_rgba(139,92,246,0.6)] transition-all transform hover:-translate-y-1">
              View Projects
            </a>
            <a href="/Shiv_Naresh_CV.pdf" download="Shiv_Naresh_CV.pdf" className="px-8 py-3 rounded-full border-2 border-primary text-slate-800 dark:text-white font-semibold hover:bg-primary/20 transition-all transform hover:-translate-y-1">
              Download Resume
            </a>
          </div>
        </motion.div>

        <motion.div 
          initial={{ opacity: 0, scale: 0.8 }}
          animate={{ opacity: 1, scale: 1 }}
          transition={{ duration: 1, delay: 0.2 }}
          className="relative hidden md:flex justify-center items-center"
        >
          {/* Framer motion floating shapes */}
          <motion.div 
            animate={{ y: [-20, 20, -20], rotate: [0, 5, -5, 0] }}
            transition={{ duration: 6, repeat: Infinity, ease: "easeInOut" }}
            className="w-80 h-80 rounded-full bg-gradient-neon opacity-20 blur-3xl absolute"
          />
          <motion.div 
            animate={{ y: [20, -20, 20], rotate: [0, -5, 5, 0] }}
            transition={{ duration: 5, repeat: Infinity, ease: "easeInOut" }}
            className="glass p-8 rounded-2xl z-10 w-full max-w-sm"
          >
            <pre className="text-sm text-slate-800 dark:text-slate-200 font-mono overflow-hidden">
              <code>
                <span className="text-pink-600 dark:text-pink-400">const</span> <span className="text-yellow-600 dark:text-yellow-400">developer</span> = {'{'}<br/>
                &nbsp;&nbsp;name: <span className="text-green-600 dark:text-green-400">'Shiv Naresh'</span>,<br/>
                &nbsp;&nbsp;role: <span className="text-green-600 dark:text-green-400">'Full Stack Dev'</span>,<br/>
                &nbsp;&nbsp;frameworks: [<span className="text-green-600 dark:text-green-400">'React'</span>, <span className="text-green-600 dark:text-green-400">'Node'</span>],<br/>
                &nbsp;&nbsp;passion: <span className="text-green-600 dark:text-green-400">'Innovation'</span><br/>
                {'};'}
              </code>
            </pre>
          </motion.div>
        </motion.div>
      </div>
    </section>
  );
};

export default Hero;
