import React from 'react';
import { EXPERIENCE } from '../constants';
import { Section } from './ui/Section';
import { ExternalLink, ChevronRight } from 'lucide-react';

export const Experience: React.FC = () => {
  return (
    <section className="py-10 px-4">
      <div className="max-w-4xl mx-auto">
        <Section className="mb-10 flex items-center gap-4">
          <div className="h-px bg-gradient-to-r from-transparent to-slate-700 flex-1" />
          <h2 className="text-2xl font-display font-bold text-white uppercase tracking-widest">Experience</h2>
          <div className="h-px bg-gradient-to-l from-transparent to-slate-700 flex-1" />
        </Section>

        <div className="space-y-4">
          {EXPERIENCE.map((exp, index) => {
            const Icon = exp.icon;
            const CardContent = (
              <div className="flex flex-col md:flex-row gap-6 items-start md:items-center relative p-6 md:p-8">
                <div className="flex-shrink-0">
                  <div className="w-12 h-12 rounded-lg bg-gradient-to-br from-slate-800 to-black border border-white/10 flex items-center justify-center text-slate-300 group-hover:text-cyan-400 group-hover:border-cyan-500/30 transition-colors duration-300 shadow-lg">
                    <Icon size={24} />
                  </div>
                </div>
                <div className="flex-grow">
                  <div className="flex flex-col md:flex-row md:items-center gap-2 mb-1">
                    <h3 className="text-xl font-bold text-white group-hover:text-cyan-300 transition-colors">
                        {exp.role}
                    </h3>
                    <span className="hidden md:inline text-slate-600">•</span>
                    <p className="text-slate-400 font-medium text-sm tracking-wide">
                        {exp.organization}
                    </p>
                  </div>
                  <p className="text-slate-400 leading-relaxed text-sm md:text-base max-w-2xl group-hover:text-slate-300 transition-colors">
                    {exp.description}
                  </p>
                </div>
                <div className="absolute right-6 top-6 md:top-1/2 md:-translate-y-1/2 opacity-0 -translate-x-4 group-hover:opacity-100 group-hover:translate-x-0 transition-all duration-300 text-cyan-400">
                    {exp.href ? <ExternalLink size={20} /> : <ChevronRight size={20} />}
                </div>
              </div>
            );

            const Wrapper = exp.href ? 'a' : 'div';
            const props = exp.href ? {
                href: exp.href,
                target: "_blank",
                rel: "noopener noreferrer",
                className: "block group relative bg-[#0a0a0a] border border-white/5 rounded-2xl hover:border-cyan-500/30 hover:shadow-[0_0_30px_-10px_rgba(6,182,212,0.15)] transition-all duration-300"
            } : {
                className: "group relative bg-[#0a0a0a] border border-white/5 rounded-2xl hover:border-white/10 transition-all duration-300"
            };

            return (
              <Section key={exp.id} delay={index * 100}>
                {/* @ts-ignore */}
                <Wrapper {...props}>
                    {CardContent}
                </Wrapper>
              </Section>
            );
          })}
        </div>
      </div>
    </section>
  );
};