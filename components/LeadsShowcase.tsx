'use client';

import { useRef, useState } from 'react';
import { useScrollProgress } from '@/hooks/useParallaxScroll';
import { ChevronRight, Target, Clock, TrendingUp } from 'lucide-react';

interface LeadProfile {
  id: number;
  name: string;
  company: string;
  role: string;
  quality: number;
  potential: number;
  engagement: number;
  status: 'hot' | 'warm' | 'cold';
  tags: string[];
}

const sampleLeads: LeadProfile[] = [
  {
    id: 1,
    name: 'Jennifer Martinez',
    company: 'TechVision Corp',
    role: 'VP of Sales',
    quality: 95,
    potential: 92,
    engagement: 88,
    status: 'hot',
    tags: ['Enterprise', 'SaaS'],
  },
  {
    id: 2,
    name: 'David Chen',
    company: 'Future Innovations',
    role: 'CTO',
    quality: 87,
    potential: 91,
    engagement: 79,
    status: 'warm',
    tags: ['Tech', 'Growth'],
  },
  {
    id: 3,
    name: 'Sarah Williams',
    company: 'Digital Solutions Inc',
    role: 'Marketing Director',
    quality: 82,
    potential: 85,
    engagement: 72,
    status: 'warm',
    tags: ['Marketing', 'B2B'],
  },
];

function StatusBadge({ status }: { status: 'hot' | 'warm' | 'cold' }) {
  const colors = {
    hot: 'bg-red-500/20 text-red-400 border-red-500/30',
    warm: 'bg-yellow-500/20 text-yellow-400 border-yellow-500/30',
    cold: 'bg-blue-500/20 text-blue-400 border-blue-500/30',
  };
  return (
    <span className={`text-xs font-semibold px-3 py-1 rounded-full border ${colors[status]}`}>
      {status.toUpperCase()}
    </span>
  );
}

function LeadCard({ lead }: { lead: LeadProfile }) {
  const [isHovered, setIsHovered] = useState(false);

  return (
    <div
      className="group glass rounded-lg border border-primary/20 p-6 hover:border-primary/60 transition-all duration-300 transform hover:-translate-y-2 cursor-pointer relative overflow-hidden"
      onMouseEnter={() => setIsHovered(true)}
      onMouseLeave={() => setIsHovered(false)}
    >
      {/* Gradient overlay on hover */}
      {isHovered && (
        <div className="absolute inset-0 bg-gradient-to-br from-primary/10 to-secondary/10 pointer-events-none" />
      )}

      <div className="relative z-10">
        {/* Header with status */}
        <div className="flex items-start justify-between mb-4">
          <div>
            <h3 className="text-lg font-bold text-foreground">{lead.name}</h3>
            <p className="text-sm text-foreground/60">{lead.role}</p>
          </div>
          <StatusBadge status={lead.status} />
        </div>

        <p className="text-sm text-primary font-semibold mb-4">{lead.company}</p>

        {/* Metrics */}
        <div className="space-y-3 mb-4">
          {[
            { label: 'Quality', value: lead.quality, color: 'bg-primary' },
            { label: 'Potential', value: lead.potential, color: 'bg-secondary' },
            { label: 'Engagement', value: lead.engagement, color: 'bg-primary/70' },
          ].map((metric) => (
            <div key={metric.label}>
              <div className="flex justify-between items-center mb-1">
                <span className="text-xs text-foreground/60">{metric.label}</span>
                <span className="text-xs font-semibold text-foreground">{metric.value}%</span>
              </div>
              <div className="w-full h-2 bg-background/50 rounded-full overflow-hidden border border-primary/10">
                <div
                  className={`h-full ${metric.color} transition-all duration-300 rounded-full shadow-lg`}
                  style={{ width: `${metric.value}%` }}
                />
              </div>
            </div>
          ))}
        </div>

        {/* Tags */}
        <div className="flex flex-wrap gap-2 mb-4">
          {lead.tags.map((tag) => (
            <span key={tag} className="text-xs px-2 py-1 rounded bg-primary/10 text-primary/80 border border-primary/20">
              {tag}
            </span>
          ))}
        </div>

        {/* Action button */}
        <button className="w-full py-2 mt-4 rounded-lg border border-primary/30 text-sm font-medium text-primary hover:bg-primary/10 hover:border-primary/60 transition-all duration-200 flex items-center justify-center gap-2 group">
          View Details
          <ChevronRight size={16} className="group-hover:translate-x-1 transition-transform" />
        </button>
      </div>
    </div>
  );
}

export function LeadsShowcase() {
  const { elementRef } = useScrollProgress();

  return (
    <section ref={elementRef} className="relative w-full py-20 md:py-32 px-4 sm:px-6 lg:px-8 overflow-hidden" id="leads">
      {/* Background elements */}
      <div className="absolute inset-0 pointer-events-none">
        <div className="absolute top-1/2 -left-48 w-96 h-96 bg-secondary/5 rounded-full blur-3xl" />
        <div className="absolute bottom-0 -right-48 w-96 h-96 bg-primary/5 rounded-full blur-3xl" />
      </div>

      <div className="relative z-10 max-w-7xl mx-auto">
        {/* Section header */}
        <div className="text-center mb-16 md:mb-20">
          <div className="inline-block mb-4">
            <div className="glass rounded-full px-4 py-2 border border-primary/40">
              <span className="text-xs font-medium text-primary">LEAD INTELLIGENCE</span>
            </div>
          </div>
          <h2 className="text-4xl md:text-5xl font-bold text-foreground mb-4">
            See Your Leads in Action
          </h2>
          <p className="text-lg text-foreground/60 max-w-2xl mx-auto">
            Our AI qualifies and scores every lead with precision. Identify high-potential opportunities instantly.
          </p>
        </div>

        {/* Leads grid */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6 md:gap-8 mb-12">
          {sampleLeads.map((lead) => (
            <LeadCard key={lead.id} lead={lead} />
          ))}
        </div>

        {/* Stats row */}
        <div className="grid grid-cols-1 sm:grid-cols-3 gap-6 mb-12">
          {[
            { icon: Target, label: 'Leads Processed', value: '2.4M+', trend: '+45% this month' },
            { icon: TrendingUp, label: 'Conversion Rate', value: '34.2%', trend: '+12% improvement' },
            { icon: Clock, label: 'Avg Lead Score Time', value: '8ms', trend: 'Industry leading' },
          ].map((stat, i) => {
            const Icon = stat.icon;
            return (
              <div key={i} className="glass rounded-lg border border-primary/20 p-6 text-center">
                <Icon className="w-6 h-6 text-primary mx-auto mb-3" />
                <p className="text-sm text-foreground/60 mb-2">{stat.label}</p>
                <p className="text-2xl font-bold text-foreground mb-2">{stat.value}</p>
                <p className="text-xs text-primary/70">{stat.trend}</p>
              </div>
            );
          })}
        </div>

        {/* Call to action */}
        <div className="text-center">
          <p className="text-foreground/60 mb-6">Ready to see how NeuroLead transforms your sales pipeline?</p>
          <button className="px-8 py-3 bg-primary text-background font-semibold rounded-lg hover:shadow-lg hover:shadow-primary/50 transition-all duration-200 transform hover:scale-105">
            Get Your Lead Audit
          </button>
        </div>
      </div>
    </section>
  );
}
