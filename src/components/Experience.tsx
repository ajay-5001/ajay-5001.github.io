import { motion } from 'framer-motion';
import { FaBriefcase, FaGraduationCap, FaLaptopCode, FaChartLine } from 'react-icons/fa';

const experiences = [
  {
    title: "AI Application Development",
    role: "Project Lead (Prepzo AI)",
    date: "2023 - Present",
    description: "Spearheaded the development of an AI-powered study assistant using React, FastAPI, and RAG pipelines to help engineering students process PDFs into structured Q&A.",
    icon: <FaLaptopCode />,
    color: "text-primary border-primary"
  },
  {
    title: "Frontend Development",
    role: "Freelance & Academic Projects",
    date: "2022 - Present",
    description: "Built responsive, modern, and high-performance web applications using React, Tailwind CSS, and Framer Motion.",
    icon: <FaBriefcase />,
    color: "text-secondary border-secondary"
  },
  {
    title: "Data Analytics Projects",
    role: "Data Enthusiast",
    date: "2022 - 2023",
    description: "Developed interactive dashboards using Power BI and performed data analysis using Python, Pandas, and SQL for various datasets.",
    icon: <FaChartLine />,
    color: "text-accent border-accent"
  },
  {
    title: "B.Tech Information Technology",
    role: "Final Year Student",
    date: "2021 - Present",
    description: "Pursuing undergraduate degree with a focus on Software Engineering, Data Structures, Algorithms, and Artificial Intelligence.",
    icon: <FaGraduationCap />,
    color: "text-blue-400 border-blue-400"
  }
];

const Experience = () => {
  return (
    <div className="flex flex-col gap-12" id="experience">
      <div className="text-center mb-4">
        <h2 className="text-3xl md:text-4xl font-bold text-white mb-4">Experience & <span className="text-gradient">Education</span></h2>
        <div className="w-20 h-1 bg-primary mx-auto rounded-full"></div>
      </div>

      <div className="relative max-w-4xl mx-auto w-full px-4">
        {/* Timeline Line */}
        <div className="absolute left-8 md:left-1/2 top-0 bottom-0 w-0.5 bg-gradient-to-b from-primary via-secondary to-accent md:-translate-x-1/2 hidden md:block"></div>
        <div className="absolute left-8 top-0 bottom-0 w-0.5 bg-gradient-to-b from-primary via-secondary to-accent block md:hidden"></div>

        <div className="flex flex-col gap-12">
          {experiences.map((exp, index) => (
            <motion.div 
              key={index}
              initial={{ opacity: 0, y: 30 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, margin: "-100px" }}
              transition={{ duration: 0.6, delay: index * 0.2 }}
              className={`relative flex flex-col md:flex-row items-start md:items-center ${
                index % 2 === 0 ? 'md:flex-row-reverse' : ''
              }`}
            >
              {/* Timeline Dot */}
              <div className="absolute left-8 md:left-1/2 w-10 h-10 rounded-full glass border-2 flex items-center justify-center z-10 -translate-x-1/2 shrink-0 md:translate-y-0 mt-1 md:mt-0" style={{ borderColor: 'inherit' }}>
                <span className={`text-lg ${exp.color.split(' ')[0]}`}>{exp.icon}</span>
              </div>
              
              {/* Content Card */}
              <div className={`w-full md:w-1/2 pl-16 md:pl-0 ${
                index % 2 === 0 ? 'md:pr-16 text-left md:text-right' : 'md:pl-16 text-left'
              }`}>
                <div className="glass-card p-6 rounded-2xl border-white/5 hover:border-white/20 transition-colors">
                  <span className="text-xs font-bold text-primary px-3 py-1 bg-primary/10 rounded-full inline-block mb-3">
                    {exp.date}
                  </span>
                  <h3 className="text-xl font-bold text-white mb-1">{exp.title}</h3>
                  <h4 className="text-sm font-medium text-text-muted mb-3">{exp.role}</h4>
                  <p className="text-sm text-text-muted leading-relaxed">
                    {exp.description}
                  </p>
                </div>
              </div>
            </motion.div>
          ))}
        </div>
      </div>
    </div>
  );
};

export default Experience;
