
import React from 'react';
import { 
  Zap, 
  BarChart, 
  Users, 
  Shield 
} from 'lucide-react';

const advantages = [
  {
    icon: <Zap className="h-12 w-12 text-brand-green" />,
    title: "End-to-End Solution",
    description: "Unlike point solutions that force you to cobble together a complex tech stack, we provide AI + DaaS + Media + Automation under one roof."
  },
  {
    icon: <BarChart className="h-12 w-12 text-brand-green" />,
    title: "Data-Driven Approach",
    description: "Our intent-based targeting identifies and engages prospects who are actively researching solutions like yours, not just demographic matches."
  },
  {
    icon: <Users className="h-12 w-12 text-brand-green" />,
    title: "AI-Enhanced Human Expertise",
    description: "We combine the efficiency of AI with the strategic thinking of seasoned marketers to deliver campaigns that are both innovative and effective."
  },
  {
    icon: <Shield className="h-12 w-12 text-brand-green" />,
    title: "Proven Results",
    description: "Our approach has been refined through hundreds of campaigns across industries, consistently delivering measurable ROI and business impact."
  }
];

const WhyUsSection = () => {
  return (
    <section id="why-us" className="section-padding bg-background">
      <div className="container mx-auto">
        <div className="text-center mb-16">
          <h2 className="text-3xl md:text-5xl font-bold mb-4">Why Us</h2>
          <div className="h-1 w-24 bg-brand-green mx-auto mb-8"></div>
          <p className="text-xl max-w-3xl mx-auto">
            Our competitive advantage comes from a unique combination of technology, data, and expertise that delivers superior results.
          </p>
        </div>
        
        <div className="grid grid-cols-1 md:grid-cols-2 gap-8 max-w-5xl mx-auto">
          {advantages.map((advantage, index) => (
            <div 
              key={index} 
              className="p-6 border border-border rounded-lg flex flex-col items-center text-center md:items-start md:text-left hover:border-brand-green/50 transition-colors"
            >
              <div className="mb-4">{advantage.icon}</div>
              <h3 className="text-xl font-bold mb-2">{advantage.title}</h3>
              <p>{advantage.description}</p>
            </div>
          ))}
        </div>
        
        <div className="mt-16 p-8 bg-brand-navy text-white rounded-xl max-w-4xl mx-auto">
          <h3 className="text-2xl font-bold mb-4 text-center">What Sets Us Apart</h3>
          <p className="text-lg mb-6">
            While most marketing providers focus on either technology or services, we've built an integrated solution that gives you the best of both worlds:
          </p>
          <ul className="space-y-4">
            <li className="flex items-start">
              <span className="text-brand-green mr-2">•</span>
              <span>No need to hire multiple vendors or juggle different tools</span>
            </li>
            <li className="flex items-start">
              <span className="text-brand-green mr-2">•</span>
              <span>Consistent messaging and branding across all channels</span>
            </li>
            <li className="flex items-start">
              <span className="text-brand-green mr-2">•</span>
              <span>Comprehensive analytics that show the full customer journey</span>
            </li>
            <li className="flex items-start">
              <span className="text-brand-green mr-2">•</span>
              <span>Faster time-to-market with our proven frameworks</span>
            </li>
            <li className="flex items-start">
              <span className="text-brand-green mr-2">•</span>
              <span>Continuous optimization driven by AI and human expertise</span>
            </li>
          </ul>
        </div>
      </div>
    </section>
  );
};

export default WhyUsSection;
