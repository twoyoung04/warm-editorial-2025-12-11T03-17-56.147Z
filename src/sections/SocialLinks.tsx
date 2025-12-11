import React from 'react';
import { motion } from 'framer-motion';
import { Section } from '../components/ui/Section';
import { personalData } from '../data/content';

export const SocialLinks = () => {
  return (
    <Section className="py-12 border-y-2 border-dashed border-text-primary/20 bg-white/50">
      <div className="flex flex-wrap justify-center gap-8 md:gap-12">
        {personalData.socials.map((social, index) => (
          <motion.a
            key={social.name}
            href={social.url}
            target="_blank"
            rel="noopener noreferrer"
            initial={{ opacity: 0, scale: 0 }}
            whileInView={{ opacity: 1, scale: 1 }}
            transition={{ delay: index * 0.1, type: "spring" }}
            whileHover={{ scale: 1.1, rotate: index % 2 === 0 ? 5 : -5 }}
            className="group flex flex-col items-center gap-2"
          >
            <div className={`w-16 h-16 flex items-center justify-center bg-white border-2 border-text-primary shadow-sticker rounded-full transform transition-transform duration-300 group-hover:shadow-none group-hover:translate-x-[3px] group-hover:translate-y-[3px] ${index % 2 === 0 ? 'rotate-3' : '-rotate-3'}`}>
              <social.icon className={`w-8 h-8 text-text-primary ${social.color.replace('hover:', 'group-hover:')}`} />
            </div>
            <span className="font-hand font-bold text-xl text-text-primary bg-accent-yellow/30 px-2 rotate-1 group-hover:bg-accent-yellow group-hover:-rotate-1 transition-all">
              {social.name}
            </span>
          </motion.a>
        ))}
      </div>
    </Section>
  );
};
