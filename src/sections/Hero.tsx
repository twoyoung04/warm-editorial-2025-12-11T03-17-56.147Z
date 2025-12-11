import { useRef } from 'react';
import gsap from 'gsap';
import { useGSAP } from '@gsap/react';
import { Section } from '../components/ui/Section';
import { Button } from '../components/ui/Button';
import { personalData } from '../data/content';

export const Hero = () => {
  const containerRef = useRef(null);
  const titleRef = useRef(null);
  const imageRef = useRef(null);
  const textRef = useRef(null);

  useGSAP(() => {
    const tl = gsap.timeline({ defaults: { ease: 'power3.out' } });

    // Initial Reveal
    tl.fromTo(titleRef.current, 
      { y: 100, opacity: 0, skewY: 5 },
      { y: 0, opacity: 1, skewY: 0, duration: 1.5 }
    )
    .fromTo(textRef.current,
      { y: 50, opacity: 0 },
      { y: 0, opacity: 1, duration: 1 },
      '-=1'
    )
    .fromTo(imageRef.current,
      { scale: 1.1, opacity: 0, filter: 'blur(10px)' },
      { scale: 1, opacity: 1, filter: 'blur(0px)', duration: 2, ease: 'power2.out' },
      '-=1.5'
    );

    // Parallax Effect on Mouse Move
    const handleMouseMove = (e: MouseEvent) => {
      if (!containerRef.current) return;
      const { clientX, clientY } = e;
      const { innerWidth, innerHeight } = window;
      
      const x = (clientX - innerWidth / 2) / innerWidth;
      const y = (clientY - innerHeight / 2) / innerHeight;

      gsap.to(imageRef.current, {
        x: x * 30,
        y: y * 30,
        duration: 1,
        ease: 'power2.out'
      });
      
      gsap.to(titleRef.current, {
        x: -x * 20,
        y: -y * 20,
        duration: 1,
        ease: 'power2.out'
      });
    };

    window.addEventListener('mousemove', handleMouseMove);
    return () => window.removeEventListener('mousemove', handleMouseMove);
  }, { scope: containerRef });

  return (
    <Section ref={containerRef} className="min-h-screen flex items-center bg-bg-primary overflow-hidden relative pt-20">
      {/* Background Texture Overlay */}
      <div className="absolute inset-0 opacity-[0.03] pointer-events-none z-0 mix-blend-multiply" 
           style={{ backgroundImage: `url("data:image/svg+xml,%3Csvg viewBox='0 0 200 200' xmlns='http://www.w3.org/2000/svg'%3E%3Cfilter id='noiseFilter'%3E%3CfeTurbulence type='fractalNoise' baseFrequency='0.65' numOctaves='3' stitchTiles='stitch'/%3E%3C/filter%3E%3Crect width='100%25' height='100%25' filter='url(%23noiseFilter)'/%3E%3C/svg%3E")` }}>
      </div>

      <div className="container-editorial relative z-10 w-full">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 items-center">
          
          {/* Typography Column */}
          <div className="lg:col-span-6 flex flex-col justify-center">
            <div className="mb-6 flex items-center gap-4 opacity-60">
               <span className="w-12 h-[1px] bg-text-tertiary"></span>
               <span className="label-text tracking-widest">Volume 01 / Editorial</span>
            </div>

            <div className="overflow-hidden mb-8">
              <h1 ref={titleRef} className="hero-title text-text-primary">
                Simple<br/>
                <span className="italic font-light text-accent-secondary ml-4">Warmth</span><br/>
                Living
              </h1>
            </div>

            <div ref={textRef} className="max-w-md pl-2 border-l border-accent-primary/30">
              <p className="body-text mb-8">
                {personalData.tagline} — A collection of moments, thoughts, and aesthetics curated for the gentle soul.
              </p>
              
              <div className="flex gap-6 items-center">
                <Button 
                  onClick={() => document.getElementById('about')?.scrollIntoView({behavior: 'smooth'})}
                  variant="outline"
                  className="border-text-primary text-text-primary hover:bg-text-primary hover:text-white"
                >
                  Explore Journal
                </Button>
                <div className="flex items-center gap-4">
                   {personalData.socials.slice(0,3).map((social, index) => (
                      <a 
                        key={index}
                        href={social.url}
                        target="_blank"
                        rel="noopener noreferrer"
                        className="text-text-tertiary hover:text-accent-primary transition-colors"
                      >
                         <social.icon size={20} />
                      </a>
                   ))}
                </div>
              </div>
            </div>
          </div>

          {/* Image Column */}
          <div className="lg:col-span-6 relative h-[60vh] lg:h-[80vh] flex items-center justify-center lg:justify-end">
             <div className="relative w-full h-full max-h-[800px] overflow-hidden">
                {/* Soft Tint Overlay */}
                <div className="absolute inset-0 bg-color-surface-tint mix-blend-overlay z-10 pointer-events-none"></div>
                
                <img 
                  ref={imageRef}
                  src={personalData.heroImage} 
                  alt="Editorial Cover" 
                  className="w-full h-full object-cover object-center img-editorial origin-center"
                />
             </div>
             
             {/* Floating Caption */}
             <div className="absolute bottom-12 -left-12 z-20 bg-white p-6 shadow-soft max-w-[200px] hidden lg:block">
                <p className="font-display text-lg italic text-text-primary">
                   "Capturing the essence of slow living."
                </p>
                <p className="text-xs font-sans uppercase tracking-widest text-text-tertiary mt-2">
                   Photographed by {personalData.name.split(' ')[0]}
                </p>
             </div>
          </div>

        </div>
      </div>
    </Section>
  );
};
