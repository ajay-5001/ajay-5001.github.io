import { motion } from 'framer-motion';
import { FaGithub, FaExternalLinkAlt } from 'react-icons/fa';

const projects = [
  {
    title: "Prepzo AI",
    description: "AI-powered study assistant that allows engineering students to upload PDFs, ask questions, and generate exam-oriented answers using Retrieval-Augmented Generation (RAG).",
    tech: ["React", "FastAPI", "Python", "MongoDB", "Tailwind CSS"],
    github: "#",
    live: "#",
    image: "🤖"
  },
  {
    title: "Movie Recommendation System",
    description: "Machine Learning recommendation engine that suggests personalized movies using recommendation algorithms based on user preferences.",
    tech: ["Python", "Pandas", "NumPy", "Scikit-Learn"],
    github: "#",
    live: null,
    image: "🎬"
  },
  {
    title: "Fraud Detection System",
    description: "Machine learning project for identifying fraudulent financial transactions using advanced classification algorithms and data preprocessing techniques.",
    tech: ["Python", "Scikit-Learn", "Pandas"],
    github: "#",
    live: null,
    image: "🛡️"
  },
  {
    title: "Vehicle Data Analysis Dashboard",
    description: "Interactive Power BI dashboard visualizing vehicle performance, sales trends, and key metrics to aid in data-driven decision making.",
    tech: ["Power BI", "SQL", "Excel"],
    github: "#",
    live: null,
    image: "📊"
  }
];

const Projects = () => {
  return (
    <div className="flex flex-col gap-12" id="projects">
      <div className="text-center mb-4">
        <h2 className="text-3xl md:text-4xl font-bold text-white mb-4">Featured <span className="text-gradient">Projects</span></h2>
        <div className="w-20 h-1 bg-primary mx-auto rounded-full"></div>
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-2 gap-8">
        {projects.map((project, index) => (
          <motion.div
            key={index}
            whileHover={{ y: -10 }}
            className="glass-card rounded-2xl overflow-hidden border-white/5 hover:border-primary/50 transition-all duration-300 group flex flex-col h-full"
          >
            {/* Image Placeholder */}
            <div className="h-48 w-full bg-surface relative overflow-hidden flex items-center justify-center border-b border-white/5">
              <div className="absolute inset-0 bg-gradient-to-t from-background to-transparent z-10 opacity-60"></div>
              <span className="text-6xl group-hover:scale-110 transition-transform duration-500 z-0">
                {project.image}
              </span>
            </div>
            
            {/* Content */}
            <div className="p-6 flex flex-col flex-grow gap-4">
              <h3 className="text-2xl font-bold text-white group-hover:text-primary transition-colors">
                {project.title}
              </h3>
              
              <p className="text-text-muted text-sm leading-relaxed flex-grow">
                {project.description}
              </p>
              
              <div className="flex flex-wrap gap-2 mt-2">
                {project.tech.map((tech, idx) => (
                  <span key={idx} className="text-xs font-medium px-2.5 py-1 rounded-md bg-white/5 text-primary border border-primary/20">
                    {tech}
                  </span>
                ))}
              </div>
              
              <div className="flex items-center gap-4 mt-6 pt-4 border-t border-white/10">
                <a 
                  href={project.github} 
                  target="_blank" 
                  rel="noreferrer"
                  className="flex items-center gap-2 text-sm font-medium text-white hover:text-primary transition-colors"
                >
                  <FaGithub size={16} /> GitHub
                </a>
                {project.live && (
                  <a 
                    href={project.live} 
                    target="_blank" 
                    rel="noreferrer"
                    className="flex items-center gap-2 text-sm font-medium text-white hover:text-accent transition-colors"
                  >
                    <FaExternalLinkAlt size={14} /> Live Demo
                  </a>
                )}
              </div>
            </div>
          </motion.div>
        ))}
      </div>
    </div>
  );
};

export default Projects;
