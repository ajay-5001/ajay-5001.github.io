import { motion } from 'framer-motion';
import { FaGraduationCap, FaCode, FaRobot, FaGlobeAmericas, FaBolt, FaRocket } from 'react-icons/fa';

const facts = [
  { icon: <FaGraduationCap />, text: 'Final Year IT Student', color: 'text-blue-400' },
  { icon: <FaCode />, text: 'Software Developer', color: 'text-primary' },
  { icon: <FaRobot />, text: 'AI Enthusiast', color: 'text-accent' },
  { icon: <FaGlobeAmericas />, text: 'Based in India', color: 'text-green-400' },
  { icon: <FaBolt />, text: 'Fast Learner', color: 'text-yellow-400' },
  { icon: <FaRocket />, text: 'Open to Opportunities', color: 'text-purple-400' },
];

const About = () => {
  return (
    <div className="flex flex-col gap-12" id="about">
      <div className="text-center mb-4">
        <h2 className="text-3xl md:text-4xl font-bold text-white mb-4">About <span className="text-gradient">Me</span></h2>
        <div className="w-20 h-1 bg-primary mx-auto rounded-full"></div>
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 items-center">
        {/* Photo Placeholder */}
        <motion.div
          whileHover={{ scale: 1.02 }}
          className="lg:col-span-4 relative group"
        >
          <div className="absolute inset-0 bg-gradient-to-tr from-primary to-secondary rounded-2xl blur-xl opacity-30 group-hover:opacity-50 transition-opacity duration-500"></div>
          <div className="glass-card aspect-[4/5] rounded-2xl relative overflow-hidden flex items-center justify-center p-1 border-white/10 z-10">
            {/* Inner placeholder */}
            <div className="w-full h-full bg-surface rounded-xl flex items-center justify-center overflow-hidden">
               <span className="text-6xl">📸</span>
               <div className="absolute inset-0 bg-gradient-to-t from-black/60 to-transparent flex items-end p-6">
                 <p className="text-white font-medium">Ajay</p>
               </div>
            </div>
          </div>
        </motion.div>

        {/* Bio & Facts */}
        <div className="lg:col-span-8 flex flex-col gap-8">
          <div className="glass p-8 rounded-2xl text-text-muted leading-relaxed space-y-4">
            <p className="text-lg">
              I am a <span className="text-white font-medium">Final-year B.Tech Information Technology student</span> with strong interests in Frontend Development, Artificial Intelligence, and Full Stack Development.
            </p>
            <p className="text-lg">
              Experienced in building responsive web applications, AI-powered tools, and data-driven solutions. I am passionate about learning new technologies and solving real-world problems through innovative software engineering. My goal is to build products that deliver exceptional user experiences while leveraging the power of modern AI and scalable backend systems.
            </p>
          </div>

          <div className="grid grid-cols-2 sm:grid-cols-3 gap-4">
            {facts.map((fact, index) => (
              <motion.div
                key={index}
                whileHover={{ y: -5 }}
                className="glass-card p-4 rounded-xl flex items-center gap-3 border-white/5 hover:border-primary/30 transition-colors"
              >
                <div className={`text-xl ${fact.color} bg-white/5 p-2 rounded-lg`}>
                  {fact.icon}
                </div>
                <span className="text-sm font-medium text-white">{fact.text}</span>
              </motion.div>
            ))}
          </div>
        </div>
      </div>
    </div>
  );
};

export default About;
