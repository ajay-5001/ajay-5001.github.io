import { motion } from 'framer-motion';
import { FaCheckCircle } from 'react-icons/fa';

const achievements = [
  "Built multiple AI-powered applications with real-world utility",
  "Developed and deployed full-stack web applications from scratch",
  "Experience integrating Large Language Models (LLMs) into production code",
  "Strong problem-solving skills demonstrated through complex algorithmic challenges",
  "Passionate about modern web technologies and building premium user experiences",
  "Consistently maintaining a high CGPA while leading technical projects"
];

const Achievements = () => {
  return (
    <div className="flex flex-col gap-12" id="achievements">
      <div className="text-center mb-4">
        <h2 className="text-3xl md:text-4xl font-bold text-white mb-4">Key <span className="text-gradient">Achievements</span></h2>
        <div className="w-20 h-1 bg-primary mx-auto rounded-full"></div>
      </div>

      <div className="max-w-4xl mx-auto w-full grid grid-cols-1 md:grid-cols-2 gap-4">
        {achievements.map((achievement, index) => (
          <motion.div
            key={index}
            initial={{ opacity: 0, scale: 0.95 }}
            whileInView={{ opacity: 1, scale: 1 }}
            viewport={{ once: true }}
            whileHover={{ scale: 1.02 }}
            transition={{ duration: 0.4, delay: index * 0.1 }}
            className="glass-card p-5 rounded-xl flex items-start gap-4 border-white/5 hover:bg-white/5 transition-colors"
          >
            <div className="text-accent shrink-0 mt-1">
              <FaCheckCircle size={20} />
            </div>
            <p className="text-text-main font-medium leading-relaxed">
              {achievement}
            </p>
          </motion.div>
        ))}
      </div>
    </div>
  );
};

export default Achievements;
