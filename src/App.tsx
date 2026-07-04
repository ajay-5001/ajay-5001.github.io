import Navbar from './components/Navbar';
import Hero from './components/Hero';
import About from './components/About';
import Skills from './components/Skills';
import Projects from './components/Projects';
import Experience from './components/Experience';
import Certifications from './components/Certifications';
import GithubStats from './components/GithubStats';
import Achievements from './components/Achievements';
import Contact from './components/Contact';
import Footer from './components/Footer';
import SectionWrapper from './components/SectionWrapper';

function App() {
  return (
    <div className="min-h-screen bg-background text-text-main font-sans selection:bg-primary/30 selection:text-white">
      {/* Background Effect */}
      <div className="fixed inset-0 z-[-1] pointer-events-none">
        <div className="absolute inset-0 bg-[radial-gradient(circle_at_center,rgba(99,102,241,0.03)_0,rgba(0,0,0,0)_100%)]"></div>
      </div>

      <Navbar />
      
      <main>
        <Hero />
        
        <SectionWrapper id="about-section">
          <About />
        </SectionWrapper>
        
        <SectionWrapper id="skills-section">
          <Skills />
        </SectionWrapper>
        
        <SectionWrapper id="projects-section">
          <Projects />
        </SectionWrapper>
        
        <SectionWrapper id="experience-section">
          <Experience />
        </SectionWrapper>
        
        <SectionWrapper id="certifications-section">
          <Certifications />
        </SectionWrapper>
        
        <SectionWrapper id="github-section">
          <GithubStats />
        </SectionWrapper>
        
        <SectionWrapper id="achievements-section">
          <Achievements />
        </SectionWrapper>
        
        <SectionWrapper id="contact-section">
          <Contact />
        </SectionWrapper>
      </main>

      <Footer />
    </div>
  );
}

export default App;
