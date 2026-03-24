'use client';

import { useRef, useEffect, useState } from 'react';
import { useParallaxScroll } from '@/hooks/useParallaxScroll';
import { CrystalCore } from './3d/CrystalCore';
import { ArrowDown } from 'lucide-react';

export function HeroSection() {
  const { elementRef } = useParallaxScroll({ speed: 0.5 });
  const [mousePos, setMousePos] = useState({ x: 0, y: 0 });

  useEffect(() => {
    const handleMouseMove = (e: MouseEvent) => {
      setMousePos({
        x: (e.clientX / window.innerWidth) * 20 - 10,
        y: (e.clientY / window.innerHeight) * 20 - 10,
      });
    };

    window.addEventListener('mousemove', handleMouseMove);
    return () => window.removeEventListener('mousemove', handleMouseMove);
  }, []);

  return (
    <section
      ref={elementRef}
      className="relative w-full h-screen overflow-hidden flex flex-col items-center justify-center scene-container"
    >
      {/* Animated background gradient */}
      <div className="absolute inset-0 bg-gradient-to-b from-background via-background to-secondary/5 opacity-50" />

      {/* Floating particles background */}
      <div className="absolute inset-0 overflow-hidden">
        {[...Array(20)].map((_, i) => (
          <div
            key={i}
            className="absolute w-1 h-1 bg-primary/30 rounded-full"
            style={{
              left: `${Math.random() * 100}%`,
              top: `${Math.random() * 100}%`,
              animation: `float ${5 + Math.random() * 10}s infinite ease-in-out`,
              animationDelay: `${Math.random() * 5}s`,
            }}
          />
        ))}
      </div>

      {/* Main 3D content */}
      <div className="absolute inset-0 flex items-center justify-center z-10">
        <div style={{ transform: `translate(${mousePos.x}px, ${mousePos.y}px)` }} className="w-full h-full max-w-2xl">
          <CrystalCore />
        </div>
      </div>

      {/* Content overlay */}
      <div className="relative z-20 text-center px-4 pointer-events-none">
        <div className="space-y-6 mb-12">
          <div className="inline-block">
            <div className="glass rounded-full px-4 py-2 mb-4 border border-primary/40">
              <span className="text-xs font-medium text-primary">Powered by Advanced AI</span>
            </div>
          </div>

          <h1 className="text-4xl md:text-6xl font-bold text-white tracking-tight">
            <span className="bg-gradient-to-r from-primary via-foreground to-secondary bg-clip-text text-transparent">
              AI-Powered Lead Generation
            </span>
            <br />
            <span className="text-2xl md:text-4xl text-foreground/80">
              Reimagined for Intelligence
            </span>
          </h1>

          <p className="text-lg text-foreground/60 max-w-2xl mx-auto">
            Harness neural intelligence to identify, qualify, and engage leads with unprecedented accuracy. Experience the future of sales intelligence.
          </p>
        </div>

        {/* CTA Buttons - made clickable */}
        <div className="flex flex-col sm:flex-row gap-4 justify-center items-center pointer-events-auto">
          <button className="px-8 py-3 bg-primary text-background font-semibold rounded-lg hover:shadow-lg hover:shadow-primary/50 transition-all duration-200 transform hover:scale-105">
            Start Free Trial
          </button>
          <button className="px-8 py-3 glass border border-primary/40 text-foreground font-semibold rounded-lg hover:border-primary/80 hover:bg-primary/5 transition-all duration-200">
            Watch Demo
          </button>
        </div>
      </div>

      {/* Scroll indicator */}
      <div className="absolute bottom-8 left-1/2 transform -translate-x-1/2 z-20 animate-bounce">
        <ArrowDown className="text-primary/50" size={24} />
      </div>

      <style>{`
        @keyframes float {
          0%, 100% {
            transform: translateY(0px) translateX(0px);
            opacity: 0;
          }
          50% {
            opacity: 0.5;
          }
          100% {
            transform: translateY(100vh) translateX(var(--tx, 0px));
            opacity: 0;
          }
        }
      `}</style>
    </section>
  );
}
