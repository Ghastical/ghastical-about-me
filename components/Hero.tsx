import React from 'react';
import { PROFILE } from '../constants';
import { Section } from './ui/Section';

export const Hero: React.FC = () => {
  return (
    <section className="min-h-[70vh] flex flex-col justify-center items-center text-center px-4 pt-32 pb-10 relative">
      {/* Glow Effects */}
      <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[500px] h-[500px] bg-cyan-500/10 rounded-full blur-[100px] -z-10" />
      <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[300px] h-[300px] bg-violet-500/10 rounded-full blur-[80px] -z-10 mix-blend-screen" />

      <Section className="flex flex-col items-center max-w-3xl mx-auto">
        <div className="relative group mb-10">
          <div className="absolute -inset-0.5 bg-gradient-to-r from-cyan-500 to-violet-500 rounded-full blur opacity-50 group-hover:opacity-100 transition duration-1000"></div>
          <div className="relative p-1 bg-[#050505] rounded-full">
            <img 
              src={PROFILE.avatarUrl} 
              alt={PROFILE.name} 
              className="w-32 h-32 md:w-48 md:h-48 rounded-full object-cover grayscale group-hover:grayscale-0 transition-all duration-500 ease-out"
            />
          </div>
        </div>

        <h1 className="text-6xl md:text-8xl font-bold font-display tracking-tighter mb-6 text-white">
          {PROFILE.name}
        </h1>
        
        <p className="text-xl md:text-2xl text-transparent bg-clip-text bg-gradient-to-r from-slate-200 to-slate-400 font-light mb-8 max-w-2xl">
          {PROFILE.tagline}
        </p>

        <div className="relative p-6 md:p-8 bg-white/5 backdrop-blur-sm border border-white/10 rounded-2xl max-w-2xl mx-auto">
            <p className="text-slate-300 text-lg leading-relaxed">
            {PROFILE.about}
            </p>
            <div className="absolute -top-2 -right-2 w-4 h-4 border-t-2 border-r-2 border-cyan-500 opacity-50" />
            <div className="absolute -bottom-2 -left-2 w-4 h-4 border-b-2 border-l-2 border-violet-500 opacity-50" />
        </div>
      </Section>
    </section>
  );
};