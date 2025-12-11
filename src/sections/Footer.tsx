import React from 'react';
import { personalData } from '../data/content';

export const Footer = () => {
  return (
    <footer className="bg-bg-primary border-t border-divider py-20">
      <div className="container-editorial">
        <div className="grid grid-cols-1 md:grid-cols-12 gap-12 mb-20">
           
           {/* Brand Column */}
           <div className="md:col-span-5">
              <h2 className="font-display text-4xl text-text-primary mb-6">
                 {personalData.name.split(' ')[0]}<span className="text-accent-primary italic">.</span>
              </h2>
              <p className="body-text text-sm max-w-sm">
                 A digital archive of simple moments and curated aesthetics. 
                 Dedicated to the art of slow living.
              </p>
           </div>

           <div className="md:col-span-1"></div>

           {/* Links Column */}
           <div className="md:col-span-3">
              <h3 className="label-text mb-8 text-text-primary">Navigate</h3>
              <ul className="space-y-4 font-display text-lg text-text-secondary">
                 {['About', 'Gallery', 'Goods', 'Contact'].map(item => (
                    <li key={item}>
                       <a href={`#${item.toLowerCase()}`} className="hover:text-accent-primary hover:pl-2 transition-all duration-300 block">
                          {item}
                       </a>
                    </li>
                 ))}
              </ul>
           </div>

           {/* Social Column */}
           <div className="md:col-span-3">
              <h3 className="label-text mb-8 text-text-primary">Connect</h3>
              <ul className="space-y-4 font-display text-lg text-text-secondary">
                 {personalData.socials.map(social => (
                    <li key={social.name}>
                       <a href={social.url} className="hover:text-accent-primary transition-colors flex items-center gap-2 group">
                          {social.name}
                          <span className="opacity-0 -translate-x-2 group-hover:opacity-100 group-hover:translate-x-0 transition-all text-xs">→</span>
                       </a>
                    </li>
                 ))}
              </ul>
           </div>

        </div>

        <div className="border-t border-divider pt-8 flex flex-col md:flex-row justify-between items-center gap-4 text-xs font-sans uppercase tracking-widest text-text-tertiary">
           <p>© {new Date().getFullYear()} Warm Editorial. All rights reserved.</p>
           <p>Designed with <span className="text-accent-primary">♥</span> by Lumi</p>
        </div>
      </div>
    </footer>
  );
};
