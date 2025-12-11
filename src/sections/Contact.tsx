import React, { useState } from 'react';
import { Section } from '../components/ui/Section';
import { Button } from '../components/ui/Button';
import { personalData } from '../data/content';

export const Contact = () => {
  const [formState, setFormState] = useState<'idle' | 'submitting' | 'success'>('idle');

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    setFormState('submitting');
    setTimeout(() => setFormState('success'), 1500);
  };

  return (
    <Section id="contact" className="bg-bg-tertiary">
      <div className="max-w-4xl mx-auto">
        
        <div className="text-center mb-16">
           <span className="label-text text-accent-primary mb-4 block">Get in Touch</span>
           <h2 className="section-title mb-6">
              Start a Conversation
           </h2>
           <p className="body-text text-center max-w-lg mx-auto">
              We're always open to discussing new projects, creative opportunities, or simply sharing a cup of coffee.
           </p>
        </div>

        <form onSubmit={handleSubmit} className="bg-surface p-8 md:p-16 shadow-soft">
           {formState === 'success' ? (
              <div className="text-center py-12">
                 <h3 className="font-display text-2xl text-accent-secondary mb-4">Thank you.</h3>
                 <p className="body-text mb-8">We have received your message and will respond shortly.</p>
                 <Button variant="outline" onClick={() => setFormState('idle')}>
                    Send Another Message
                 </Button>
              </div>
           ) : (
              <div className="grid grid-cols-1 gap-12">
                 <div className="grid grid-cols-1 md:grid-cols-2 gap-12">
                    <div className="group relative">
                       <input 
                         type="text" 
                         required
                         className="w-full bg-transparent border-b border-divider py-4 font-body text-lg text-text-primary focus:border-accent-primary outline-none transition-colors placeholder-transparent peer"
                         id="name"
                         placeholder="Name"
                       />
                       <label htmlFor="name" className="absolute left-0 top-4 text-text-tertiary transition-all duration-300 peer-focus:-top-4 peer-focus:text-xs peer-focus:text-accent-primary peer-not-placeholder-shown:-top-4 peer-not-placeholder-shown:text-xs">
                          Name
                       </label>
                    </div>
                    <div className="group relative">
                       <input 
                         type="email" 
                         required
                         className="w-full bg-transparent border-b border-divider py-4 font-body text-lg text-text-primary focus:border-accent-primary outline-none transition-colors placeholder-transparent peer"
                         id="email"
                         placeholder="Email"
                       />
                       <label htmlFor="email" className="absolute left-0 top-4 text-text-tertiary transition-all duration-300 peer-focus:-top-4 peer-focus:text-xs peer-focus:text-accent-primary peer-not-placeholder-shown:-top-4 peer-not-placeholder-shown:text-xs">
                          Email
                       </label>
                    </div>
                 </div>

                 <div className="group relative">
                    <textarea 
                      required
                      rows={1}
                      className="w-full bg-transparent border-b border-divider py-4 font-body text-lg text-text-primary focus:border-accent-primary outline-none transition-colors placeholder-transparent peer resize-none"
                      id="message"
                      placeholder="Message"
                      onInput={(e) => {
                        const target = e.target as HTMLTextAreaElement;
                        target.style.height = 'auto';
                        target.style.height = target.scrollHeight + 'px';
                      }}
                    />
                    <label htmlFor="message" className="absolute left-0 top-4 text-text-tertiary transition-all duration-300 peer-focus:-top-4 peer-focus:text-xs peer-focus:text-accent-primary peer-not-placeholder-shown:-top-4 peer-not-placeholder-shown:text-xs">
                       Message
                    </label>
                 </div>

                 <div className="flex justify-center pt-8">
                    <Button type="submit" disabled={formState === 'submitting'} size="lg" className="w-full md:w-auto min-w-[200px]">
                       {formState === 'submitting' ? 'Sending...' : 'Send Message'}
                    </Button>
                 </div>
              </div>
           )}
        </form>

        <div className="flex justify-center gap-8 mt-16 opacity-60 hover:opacity-100 transition-opacity">
           {personalData.socials.slice(0, 3).map((social, index) => (
              <a key={index} href={social.url} className="text-text-secondary hover:text-accent-primary transition-colors">
                 <social.icon size={24} strokeWidth={1} />
              </a>
           ))}
        </div>

      </div>
    </Section>
  );
};
