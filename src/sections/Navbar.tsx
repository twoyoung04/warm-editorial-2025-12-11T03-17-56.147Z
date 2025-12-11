import React, { useState, useEffect, useRef } from 'react';
import { Menu, X, Search } from 'lucide-react';
import { Button } from '../components/ui/Button';
import { personalData } from '../data/content';
import gsap from 'gsap';
import { useGSAP } from '@gsap/react';

export const Navbar = () => {
  const [isScrolled, setIsScrolled] = useState(false);
  const [isMobileMenuOpen, setIsMobileMenuOpen] = useState(false);
  const headerRef = useRef(null);

  useEffect(() => {
    const handleScroll = () => {
      setIsScrolled(window.scrollY > 50);
    };
    window.addEventListener('scroll', handleScroll);
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  // GSAP Animation removed to prevent visibility issues
  // useGSAP(() => {
  //   gsap.from(headerRef.current, {
  //     y: -100,
  //     opacity: 0,
  //     duration: 1,
  //     ease: 'power3.out',
  //     delay: 0.2
  //   });
  // }, { scope: headerRef });

  const navLinks = [
    { name: 'Feature', href: '#about' },
    { name: 'Gallery', href: '#feed' },
    { name: 'Goods', href: '#products' },
    { name: 'Contact', href: '#contact' },
  ];

  return (
    <header
      ref={headerRef}
      className={`fixed top-0 left-0 right-0 z-50 transition-all duration-500 ease-out ${
        isScrolled 
          ? 'bg-bg-primary/90 backdrop-blur-md py-4 border-b border-divider' 
          : 'bg-transparent py-8'
      }`}
    >
      <div className="container-editorial">
        <div className="flex justify-between items-center">
          
          {/* Brand Logo */}
          <a href="#" className="group relative z-50">
            <h1 className="font-display text-3xl text-text-primary tracking-tight group-hover:opacity-70 transition-opacity">
              {personalData.name.split(' ')[0]}
              <span className="text-accent-primary font-serif italic ml-1">.</span>
            </h1>
          </a>

          {/* Desktop Nav */}
          <nav className="hidden md:flex items-center gap-12">
            {navLinks.map((link) => (
              <a
                key={link.name}
                href={link.href}
                className="label-text text-text-secondary hover:text-accent-primary relative after:content-[''] after:absolute after:-bottom-1 after:left-0 after:w-0 after:h-[1px] after:bg-accent-primary after:transition-all after:duration-300 hover:after:w-full"
              >
                {link.name}
              </a>
            ))}
          </nav>

          {/* Actions */}
          <div className="flex items-center gap-6">
             <button className="hidden md:flex text-text-secondary hover:text-accent-primary transition-colors">
                <Search className="w-5 h-5" />
             </button>
             <div className="hidden md:block w-[1px] h-6 bg-divider"></div>
             <Button 
                size="sm" 
                className="hidden md:flex" 
                onClick={() => document.getElementById('contact')?.scrollIntoView()}
                variant="outline"
             >
                Subscribe
             </Button>
             
             {/* Mobile Toggle */}
             <button
               className="md:hidden p-2 text-text-primary relative z-50"
               onClick={() => setIsMobileMenuOpen(!isMobileMenuOpen)}
             >
               {isMobileMenuOpen ? <X /> : <Menu />}
             </button>
          </div>

        </div>
      </div>

      {/* Mobile Menu - Full Screen Overlay Style */}
      <div className={`fixed inset-0 bg-bg-primary z-40 flex flex-col justify-center items-center transition-all duration-500 ease-[cubic-bezier(0.76,0,0.24,1)] ${
        isMobileMenuOpen ? 'opacity-100 visible' : 'opacity-0 invisible pointer-events-none'
      }`}>
         <nav className="flex flex-col gap-8 text-center">
           {navLinks.map((link, idx) => (
              <a
                key={link.name}
                href={link.href}
                className={`font-display text-4xl text-text-primary hover:text-accent-primary transition-colors transform ${isMobileMenuOpen ? 'translate-y-0 opacity-100' : 'translate-y-8 opacity-0'}`}
                style={{ transitionDelay: `${idx * 100}ms` }}
                onClick={() => setIsMobileMenuOpen(false)}
              >
                 {link.name}
              </a>
           ))}
           <Button className="mt-8" onClick={() => {
               setIsMobileMenuOpen(false);
               document.getElementById('contact')?.scrollIntoView();
           }}>
              Subscribe Now
           </Button>
         </nav>
      </div>
    </header>
  );
};
