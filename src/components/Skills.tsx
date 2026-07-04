import { motion } from 'framer-motion';
import { 
  FaPython, FaJs, FaHtml5, FaCss3Alt, FaReact, FaNodeJs, FaGithub, FaChartBar 
} from 'react-icons/fa';
import { 
  SiTailwindcss, SiBootstrap, SiExpress, SiFastapi, SiMongodb, SiMysql, 
  SiFigma
} from 'react-icons/si';

const skillCategories = [
  {
    title: "Programming Languages",
    skills: [
      { name: "Python", icon: <FaPython />, level: 90, color: "text-blue-500" },
      { name: "JavaScript", icon: <FaJs />, level: 85, color: "text-yellow-400" },
      { name: "SQL", icon: <span className="font-bold">SQL</span>, level: 80, color: "text-blue-400" },
      { name: "HTML", icon: <FaHtml5 />, level: 95, color: "text-orange-500" },
      { name: "CSS", icon: <FaCss3Alt />, level: 90, color: "text-blue-600" },
    ]
  },
  {
    title: "Frontend",
    skills: [
      { name: "React", icon: <FaReact />, level: 85, color: "text-cyan-400" },
      { name: "Tailwind CSS", icon: <SiTailwindcss />, level: 90, color: "text-cyan-500" },
      { name: "Bootstrap", icon: <SiBootstrap />, level: 80, color: "text-purple-600" },
      { name: "Responsive Design", icon: <span className="font-bold">UI</span>, level: 95, color: "text-pink-500" },
    ]
  },
  {
    title: "Backend & Database",
    skills: [
      { name: "Node.js", icon: <FaNodeJs />, level: 75, color: "text-green-500" },
      { name: "Express", icon: <SiExpress />, level: 75, color: "text-gray-400" },
      { name: "FastAPI", icon: <SiFastapi />, level: 80, color: "text-teal-500" },
      { name: "MongoDB", icon: <SiMongodb />, level: 85, color: "text-green-600" },
      { name: "MySQL", icon: <SiMysql />, level: 80, color: "text-blue-500" },
    ]
  },
  {
    title: "AI, ML & Tools",
    skills: [
      { name: "RAG / LLMs", icon: <span className="font-bold">AI</span>, level: 85, color: "text-purple-400" },
      { name: "Machine Learning", icon: <span className="font-bold">ML</span>, level: 80, color: "text-blue-400" },
      { name: "Git / GitHub", icon: <FaGithub />, level: 90, color: "text-white" },
      { name: "Power BI", icon: <FaChartBar />, level: 85, color: "text-yellow-500" },
      { name: "Figma", icon: <SiFigma />, level: 75, color: "text-pink-400" },
    ]
  }
];

const Skills = () => {
  return (
    <div className="flex flex-col gap-12" id="skills">
      <div className="text-center mb-4">
        <h2 className="text-3xl md:text-4xl font-bold text-white mb-4">My <span className="text-gradient">Skills</span></h2>
        <div className="w-20 h-1 bg-primary mx-auto rounded-full"></div>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
        {skillCategories.map((category, catIndex) => (
          <div key={catIndex} className="glass-card p-6 rounded-2xl border-white/5">
            <h3 className="text-xl font-semibold text-white mb-6 flex items-center gap-2">
              <span className="w-2 h-6 rounded-full bg-primary inline-block"></span>
              {category.title}
            </h3>
            
            <div className="flex flex-col gap-5">
              {category.skills.map((skill, index) => (
                <div key={index} className="w-full">
                  <div className="flex justify-between items-center mb-2">
                    <div className="flex items-center gap-3">
                      <div className={`text-xl ${skill.color}`}>
                        {skill.icon}
                      </div>
                      <span className="text-sm font-medium text-text-muted">{skill.name}</span>
                    </div>
                    <span className="text-xs font-semibold text-white/50">{skill.level}%</span>
                  </div>
                  
                  {/* Progress Bar */}
                  <div className="h-2 w-full bg-surface rounded-full overflow-hidden border border-white/5">
                    <motion.div 
                      className={`h-full bg-gradient-to-r from-primary to-secondary rounded-full`}
                      initial={{ width: 0 }}
                      whileInView={{ width: `${skill.level}%` }}
                      viewport={{ once: true }}
                      transition={{ duration: 1, delay: 0.1 * index, ease: "easeOut" }}
                    />
                  </div>
                </div>
              ))}
            </div>
          </div>
        ))}
      </div>
    </div>
  );
};

export default Skills;
