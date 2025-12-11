import React from 'react';
import { motion } from 'framer-motion';
import { Section } from '../components/ui/Section';
import { Button } from '../components/ui/Button';
import { personalData } from '../data/content';

export const Products = () => {
  return (
    <Section id="products" className="bg-bg-primary">
      <div className="text-center mb-24">
         <span className="label-text text-accent-secondary mb-4 block">Curated Selection</span>
         <h2 className="section-title">
            Selected Goods
         </h2>
         <div className="w-12 h-[1px] bg-accent-primary mx-auto mt-8"></div>
      </div>

      {/* Clean Product Grid */}
      <div className="grid grid-cols-1 md:grid-cols-3 gap-12 lg:gap-20">
        {personalData.products.map((product, index) => (
          <motion.div
            key={product.id}
            initial={{ opacity: 0, y: 30 }}
            whileInView={{ opacity: 1, y: 0 }}
            transition={{ delay: index * 0.1, duration: 0.8 }}
            className="flex flex-col group"
          >
            <a 
               href={product.link} 
               target="_blank" 
               rel="noopener noreferrer"
               className="w-full aspect-square bg-bg-secondary mb-8 p-12 flex items-center justify-center relative overflow-hidden"
            >
               <img
                  src={product.image}
                  alt={product.title}
                  className="w-full h-full object-contain mix-blend-multiply group-hover:scale-105 transition-transform duration-500 ease-out"
               />
            </a>

            <div className="text-center">
               <span className="label-text text-xs text-text-tertiary mb-2 block">
                  {product.category}
               </span>
               <a 
                  href={product.link}
                  target="_blank" 
                  rel="noopener noreferrer"
                  className="font-display text-2xl text-text-primary mb-2 hover:text-accent-primary transition-colors block"
               >
                  {product.title}
               </a>
               <div className="font-sans text-sm font-medium text-text-secondary mb-6">
                  {product.price}
               </div>
               
               <Button 
                  variant="ghost" 
                  size="sm"
                  onClick={() => window.open(product.link, '_blank')}
                  className="mx-auto"
               >
                  View Details
               </Button>
            </div>
          </motion.div>
        ))}
      </div>

      {/* Newsletter / Collection Promo */}
      <div className="mt-32 border-t border-b border-divider py-20 text-center">
         <h3 className="font-display text-3xl mb-4 italic">The Winter Collection</h3>
         <p className="text-text-secondary max-w-lg mx-auto mb-8 leading-relaxed">
            Discover pieces that bring warmth and serenity to your daily rituals.
            Handpicked for the season.
         </p>
         <Button variant="primary">Shop All Arrivals</Button>
      </div>
    </Section>
  );
};
