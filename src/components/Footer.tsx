import { FaGithub, FaLinkedin, FaTwitter, FaEnvelope } from 'react-icons/fa';

const Footer = () => {
  return (
    <footer className="w-full py-8 border-t border-white/10 mt-20 relative overflow-hidden">
      {/* Background gradients */}
      <div className="absolute top-0 left-1/2 -translate-x-1/2 w-full max-w-4xl h-[1px] bg-gradient-to-r from-transparent via-primary/50 to-transparent"></div>
      
      <div className="max-w-7xl mx-auto px-6 md:px-12 flex flex-col md:flex-row justify-between items-center gap-6">
        <div className="flex flex-col items-center md:items-start gap-2">
          <a href="#home" className="text-xl font-bold tracking-tighter text-white">
            AJAY<span className="text-primary">.</span>
          </a>
          <p className="text-sm text-text-muted">
            Designed & Developed by Ajay
          </p>
        </div>
        
        <div className="flex items-center gap-5">
          <a href="https://github.com/ajay" target="_blank" rel="noreferrer" className="text-text-muted hover:text-white transition-colors">
            <FaGithub size={20} />
          </a>
          <a href="https://linkedin.com/in/ajay" target="_blank" rel="noreferrer" className="text-text-muted hover:text-white transition-colors">
            <FaLinkedin size={20} />
          </a>
          <a href="#" target="_blank" rel="noreferrer" className="text-text-muted hover:text-white transition-colors">
            <FaTwitter size={20} />
          </a>
          <a href="mailto:ajay@example.com" className="text-text-muted hover:text-white transition-colors">
            <FaEnvelope size={20} />
          </a>
        </div>
        
        <p className="text-sm text-text-muted">
          &copy; {new Date().getFullYear()} All Rights Reserved
        </p>
      </div>
    </footer>
  );
};

export default Footer;
