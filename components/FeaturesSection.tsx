'use client';

import { useRef, useState } from 'react';
import { useScrollProgress } from '@/hooks/useParallaxScroll';
import { Brain, Zap, Shield, TrendingUp, BarChart3, Cpu } from 'lucide-react';

interface Feature {
  icon: React.ReactNode;
  title: string;
  description: string;
  stats: string;
}

const features: Feature[] = [
  {
    icon: <Brain className="w-6 h-6" />,
    title: 'Neural Intelligence',
    description: 'Advanced AI algorithms that learn and adapt to your lead patterns in real-time.',
    stats: '94% Accuracy',
  },
  {
    icon: <Zap className="w-6 h-6" />,
    title: 'Lightning Fast',
    description: 'Process millions of leads instantly with our distributed neural network.',
    stats: '<10ms Latency',
  },
  {
    icon: <Shield className="w-6 h-6" />,
    title: 'Enterprise Security',
    description: 'Bank-grade encryption and compliance with GDPR, SOC 2, and ISO standards.',
    stats: '99.99% Uptime',
  },
  {
    icon: <TrendingUp className="w-6 h-6" />,
    title: 'Growth Analytics',
    description: 'Real-time dashboards showing lead quality, conversion rates, and ROI metrics.',
    stats: 'Real-time',
  },
  {
    icon: <BarChart3 className="w-6 h-6" />,
    title: 'Smart Scoring',
    description: 'Proprietary algorithms score leads based on hundreds of behavioral signals.',
    stats: '200+ Signals',
  },
  {
    icon: <Cpu className="w-6 h-6" />,
    title: 'API Integration',
    description: 'Seamless integration with your existing CRM and marketing automation tools.',
    stats: 'REST & GraphQL',
  },
];

function FeatureCard({ feature, index }: { feature: Feature; index: number }) {
  const [isHovered, setIsHovered] = useState(false);

  return (
    <div
      className="group relative glass rounded-xl border border-primary/20 p-6 hover:border-primary/60 transition-all duration-300 transform hover:scale-105 cursor-pointer overflow-hidden"
      onMouseEnter={() => setIsHovered(true)}
      onMouseLeave={() => setIsHovered(false)}
    >
      {/* Animated background gradient on hover */}
      {isHovered && (
        <div className="absolute inset-0 bg-gradient-to-br from-primary/10 via-transparent to-secondary/10 pointer-events-none" />
      )}

      <div className="relative z-10">
        {/* Icon with glow */}
        <div className={`mb-4 inline-block p-3 rounded-lg ${isHovered ? 'bg-primary/20 shadow-lg shadow-primary/40' : 'bg-primary/10'} transition-all duration-300`}>
          <div className={`text-primary ${isHovered ? 'drop-shadow-lg' : ''}`}>
            {feature.icon}
          </div>
        </div>

        {/* Content */}
        <h3 className="text-lg font-bold text-foreground mb-2">{feature.title}</h3>
        <p className="text-sm text-foreground/60 mb-4">{feature.description}</p>

        {/* Stats badge */}
        <div className="flex items-center justify-between pt-4 border-t border-primary/20">
          <span className="text-xs font-semibold text-primary">{feature.stats}</span>
          <div className="w-8 h-8 rounded-full bg-primary/10 flex items-center justify-center group-hover:bg-primary/20 transition-colors">
            <span className="text-primary text-sm">→</span>
          </div>
        </div>
      </div>

      {/* Border glow animation on hover */}
      {isHovered && (
        <div className="absolute inset-0 rounded-xl pointer-events-none">
          <div className="absolute inset-0 rounded-xl bg-gradient-to-r from-primary/0 via-primary/20 to-secondary/0 animate-pulse" />
        </div>
      )}
    </div>
  );
}

export function FeaturesSection() {
  const { elementRef, progress } = useScrollProgress();

  return (
    <section ref={elementRef} className="relative w-full py-20 md:py-32 px-4 sm:px-6 lg:px-8 overflow-hidden" id="features">
      {/* Background elements */}
      <div className="absolute inset-0 pointer-events-none">
        <div className="absolute top-0 left-1/4 w-96 h-96 bg-primary/5 rounded-full blur-3xl" />
        <div className="absolute bottom-0 right-1/4 w-96 h-96 bg-secondary/5 rounded-full blur-3xl" />
      </div>

      <div className="relative z-10 max-w-7xl mx-auto">
        {/* Section header */}
        <div className="text-center mb-16 md:mb-20">
          <div className="inline-block mb-4">
            <div className="glass rounded-full px-4 py-2 border border-primary/40">
              <span className="text-xs font-medium text-primary">FEATURES</span>
            </div>
          </div>
          <h2 className="text-4xl md:text-5xl font-bold text-foreground mb-4">
            Powered by Next-Gen AI
          </h2>
          <p className="text-lg text-foreground/60 max-w-2xl mx-auto">
            Every feature is engineered to maximize your lead generation efficiency and conversion rates.
          </p>
        </div>

        {/* Features grid */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6 md:gap-8">
          {features.map((feature, index) => (
            <FeatureCard key={index} feature={feature} index={index} />
          ))}
        </div>

        {/* Bottom CTA */}
        <div className="mt-16 text-center">
          <p className="text-foreground/60 mb-6">
            Explore all features and integrations in our comprehensive documentation
          </p>
          <button className="px-6 py-3 glass border border-primary/40 text-foreground font-semibold rounded-lg hover:border-primary/80 hover:bg-primary/5 transition-all duration-200 inline-block">
            Browse Full Feature Set →
          </button>
        </div>
      </div>
    </section>
  );
}
