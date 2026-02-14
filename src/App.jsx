import React from 'react';
import Navbar from './components/Navbar';
import Hero from './components/Hero';
import Experience from './components/Experience';
import Publications from './components/Publications';
import Projects from './components/Projects';
import Footer from './components/Footer';
import './App.css';

function App() {
  return (
    <div className="app bg-bg-primary text-primary min-h-screen">
      <Navbar />
      <main>
        <Hero />
        <Experience />
        <Publications />
        <Projects />
      </main>
      <Footer />
    </div>
  );
}

export default App;
