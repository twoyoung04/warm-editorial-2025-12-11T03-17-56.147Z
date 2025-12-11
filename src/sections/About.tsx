import { useRef } from 'react';
import gsap from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';
import { useGSAP } from '@gsap/react';
import { Section } from '../components/ui/Section';
import { personalData } from '../data/content';

gsap.registerPlugin(ScrollTrigger);

export const About = () => {
  const sectionRef = useRef(null);
  const contentRef = useRef(null);
  const imageRef = useRef(null);

  useGSAP(() => {
    // Content Animation
    gsap.from(contentRef.current?.children || [], {
      y: 50,
      opacity: 0,
      duration: 1,
      stagger: 0.2,
      scrollTrigger: {
        trigger: sectionRef.current,
        start: "top 70%",
      }
    });

    // Image Animation
    gsap.from(imageRef.current, {
      y: 100,
      opacity: 0,
      rotate: 5,
      duration: 1.2,
      scrollTrigger: {
        trigger: sectionRef.current,
        start: "top 60%",
        scrub: 1 // Gentle parallax on scroll
      }
    });

  }, { scope: sectionRef });

  return (
    <Section id="about" ref={sectionRef} className="bg-bg-primary overflow-hidden">
      <div className="grid grid-cols-1 lg:grid-cols-12 gap-16 lg:gap-24 items-start">
        
        {/* Left Content - Editorial Text */}
        <div ref={contentRef} className="lg:col-span-7">
           <div className="mb-12">
              <span className="label-text text-accent-primary mb-4 block">Our Philosophy</span>
              <h2 className="section-title mb-8">
                {personalData.about.title}
              </h2>
           </div>
           
           <div className="font-body text-lg md:text-xl leading-relaxed text-text-secondary space-y-6">
              <p className="first-letter:text-6xl first-letter:font-display first-letter:float-left first-letter:mr-4 first-letter:mt-[-10px] first-letter:text-text-primary">
                 {personalData.about.description}
              </p>
              <p>
                 Authenticity is the currency of our interactions. We believe in the power of slow living, where every object tells a story and every moment is savored.
              </p>
              
              <blockquote className="border-l-2 border-accent-primary pl-6 py-2 my-8 italic text-2xl text-text-primary font-display">
                 "Style is a way to say who you are without having to speak."
              </blockquote>
           </div>

           {/* Stats Minimalist */}
           <div className="grid grid-cols-3 gap-12 mt-16 pt-8 border-t border-divider">
              {personalData.about.stats.map((stat, index) => (
                 <div key={index} className="text-left">
                    <div className="text-4xl font-display text-text-primary mb-2">{stat.value}</div>
                    <div className="label-text text-xs text-text-tertiary">{stat.label}</div>
                 </div>
              ))}
           </div>
        </div>

        {/* Right Content - Visual */}
        <div className="lg:col-span-5 relative mt-12 lg:mt-0">
           <div ref={imageRef} className="relative z-10">
              <img 
                src="https://images.unsplash.com/photo-1493857671505-72967e2e2760?q=80&w=3540&auto=format&fit=crop"
                alt="Lifestyle Detail" 
                className="w-full aspect-[3/4] object-cover shadow-soft"
              />
              <div className="absolute -bottom-8 -right-8 w-full h-full border border-accent-secondary/20 -z-10 hidden md:block"></div>
           </div>
           
           {/* Decorative Text */}
           <div className="absolute -left-24 top-1/2 -rotate-90 origin-center hidden xl:block">
              <span className="text-8xl font-display text-bg-secondary opacity-50 whitespace-nowrap">
                EST. 2024
              </span>
           </div>
        </div>

      </div>
    </Section>
  );
};
