import React, { useState } from 'react';
import { CONTACT } from '../constants';
import { Section } from './ui/Section';
import { Copy, Check, ExternalLink, ArrowRight } from 'lucide-react';

export const Contact: React.FC = () => {
  const [copiedId, setCopiedId] = useState<string | null>(null);

  const handleCopy = (id: string, value: string) => {
    navigator.clipboard.writeText(value);
    setCopiedId(id);
    setTimeout(() => setCopiedId(null), 2000);
  };

  return (
    <section className="py-10 px-4 mb-10">
      <div className="max-w-3xl mx-auto">
        <Section className="text-center mb-10">
          <h2 className="text-3xl font-display font-bold text-white mb-2">Ready to Connect?</h2>
        </Section>

        <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
          {CONTACT.map((item, index) => {
            const Icon = item.icon;
            const isCopied = copiedId === item.id;
            const isDiscord = item.label === 'Discord';

            return (
              <Section key={item.id} delay={index * 150}>
                <div className={`
                    relative overflow-hidden p-6 rounded-2xl border transition-all duration-300
                    ${isDiscord 
                        ? 'bg-[#5865F2]/10 border-[#5865F2]/20 hover:border-[#5865F2]/50 hover:bg-[#5865F2]/20' 
                        : 'bg-white/5 border-white/10 hover:border-white/20 hover:bg-white/10'
                    }
                `}>
                  <div className="flex items-start justify-between mb-8">
                    <div className={`p-3 rounded-lg ${isDiscord ? 'bg-[#5865F2] text-white' : 'bg-white text-black'}`}>
                        <Icon size={24} />
                    </div>
                    {item.href ? (
                        <div className="p-2 bg-white/5 rounded-full text-slate-400">
                             <ExternalLink size={16} />
                        </div>
                    ) : (
                        <div className="p-2 bg-white/5 rounded-full text-slate-400">
                            {isCopied ? <Check size={16} className="text-green-400" /> : <Copy size={16} />}
                        </div>
                    )}
                  </div>
                  
                  <div>
                    <h3 className="text-slate-400 text-sm font-medium mb-1">{item.label}</h3>
                    <p className="text-xl font-bold text-white font-mono tracking-tight">{item.value}</p>
                  </div>

                  {item.href ? (
                    <a
                      href={item.href}
                      className="absolute inset-0 z-10"
                      aria-label={`Open ${item.label}`}
                    />
                  ) : item.copyable ? (
                    <button
                      onClick={() => handleCopy(item.id, item.value)}
                      className="absolute inset-0 z-10 cursor-copy"
                      aria-label={`Copy ${item.label}`}
                    />
                  ) : null}
                </div>
              </Section>
            );
          })}
        </div>
      </div>
    </section>
  );
};