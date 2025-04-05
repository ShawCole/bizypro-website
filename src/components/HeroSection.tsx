
import React from 'react';
import { ArrowRight } from 'lucide-react';
import { Button } from "@/components/ui/button";

const HeroSection = () => {
  return (
    <section className="hero-gradient min-h-screen flex items-center text-white section-padding">
      <div className="container mx-auto">
        <div className="max-w-5xl mx-auto">
          <div className="animate-fade-in opacity-0" style={{ animationDelay: '0.2s', animationFillMode: 'forwards' }}>
            <h1 className="text-4xl md:text-6xl lg:text-7xl font-bold mb-6 leading-tight">
              Multi-Channel. Multi-Touch. <span className="gradient-text">Done for You.</span> Done for You.
            </h1>
            <div className="h-1 w-24 bg-brand-green mb-10"></div>
          </div>
          
          <div className="animate-fade-in opacity-0" style={{ animationDelay: '0.4s', animationFillMode: 'forwards' }}>
            <p className="text-xl md:text-2xl mb-10 text-gray-200 max-w-3xl">
              We combine AI, intent data, and holistic media buying to launch precision-targeted GTM campaigns—complete with done-for-you digital assets and AI-powered voice follow-up. From lead lists to closed deals, we handle every touchpoint.
            </p>
          </div>
          
          <div className="flex flex-col sm:flex-row gap-4 animate-fade-in opacity-0" style={{ animationDelay: '0.6s', animationFillMode: 'forwards' }}>
            <Button className="btn-primary flex items-center group">
              Book a Strategy Call 
              <ArrowRight className="ml-2 group-hover:translate-x-1 transition-transform" size={18} />
            </Button>
            <Button className="btn-secondary">
              See Our Results
            </Button>
          </div>
        </div>
      </div>
      <div className="absolute bottom-8 left-0 right-0 flex justify-center animate-pulse-slow">
        <a href="#what-we-do" className="text-white">
          <svg width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
            <line x1="12" y1="5" x2="12" y2="19"></line>
            <polyline points="19 12 12 19 5 12"></polyline>
          </svg>
        </a>
      </div>
    </section>
  );
};

export default HeroSection;
