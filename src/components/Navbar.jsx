import { useState, useEffect } from 'react';
import { FiSun, FiMoon, FiMenu, FiX } from 'react-icons/fi';

const Navbar = ({ darkTheme, toggleTheme }) => {
  const [scrolled, setScrolled] = useState(false);
  const [menuOpen, setMenuOpen] = useState(false);

  useEffect(() => {
    const handleScroll = () => {
      setScrolled(window.scrollY > 50);
    };
    window.addEventListener('scroll', handleScroll);
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  const navLinks = ['Home', 'About', 'Skills', 'Projects', 'Experience', 'Contact'];

  return (
    <nav className={`fixed w-full z-50 transition-all duration-300 ${scrolled ? 'glass' : 'bg-transparent py-4'}`}>
      <div className="max-w-7xl mx-auto px-6 lg:px-12 flex justify-between items-center h-20">
        <a href="#home" className="text-2xl font-extrabold tracking-wide dark:text-white">
          SN<span className="text-accent">.</span>
        </a>
        
        {/* Desktop Nav */}
        <div className="hidden md:flex items-center gap-8">
          <ul className="flex gap-8">
            {navLinks.map((link) => (
              <li key={link}>
                <a href={`#${link.toLowerCase()}`} className="text-sm font-semibold hover:text-accent transition-colors relative group dark:text-gray-200">
                  {link}
                  <span className="absolute -bottom-1 left-0 w-0 h-0.5 bg-gradient-neon transition-all group-hover:w-full"></span>
                </a>
              </li>
            ))}
          </ul>
          <button onClick={toggleTheme} className="p-2 flex items-center justify-center rounded-full hover:bg-black/10 dark:hover:bg-white/10 transition dark:text-white">
            {darkTheme ? <FiMoon size={20} /> : <FiSun size={20} />}
          </button>
        </div>

        {/* Mobile Nav Toggle */}
        <div className="md:hidden flex items-center gap-4">
          <button onClick={toggleTheme} className="p-2 flex items-center justify-center rounded-full hover:bg-black/10 dark:hover:bg-white/10 transition dark:text-white">
            {darkTheme ? <FiMoon size={20} /> : <FiSun size={20} />}
          </button>
          <button onClick={() => setMenuOpen(!menuOpen)} className="p-2 dark:text-white">
            {menuOpen ? <FiX size={24} /> : <FiMenu size={24} />}
          </button>
        </div>
      </div>

      {/* Mobile Menu */}
      {menuOpen && (
        <div className="md:hidden glass absolute top-20 left-0 w-full flex flex-col items-center py-6 gap-6 border-t border-white/10">
          {navLinks.map((link) => (
            <a 
              key={link} 
              href={`#${link.toLowerCase()}`}
              onClick={() => setMenuOpen(false)}
              className="text-lg font-semibold dark:text-white hover:text-accent transition-colors"
            >
              {link}
            </a>
          ))}
        </div>
      )}
    </nav>
  );
};

export default Navbar;
