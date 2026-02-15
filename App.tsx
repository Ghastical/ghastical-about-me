import React from 'react';
import { Hero } from './components/Hero';
import { Stats } from './components/Stats';
import { Experience } from './components/Experience';
import { Contact } from './components/Contact';

function App() {
  return (
    <main className="min-h-screen bg-[#050505] text-slate-200 selection:bg-cyan-500/30 relative overflow-x-hidden">
      <div className="fixed inset-0 bg-grid z-0 pointer-events-none" />
      
      <div className="relative z-10 max-w-7xl mx-auto flex flex-col gap-10 sm:gap-20 pb-20">
        <Hero />
        <Stats />
        <Experience />
        <Contact />
        
        <footer className="py-10 text-center text-slate-600 text-sm">
          <p>© {new Date().getFullYear()} ghastical. All rights reserved.</p>
        </footer>
      </div>
    </main>
  );
}

export default App;