import Sidebar from './components/common/Sidebar';
import Hero from './components/sections/Hero';
import About from './components/sections/About';
import Skills from './components/sections/Skills';
import Experience from './components/sections/Experience';
import Projects from './components/sections/Projects';
import Certifications from './components/sections/Certifications';
import Education from './components/sections/Education';
import Contact from './components/sections/Contact';
import Footer from './components/common/Footer';

function App() {
  return (
    <div style={{ 
      display: 'flex',
      width: '100vw',
      height: '100vh',
      backgroundColor: '#0f172a',
      color: '#e2e8f0',
      overflow: 'hidden'
    }}>
      {/* Sidebar - fixed positioned */}
      <Sidebar />
      
      {/* Main Content Area - scrollable */}
      <main style={{ 
        flex: 1, 
        marginLeft: '100px',
        overflowY: 'auto',
        overflowX: 'hidden',
        backgroundColor: '#0f172a',
        width: '100%'
      }}>
        <Hero />
        <About />
        <Skills />
        <Experience />
        <Projects />
        <Certifications />
        <Education />
        <Contact />
        <Footer />
      </main>
    </div>
  );
}

export default App;
