import { Typewriter } from 'react-simple-typewriter';
import { motion } from 'framer-motion';
import { FaDownload, FaArrowRight } from 'react-icons/fa';

const Hero = () => {
  return (
    <section id="home" className="relative w-full min-h-screen flex items-center pt-20 overflow-hidden">
      {/* Background blobs */}
      <div className="absolute top-1/4 left-1/4 w-96 h-96 bg-primary/20 rounded-full blur-[120px] -z-10 mix-blend-screen" />
      <div className="absolute bottom-1/4 right-1/4 w-96 h-96 bg-secondary/20 rounded-full blur-[120px] -z-10 mix-blend-screen" />
      
      {/* Grid Pattern */}
      <div className="absolute inset-0 bg-[linear-gradient(to_right,#80808012_1px,transparent_1px),linear-gradient(to_bottom,#80808012_1px,transparent_1px)] bg-[size:24px_24px] -z-20" />

      <div className="max-w-7xl mx-auto px-6 md:px-12 grid grid-cols-1 lg:grid-cols-2 gap-12 items-center w-full">
        
        {/* Text Content */}
        <motion.div
          initial={{ opacity: 0, x: -50 }}
          animate={{ opacity: 1, x: 0 }}
          transition={{ duration: 0.8, ease: "easeOut" }}
          className="flex flex-col gap-6"
        >
          <div className="inline-block border border-primary/30 bg-primary/10 text-primary px-4 py-1.5 rounded-full w-max text-sm font-medium mb-2">
            Available for Opportunities
          </div>
          
          <h1 className="text-5xl md:text-7xl font-bold tracking-tight text-white leading-[1.1]">
            Hi, I'm <span className="text-gradient">Ajay</span>
          </h1>
          
          <div className="text-2xl md:text-3xl font-semibold text-text-muted h-10">
            <Typewriter
              words={['Software Developer', 'Frontend Developer', 'AI Enthusiast', 'Full Stack Learner']}
              loop={true}
              cursor
              cursorStyle='|'
              typeSpeed={70}
              deleteSpeed={50}
              delaySpeed={1500}
            />
          </div>
          
          <p className="text-lg text-text-muted max-w-xl leading-relaxed">
            I'm a final-year Information Technology student passionate about building AI-powered applications, modern web experiences, and scalable software solutions. I enjoy transforming ideas into real-world products using React, Python, and modern AI technologies.
          </p>
          
          <div className="flex flex-wrap items-center gap-4 mt-4">
            <a href="#projects" className="flex items-center gap-2 bg-primary hover:bg-primary/90 text-white px-6 py-3 rounded-xl font-medium transition-all shadow-[0_0_20px_rgba(99,102,241,0.3)] hover:shadow-[0_0_25px_rgba(99,102,241,0.6)]">
              View Projects <FaArrowRight />
            </a>
            <a href="#" className="flex items-center gap-2 glass px-6 py-3 rounded-xl text-white font-medium hover:bg-white/5 transition-all">
              <FaDownload /> Resume
            </a>
          </div>
        </motion.div>

        {/* Visual Content / Badges */}
        <motion.div
          initial={{ opacity: 0, scale: 0.9 }}
          animate={{ opacity: 1, scale: 1 }}
          transition={{ duration: 0.8, delay: 0.2, ease: "easeOut" }}
          className="relative h-[400px] lg:h-[500px] flex justify-center items-center"
        >
          {/* Abstract geometric representation of a developer */}
          <div className="relative w-64 h-64 md:w-80 md:h-80">
            <div className="absolute inset-0 rounded-full border border-white/10 flex items-center justify-center animate-[spin_20s_linear_infinite]">
              <div className="w-4 h-4 bg-primary rounded-full absolute -top-2"></div>
            </div>
            <div className="absolute inset-4 rounded-full border border-white/10 flex items-center justify-center animate-[spin_15s_linear_infinite_reverse]">
              <div className="w-3 h-3 bg-secondary rounded-full absolute -right-1.5 top-1/2"></div>
            </div>
            <div className="absolute inset-8 rounded-full border border-white/10 flex items-center justify-center animate-[spin_25s_linear_infinite]">
              <div className="w-2 h-2 bg-accent rounded-full absolute -bottom-1"></div>
            </div>
            
            {/* Center icon */}
            <div className="absolute inset-0 flex items-center justify-center">
              <div className="glass w-24 h-24 rounded-full flex items-center justify-center border-white/20 shadow-2xl">
                 <span className="text-4xl">👨‍💻</span>
              </div>
            </div>

            {/* Tech Badges */}
            {[
              { text: 'React', class: '-top-4 -left-4', delay: 0 },
              { text: 'Python', class: 'top-12 -right-8', delay: 1 },
              { text: 'AI / LLMs', class: '-bottom-4 right-8', delay: 2 },
              { text: 'Tailwind', class: 'bottom-12 -left-12', delay: 3 },
              { text: 'JavaScript', class: '-top-12 right-12', delay: 4 },
            ].map((badge) => (
              <motion.div
                key={badge.text}
                animate={{ y: [0, -10, 0] }}
                transition={{ duration: 4, repeat: Infinity, delay: badge.delay, ease: "easeInOut" }}
                className={`absolute ${badge.class} glass px-4 py-2 rounded-lg text-sm font-medium text-white shadow-lg whitespace-nowrap`}
              >
                {badge.text}
              </motion.div>
            ))}
          </div>
        </motion.div>
        
      </div>
    </section>
  );
};

export default Hero;
