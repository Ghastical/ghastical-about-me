import React from 'react';
import { STATS } from '../constants';
import { Section } from './ui/Section';

export const Stats: React.FC = () => {
  return (
    <section className="px-4">
      <div className="max-w-4xl mx-auto">
        <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
          {STATS.map((stat, index) => {
            const Icon = stat.icon;
            return (
              <Section key={stat.id} delay={index * 150}>
                <div className="group relative bg-[#0a0a0a] border border-white/5 p-8 rounded-2xl flex items-center justify-between overflow-hidden hover:border-cyan-500/20 transition-all duration-500">
                  <div className="absolute right-0 top-1/2 -translate-y-1/2 opacity-5 scale-150 group-hover:scale-[2] transition-transform duration-700 pointer-events-none">
                     <Icon size={120} />
                  </div>
                  
                  <div className="relative z-10">
                    <p className="text-slate-500 font-medium mb-1 text-sm uppercase tracking-wider">{stat.label}</p>
                    <p className={`text-4xl md:text-5xl font-display font-bold ${stat.color} drop-shadow-lg`}>{stat.value}</p>
                  </div>
                  <div className="relative z-10 p-4 rounded-xl bg-white/5 border border-white/5 backdrop-blur-sm text-slate-300">
                    <Icon size={24} />
                  </div>
                </div>
              </Section>
            );
          })}
        </div>
      </div>
    </section>
  );
};