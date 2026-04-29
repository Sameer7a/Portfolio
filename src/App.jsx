import Navbar from './components/Navbar';
import Hero from './components/Hero';
import About from './components/About';
import Skills from './components/Skills';
import Projects from './components/Projects';
import Achievements from './components/Achievements';
import Services from './components/Services';
import Contact from './components/Contact';

function App() {
  return (
    <div className="min-h-screen text-[var(--color-foreground)] antialiased font-sans selection:bg-[var(--color-primary)] selection:text-black">
      <Navbar />
      
      <main>
        <Hero />
        <About />
        <Skills />
        <Projects />
        <Achievements />
        <Services />
        <Contact />
      </main>

      <footer className="border-t border-[var(--color-card-border)] py-8 mt-12 text-center text-gray-400">
        <div className="container mx-auto px-6">
          <p>© {new Date().getFullYear()} Sameer Alam. All rights reserved.</p>
          <p className="text-sm mt-2">
            Designed & Built with React, Tailwind CSS & Framer Motion.
          </p>
        </div>
      </footer>
    </div>
  );
}

export default App;
