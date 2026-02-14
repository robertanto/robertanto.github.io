import React from 'react';
import Navbar from './components/Navbar';
import Hero from './components/Hero';
import About from './components/About';
import Experience from './components/Experience';
import Publications from './components/Publications';
import Certifications from './components/Certifications';
import Projects from './components/Projects';
import Footer from './components/Footer';
import './App.css';

function App() {
  return (
    <div className="app bg-bg-primary text-primary min-h-screen">
      <Navbar />
      <main>
        <Hero />
        <About />
        <Experience />
        <Publications />
        <Certifications />
        <Projects />
      </main>
      <Footer />
    </div>
  );
}

export default App;
