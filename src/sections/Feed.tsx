import React, { useRef } from 'react';
import { motion } from 'framer-motion';
import { Section } from '../components/ui/Section';
import { personalData } from '../data/content';
import { ArrowRight } from 'lucide-react';

export const Feed = () => {
  const scrollRef = useRef<HTMLDivElement>(null);

  return (
    <Section id="feed" className="bg-bg-secondary overflow-hidden">
      <div className="flex flex-col md:flex-row justify-between items-end mb-12 border-b border-divider pb-6">
         <div>
            <span className="label-text text-accent-primary mb-2 block">Visual Archive</span>
            <h2 className="section-title mb-0">Life & Style</h2>
         </div>
         <div className="flex gap-4 items-center mt-4 md:mt-0">
            <span className="label-text text-text-tertiary hidden md:block">Scroll to explore</span>
            <div className="flex gap-2">
              <button 
                onClick={() => scrollRef.current?.scrollBy({ left: -400, behavior: 'smooth' })}
                className="w-10 h-10 border border-divider rounded-full flex items-center justify-center hover:bg-white hover:border-accent-primary transition-all"
              >
                ←
              </button>
              <button 
                onClick={() => scrollRef.current?.scrollBy({ left: 400, behavior: 'smooth' })}
                className="w-10 h-10 border border-divider rounded-full flex items-center justify-center hover:bg-white hover:border-accent-primary transition-all"
              >
                →
              </button>
            </div>
         </div>
      </div>

      {/* Horizontal Scroll Container */}
      {/* -mr-[50vw] allows the scroll to extend to the right edge of screen if needed, 
          but for simplicity and alignment, we keep it contained or just wide enough. */}
      <div 
        ref={scrollRef}
        className="flex gap-8 overflow-x-auto pb-12 snap-x snap-mandatory scrollbar-hide -mx-4 px-4 md:mx-0 md:px-0"
        style={{ 
          scrollbarWidth: 'none',  /* Firefox */
          msOverflowStyle: 'none',  /* IE 10+ */
        }}
      >
        <style>{`
          /* Hide scrollbar for Chrome, Safari and Opera */
          .scrollbar-hide::-webkit-scrollbar {
            display: none;
          }
        `}</style>

        {personalData.feed.map((post, index) => (
          <motion.article
            key={post.id}
            initial={{ opacity: 0, x: 50 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ root: scrollRef, once: true, margin: "0px 100px 0px 0px" }}
            transition={{ delay: index * 0.1, duration: 0.8 }}
            className="group cursor-pointer flex-shrink-0 w-[85vw] sm:w-[400px] snap-center"
          >
            <div className="aspect-[4/5] overflow-hidden mb-6 relative bg-gray-100">
               <img
                 src={post.image}
                 alt={post.title}
                 className="w-full h-full object-cover filter sepia-[0.1] group-hover:scale-105 group-hover:sepia-0 transition-all duration-700 ease-out"
               />
               <div className="absolute inset-0 bg-black/0 group-hover:bg-black/5 transition-colors duration-500"></div>
               
               {/* Floating Badge */}
               <div className="absolute top-4 left-4 bg-white/90 backdrop-blur-sm px-3 py-1 text-[10px] font-bold uppercase tracking-wider text-text-primary opacity-0 group-hover:opacity-100 transition-opacity duration-300">
                  {post.platform}
               </div>
            </div>
            
            <div className="space-y-3 pr-4">
               <div className="flex items-center gap-3 text-xs font-sans font-medium text-text-tertiary border-t border-divider pt-3">
                  <span className="uppercase tracking-wider">Oct 24</span>
                  <span className="w-1 h-1 bg-accent-primary rounded-full"></span>
                  <span>By {personalData.name.split(' ')[0]}</span>
               </div>
               <h3 className="font-display text-2xl leading-snug text-text-primary group-hover:text-accent-primary transition-colors line-clamp-2">
                  {post.title}
               </h3>
               <div className="flex items-center text-accent-secondary text-sm font-bold group/link">
                  Read Story <ArrowRight className="w-4 h-4 ml-2 transition-transform group-hover/link:translate-x-1" />
               </div>
            </div>
          </motion.article>
        ))}
        
        {/* Padding element to ensure last item isn't flush with edge */}
        <div className="w-4 md:w-0 flex-shrink-0"></div>
      </div>
    </Section>
  );
};
