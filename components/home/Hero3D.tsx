"use client";

import { useRef, useEffect } from "react";
import Image from "next/image";
import gsap from "gsap";
import Link from "next/link";
import { ArrowRight } from "lucide-react";

export function Hero3D() {
  const containerRef = useRef<HTMLDivElement>(null);
  const headingRef = useRef<HTMLHeadingElement>(null);
  const subtitleRef = useRef<HTMLParagraphElement>(null);
  const imageRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const ctx = gsap.context(() => {
      gsap.from(".hero-text-line", {
        y: 80,
        opacity: 0,
        duration: 1.2,
        stagger: 0.15,
        ease: "power4.out",
        delay: 0.1
      });
      
      gsap.from(subtitleRef.current, {
        opacity: 0,
        y: 30,
        duration: 1,
        ease: "power3.out",
        delay: 0.6
      });
      
      if (imageRef.current) {
        gsap.from(imageRef.current, {
          x: 100,
          opacity: 0,
          duration: 1.5,
          ease: "power4.out",
          delay: 0.4
        });
        
        gsap.to(imageRef.current, {
          y: -15,
          duration: 2.5,
          repeat: -1,
          yoyo: true,
          ease: "sine.inOut",
          delay: 2
        });
      }
    }, containerRef);

    return () => ctx.revert();
  }, []);

  return (
    <div ref={containerRef} className="relative w-full min-h-[90vh] md:h-screen flex items-center bg-background overflow-hidden pt-24 md:pt-16">
      <div className="container relative z-10 mx-auto px-4 md:px-8">
        
        <div className="flex flex-col md:flex-row items-center justify-between h-full pt-10 md:pt-0">
          
          {/* Hero Typography - Nike Aesthetic */}
          <div className="flex flex-col items-start justify-center text-left order-1 md:w-full lg:w-3/5 z-20 w-full px-4 md:px-0">
            <h1 className="flex flex-col text-[3.5rem] min-[400px]:text-[4.5rem] sm:text-7xl md:text-8xl lg:text-[9rem] xl:text-[11rem] tracking-tighter font-black uppercase text-foreground leading-[0.85] italic overflow-hidden w-full text-left">
              <span className="hero-text-line block">DEFINE</span>
              <span className="hero-text-line block">YOUR</span>
              <span className="hero-text-line block text-orange-600 drop-shadow-lg">LEGACY.</span>
            </h1>
            <p 
              ref={subtitleRef}
              className="mt-6 md:mt-8 text-base sm:text-lg text-foreground/80 max-w-sm md:max-w-lg font-bold uppercase tracking-widest leading-relaxed border-l-4 border-orange-600 pl-4 text-left"
            >
              Engineered for the absolute best. Premium campus gear built for maximum impact. Never settle for the ordinary.
            </p>
            <div className="mt-8 md:mt-12 flex flex-col sm:flex-row align-start justify-start gap-4 w-full sm:w-auto">
              <Link href="/category/all" className="group flex items-center justify-center gap-3 bg-foreground text-background px-8 md:px-10 py-4 md:py-5 rounded-full font-black uppercase tracking-widest hover:bg-orange-600 hover:text-white transition-all duration-300 shadow-2xl hover:-translate-y-1 w-full sm:w-max">
                Shop Collection <ArrowRight className="w-5 h-5 md:w-6 md:h-6 group-hover:translate-x-2 transition-transform" />
              </Link>
            </div>
          </div>

          {/* Hero Image - Right Side Desktop, Hidden on Mobile */}
          <div 
            ref={imageRef} 
            className="hidden md:flex order-2 relative w-full lg:w-2/5 max-w-2xl h-[60vh] lg:h-[75vh] shrink-0 drop-shadow-2xl items-center justify-end z-10 md:scale-110 lg:scale-125 lg:translate-x-8"
          >
             <Image 
               src="/images/FB Post 2.png" 
               alt="Moons Campus Tshirt" 
               fill 
               className="object-contain"
               priority
             />
          </div>

        </div>
      </div>
      
      {/* Background Decorative Element */}
      <div className="absolute top-1/2 right-0 -translate-y-1/2 translate-x-1/4 w-96 h-96 bg-orange-600/10 blur-[100px] rounded-full z-0 hidden md:block"></div>
      <div className="absolute bottom-0 left-0 w-full h-1/3 bg-gradient-to-t from-background to-transparent z-10 pointer-events-none"></div>
    </div>
  );
}
