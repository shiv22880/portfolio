import { useState } from 'react';
import { motion } from 'framer-motion';
import { FiMail, FiMapPin, FiPhone, FiGithub, FiLinkedin } from 'react-icons/fi';

const Contact = () => {
  const [formData, setFormData] = useState({ name: '', email: '', message: '' });

  const handleChange = (e) => {
    setFormData({ ...formData, [e.target.name]: e.target.value });
  };

  const handleSubmit = (e) => {
    e.preventDefault();
    const subject = `Portfolio Contact from ${formData.name}`;
    const body = `Name: ${formData.name}%0AEmail: ${formData.email}%0A%0AMessage:%0A${formData.message}`;
    window.location.href = `mailto:shiv22880@gmail.com?subject=${subject}&body=${body}`;
  };
  return (
    <section id="contact" className="py-20 px-6 lg:px-12 relative">
      <div className="max-w-7xl mx-auto">
        <motion.h2 
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          className="text-3xl md:text-5xl font-bold mb-16 text-center text-transparent bg-clip-text bg-gradient-neon"
        >
          Get In Touch
        </motion.h2>

        <div className="grid lg:grid-cols-2 gap-12">
          
          <motion.div 
            initial={{ opacity: 0, x: -50 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.6 }}
            className="flex flex-col gap-8"
          >
            <h3 className="text-2xl md:text-3xl font-bold dark:text-white text-slate-800">
              Let's build something amazing together!
            </h3>
            <p className="text-lg text-slate-600 dark:text-gray-400">
              I'm always open to discussing new projects, creative ideas, or opportunities to be part of your visions.
            </p>

            <div className="flex flex-col gap-6 mt-4">
              <div className="flex items-center gap-4">
                <div className="w-12 h-12 rounded-full glass flex items-center justify-center text-primary">
                  <FiMail size={20} />
                </div>
                <div>
                  <p className="text-sm text-gray-500">Email</p>
                  <p className="font-semibold dark:text-white text-slate-800">shiv22880@gmail.com</p>
                </div>
              </div>
              <div className="flex items-center gap-4">
                <div className="w-12 h-12 rounded-full glass flex items-center justify-center text-secondary">
                  <FiPhone size={20} />
                </div>
                <div>
                  <p className="text-sm text-gray-500">Phone</p>
                  <p className="font-semibold dark:text-white text-slate-800">+91 9149600670</p>
                </div>
              </div>
            </div>

            <div className="mt-8">
              <h4 className="text-lg font-bold dark:text-white text-slate-800 mb-4">Social Profiles</h4>
              <div className="flex gap-4">
                <a href="https://github.com/shiv22880/" target="_blank" rel="noreferrer" className="w-12 h-12 rounded-full glass flex items-center justify-center text-gray-500 dark:text-gray-400 hover:text-slate-900 dark:hover:text-white hover:bg-slate-200 dark:hover:bg-white/20 transition-all">
                  <FiGithub size={20} />
                </a>
                <a href="http://www.linkedin.com/in/shivnaresh" target="_blank" rel="noreferrer" className="w-12 h-12 rounded-full glass flex items-center justify-center text-gray-500 dark:text-gray-400 hover:text-white hover:bg-blue-600 dark:hover:bg-blue-500/50 transition-all">
                  <FiLinkedin size={20} />
                </a>
              </div>
            </div>
            
            <div className="mt-4">
              <a href="/Shiv_Naresh_CV.pdf" download className="inline-block px-8 py-3 rounded-full bg-gradient-neon text-white font-semibold shadow-lg hover:shadow-[0_0_20px_rgba(139,92,246,0.6)] transition-all transform hover:-translate-y-1">
                Download Resume
              </a>
            </div>
          </motion.div>

          {/* Form */}
          <motion.div 
            initial={{ opacity: 0, x: 50 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.6, delay: 0.2 }}
          >
            <form className="glass p-8 md:p-10 rounded-3xl flex flex-col gap-6" onSubmit={handleSubmit}>
              <div>
                <label className="block text-sm font-medium dark:text-gray-300 text-slate-700 mb-2">Your Name</label>
                <input 
                  type="text" 
                  name="name"
                  value={formData.name}
                  onChange={handleChange}
                  required
                  className="w-full bg-white/50 dark:bg-white/5 border border-slate-300 dark:border-white/10 rounded-xl px-4 py-3 dark:text-white focus:outline-none focus:border-primary transition-colors"
                  placeholder="John Doe"
                />
              </div>
              <div>
                <label className="block text-sm font-medium dark:text-gray-300 text-slate-700 mb-2">Your Email</label>
                <input 
                  type="email" 
                  name="email"
                  value={formData.email}
                  onChange={handleChange}
                  required
                  className="w-full bg-white/50 dark:bg-white/5 border border-slate-300 dark:border-white/10 rounded-xl px-4 py-3 dark:text-white focus:outline-none focus:border-primary transition-colors"
                  placeholder="john@example.com"
                />
              </div>
              <div>
                <label className="block text-sm font-medium dark:text-gray-300 text-slate-700 mb-2">Message</label>
                <textarea 
                  rows="5"
                  name="message"
                  value={formData.message}
                  onChange={handleChange}
                  required
                  className="w-full bg-white/50 dark:bg-white/5 border border-slate-300 dark:border-white/10 rounded-xl px-4 py-3 dark:text-white focus:outline-none focus:border-primary transition-colors resize-none"
                  placeholder="Hello, I'd like to talk about..."
                />
              </div>
              <button type="submit" className="w-full py-4 rounded-xl bg-gradient-neon text-white font-bold text-lg hover:shadow-[0_0_20px_rgba(139,92,246,0.6)] transition-shadow">
                Send Message
              </button>
            </form>
          </motion.div>

        </div>
      </div>
      
    </section>
  );
};

export default Contact;
