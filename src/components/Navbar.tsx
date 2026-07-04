import { useState, useEffect } from 'react';
import { motion } from 'framer-motion';

import { FaBars } from 'react-icons/fa';
import { MdClose } from 'react-icons/md';

const navLinks = [
  { name: 'Home', href: '#home' },
  { name: 'About', href: '#about' },
  { name: 'Skills', href: '#skills' },
  { name: 'Projects', href: '#projects' },
  { name: 'Experience', href: '#experience' },
  { name: 'Certifications', href: '#certifications' },
  { name: 'Contact', href: '#contact' },
];

const Navbar = () => {
  const [isScrolled, setIsScrolled] = useState(false);
  const [isOpen, setIsOpen] = useState(false);

  useEffect(() => {
    const handleScroll = () => {
      setIsScrolled(window.scrollY > 20);
    };
    window.addEventListener('scroll', handleScroll);
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  return (
    <header
      className={`fixed top-0 left-0 right-0 z-50 transition-all duration-300 ${
        isScrolled ? 'glass py-3' : 'bg-transparent py-5'
      }`}
    >
      <div className="max-w-7xl mx-auto px-6 md:px-12 flex justify-between items-center">
        {/* Logo */}
        <a href="#home" className="text-2xl font-bold tracking-tighter text-white">
          AJAY<span className="text-primary">.</span>
        </a>

        {/* Desktop Nav */}
        <nav className="hidden lg:flex items-center gap-8">
          <ul className="flex items-center gap-6">
            {navLinks.map((link) => (
              <li key={link.name}>
                <a
                  href={link.href}
                  className="text-sm font-medium text-text-muted hover:text-white transition-colors"
                >
                  {link.name}
                </a>
              </li>
            ))}
          </ul>
          
          <div className="flex items-center gap-4 border-l border-white/10 pl-6">
            <a href="#" className="text-sm font-medium text-white hover:text-primary transition-colors">
              Resume
            </a>
            <a
              href="#contact"
              className="px-5 py-2 rounded-full bg-primary hover:bg-primary/90 text-white text-sm font-medium transition-all hover:shadow-[0_0_15px_rgba(99,102,241,0.5)]"
            >
              Hire Me
            </a>
          </div>
        </nav>

        {/* Mobile Toggle */}
        <button
          className="lg:hidden text-white"
          onClick={() => setIsOpen(!isOpen)}
        >
          {isOpen ? <MdClose size={24} /> : <FaBars size={24} />}
        </button>
      </div>

      {/* Mobile Menu */}
      {isOpen && (
        <motion.div
          initial={{ opacity: 0, y: -20 }}
          animate={{ opacity: 1, y: 0 }}
          exit={{ opacity: 0, y: -20 }}
          className="lg:hidden absolute top-full left-0 right-0 glass border-t-0 p-6 flex flex-col gap-4 shadow-xl"
        >
          <ul className="flex flex-col gap-4">
            {navLinks.map((link) => (
              <li key={link.name}>
                <a
                  href={link.href}
                  onClick={() => setIsOpen(false)}
                  className="text-base font-medium text-text-muted hover:text-white transition-colors block"
                >
                  {link.name}
                </a>
              </li>
            ))}
          </ul>
          <div className="flex flex-col gap-3 mt-4 pt-4 border-t border-white/10">
            <a
              href="#"
              className="text-center py-2 text-white font-medium hover:text-primary transition-colors"
            >
              Resume
            </a>
            <a
              href="#contact"
              onClick={() => setIsOpen(false)}
              className="text-center py-2 rounded-lg bg-primary text-white font-medium"
            >
              Hire Me
            </a>
          </div>
        </motion.div>
      )}
    </header>
  );
};

export default Navbar;
