import { motion } from 'framer-motion';
import { FaCertificate, FaExternalLinkAlt } from 'react-icons/fa';

const certifications = [
  {
    title: "Python Programming",
    provider: "Provider Name",
    date: "Aug 2023",
    link: "#"
  },
  {
    title: "SQL Fundamentals",
    provider: "Provider Name",
    date: "Jul 2023",
    link: "#"
  },
  {
    title: "Modern Web Development",
    provider: "Provider Name",
    date: "May 2023",
    link: "#"
  },
  {
    title: "Data Analysis with Power BI",
    provider: "Provider Name",
    date: "Mar 2023",
    link: "#"
  },
  {
    title: "AI Fundamentals",
    provider: "Provider Name",
    date: "Jan 2024",
    link: "#"
  },
  {
    title: "JavaScript Essentials",
    provider: "Provider Name",
    date: "Feb 2023",
    link: "#"
  }
];

const Certifications = () => {
  return (
    <div className="flex flex-col gap-12" id="certifications">
      <div className="text-center mb-4">
        <h2 className="text-3xl md:text-4xl font-bold text-white mb-4">My <span className="text-gradient">Certifications</span></h2>
        <div className="w-20 h-1 bg-primary mx-auto rounded-full"></div>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
        {certifications.map((cert, index) => (
          <motion.div
            key={index}
            whileHover={{ y: -5, scale: 1.02 }}
            className="glass-card p-6 rounded-xl flex flex-col justify-between border-white/5 hover:border-primary/30 transition-all group"
          >
            <div className="flex items-start gap-4 mb-4">
              <div className="w-12 h-12 rounded-full bg-primary/10 flex items-center justify-center shrink-0 text-primary group-hover:bg-primary group-hover:text-white transition-colors">
                <FaCertificate size={24} />
              </div>
              <div>
                <h3 className="text-lg font-bold text-white mb-1 group-hover:text-primary transition-colors">{cert.title}</h3>
                <p className="text-sm font-medium text-text-muted">{cert.provider}</p>
                <p className="text-xs text-white/50 mt-1">{cert.date}</p>
              </div>
            </div>
            
            <a 
              href={cert.link}
              target="_blank"
              rel="noreferrer"
              className="mt-4 flex items-center justify-center gap-2 w-full py-2.5 rounded-lg bg-white/5 hover:bg-white/10 text-sm font-medium text-white transition-colors"
            >
              View Certificate <FaExternalLinkAlt size={12} />
            </a>
          </motion.div>
        ))}
      </div>
    </div>
  );
};

export default Certifications;
