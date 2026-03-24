'use client';

import { Check } from 'lucide-react';
import { useState } from 'react';

interface PricingTier {
  name: string;
  price: string;
  period: string;
  description: string;
  features: string[];
  cta: string;
  highlighted?: boolean;
}

const pricingTiers: PricingTier[] = [
  {
    name: 'Starter',
    price: '99',
    period: '/month',
    description: 'Perfect for small teams and early-stage companies',
    features: [
      '10,000 leads/month',
      'Basic AI scoring',
      '5 team members',
      'Email integration',
      'Standard support',
    ],
    cta: 'Get Started',
  },
  {
    name: 'Professional',
    price: '499',
    period: '/month',
    description: 'For growing businesses with advanced needs',
    features: [
      '100,000 leads/month',
      'Advanced neural scoring',
      '25 team members',
      'CRM integrations',
      'API access',
      'Priority support',
      'Custom workflows',
    ],
    cta: 'Start Trial',
    highlighted: true,
  },
  {
    name: 'Enterprise',
    price: 'Custom',
    period: 'custom pricing',
    description: 'For large enterprises with complex requirements',
    features: [
      'Unlimited leads',
      'Custom AI models',
      'Unlimited team members',
      'White-label option',
      'Dedicated account manager',
      '24/7 phone support',
      'SLA guarantee',
      'Custom integrations',
    ],
    cta: 'Contact Sales',
  },
];

function PricingCard({ tier }: { tier: PricingTier }) {
  return (
    <div
      className={`relative rounded-xl border transition-all duration-300 ${
        tier.highlighted
          ? 'glass border-primary/60 bg-primary/5 scale-105 shadow-2xl shadow-primary/20'
          : 'glass border-primary/20 hover:border-primary/40 hover:scale-105'
      }`}
    >
      {/* Popular badge */}
      {tier.highlighted && (
        <div className="absolute -top-4 left-1/2 transform -translate-x-1/2">
          <div className="glass border border-primary/40 rounded-full px-4 py-1">
            <span className="text-xs font-bold text-primary">MOST POPULAR</span>
          </div>
        </div>
      )}

      <div className="p-8">
        {/* Tier name and description */}
        <h3 className="text-2xl font-bold text-foreground mb-2">{tier.name}</h3>
        <p className="text-sm text-foreground/60 mb-6">{tier.description}</p>

        {/* Pricing */}
        <div className="mb-6">
          <div className="flex items-baseline gap-1">
            <span className="text-5xl font-bold text-primary">{tier.price}</span>
            <span className="text-foreground/60">{tier.period}</span>
          </div>
        </div>

        {/* CTA Button */}
        <button
          className={`w-full py-3 rounded-lg font-semibold transition-all duration-200 mb-8 ${
            tier.highlighted
              ? 'bg-primary text-background hover:shadow-lg hover:shadow-primary/50 transform hover:scale-105'
              : 'glass border border-primary/40 text-primary hover:border-primary/80 hover:bg-primary/5'
          }`}
        >
          {tier.cta}
        </button>

        {/* Features list */}
        <div className="space-y-4">
          {tier.features.map((feature, index) => (
            <div key={index} className="flex items-start gap-3">
              <Check className="w-5 h-5 text-primary flex-shrink-0 mt-0.5" />
              <span className="text-sm text-foreground/80">{feature}</span>
            </div>
          ))}
        </div>
      </div>
    </div>
  );
}

export function PricingSection() {
  const [isAnnual, setIsAnnual] = useState(false);

  return (
    <section className="relative w-full py-20 md:py-32 px-4 sm:px-6 lg:px-8 overflow-hidden" id="pricing">
      {/* Background elements */}
      <div className="absolute inset-0 pointer-events-none">
        <div className="absolute top-1/3 right-0 w-96 h-96 bg-primary/5 rounded-full blur-3xl" />
        <div className="absolute bottom-0 left-1/3 w-96 h-96 bg-secondary/5 rounded-full blur-3xl" />
      </div>

      <div className="relative z-10 max-w-7xl mx-auto">
        {/* Section header */}
        <div className="text-center mb-16 md:mb-20">
          <div className="inline-block mb-4">
            <div className="glass rounded-full px-4 py-2 border border-primary/40">
              <span className="text-xs font-medium text-primary">PRICING</span>
            </div>
          </div>
          <h2 className="text-4xl md:text-5xl font-bold text-foreground mb-4">
            Simple, Transparent Pricing
          </h2>
          <p className="text-lg text-foreground/60 max-w-2xl mx-auto mb-8">
            Choose the perfect plan for your business. Always flexible to scale.
          </p>

          {/* Billing toggle */}
          <div className="flex items-center justify-center gap-4">
            <span className={`text-sm ${!isAnnual ? 'text-foreground' : 'text-foreground/60'}`}>
              Monthly
            </span>
            <button
              onClick={() => setIsAnnual(!isAnnual)}
              className="glass border border-primary/40 rounded-full p-1 w-16 h-8 flex items-center transition-all duration-300"
            >
              <div
                className={`w-7 h-7 rounded-full bg-primary transition-all duration-300 ${
                  isAnnual ? 'translate-x-8' : ''
                }`}
              />
            </button>
            <span className={`text-sm ${isAnnual ? 'text-foreground' : 'text-foreground/60'}`}>
              Annual
              {isAnnual && <span className="text-primary ml-2">Save 20%</span>}
            </span>
          </div>
        </div>

        {/* Pricing cards */}
        <div className="grid grid-cols-1 md:grid-cols-3 gap-8 mb-12">
          {pricingTiers.map((tier) => (
            <PricingCard key={tier.name} tier={tier} />
          ))}
        </div>

        {/* FAQ section */}
        <div className="mt-20 text-center">
          <h3 className="text-2xl font-bold text-foreground mb-8">Common Questions</h3>
          <div className="grid grid-cols-1 md:grid-cols-2 gap-6 max-w-3xl mx-auto">
            {[
              {
                q: 'Can I change plans anytime?',
                a: 'Yes, upgrade or downgrade your plan at any time with no penalties.',
              },
              {
                q: 'Is there a free trial?',
                a: 'All plans include a 14-day free trial with full feature access.',
              },
              {
                q: 'What payment methods do you accept?',
                a: 'We accept all major credit cards, ACH transfers, and wire payments.',
              },
              {
                q: 'Do you offer discounts for annual plans?',
                a: 'Yes, annual plans include a 20% discount compared to monthly billing.',
              },
            ].map((item, index) => (
              <div key={index} className="glass rounded-lg border border-primary/20 p-6 text-left">
                <h4 className="font-semibold text-foreground mb-2">{item.q}</h4>
                <p className="text-sm text-foreground/60">{item.a}</p>
              </div>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}
