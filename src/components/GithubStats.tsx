import { motion } from 'framer-motion';

const GithubStats = () => {
  // Replace this with the actual GitHub username
  const githubUsername = 'ajay';

  return (
    <div className="flex flex-col gap-12" id="github">
      <div className="text-center mb-4">
        <h2 className="text-3xl md:text-4xl font-bold text-white mb-4">GitHub <span className="text-gradient">Contributions</span></h2>
        <div className="w-20 h-1 bg-primary mx-auto rounded-full"></div>
      </div>

      <div className="flex flex-col gap-8 items-center">
        {/* Contribution Graph */}
        <motion.div 
          whileHover={{ scale: 1.01 }}
          className="glass-card p-4 rounded-xl w-full max-w-4xl overflow-hidden flex justify-center bg-surface/80"
        >
          <img 
            src={`https://ghchart.rshah.org/6366F1/${githubUsername}`} 
            alt={`${githubUsername}'s Github chart`} 
            className="w-full object-contain filter hue-rotate-[0deg] saturate-[1.5]"
          />
        </motion.div>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6 w-full max-w-5xl">
          {/* Top Languages */}
          <motion.div whileHover={{ y: -5 }} className="glass-card p-4 rounded-xl flex justify-center bg-surface/80">
            <img 
              src={`https://github-readme-stats.vercel.app/api/top-langs/?username=${githubUsername}&layout=compact&theme=vision-friendly-dark&bg_color=00000000&hide_border=true&title_color=6366F1&text_color=9CA3AF&icon_color=06B6D4`} 
              alt="Top Languages" 
              className="w-full object-contain"
            />
          </motion.div>

          {/* GitHub Stats */}
          <motion.div whileHover={{ y: -5 }} className="glass-card p-4 rounded-xl flex justify-center bg-surface/80">
            <img 
              src={`https://github-readme-stats.vercel.app/api?username=${githubUsername}&show_icons=true&theme=vision-friendly-dark&bg_color=00000000&hide_border=true&title_color=6366F1&text_color=9CA3AF&icon_color=06B6D4`} 
              alt="GitHub Stats" 
              className="w-full object-contain"
            />
          </motion.div>

          {/* Streak Stats */}
          <motion.div whileHover={{ y: -5 }} className="glass-card p-4 rounded-xl flex justify-center bg-surface/80">
            <img 
              src={`https://github-readme-streak-stats.herokuapp.com/?user=${githubUsername}&theme=vision-friendly-dark&background=00000000&hide_border=true&stroke=0000&ring=6366F1&fire=06B6D4&currStreakNum=F9FAFB`} 
              alt="GitHub Streak" 
              className="w-full object-contain"
            />
          </motion.div>
        </div>
      </div>
    </div>
  );
};

export default GithubStats;
