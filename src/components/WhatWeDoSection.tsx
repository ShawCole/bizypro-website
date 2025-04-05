
import React from 'react';
import { Database, Paintbrush, Rocket, Phone, BarChart3 } from 'lucide-react';
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";

const steps = [
  {
    icon: <Database className="h-12 w-12 text-brand-green" />,
    title: "Data",
    description: "Our intent-based lead lists are sourced via Data-as-a-Service, identifying prospects actively searching for solutions like yours."
  },
  {
    icon: <Paintbrush className="h-12 w-12 text-brand-green" />,
    title: "Creative",
    description: "AI-powered ad creative and digital asset generation tailored to your brand and optimized for each channel."
  },
  {
    icon: <Rocket className="h-12 w-12 text-brand-green" />,
    title: "Deployment",
    description: "Omnichannel media buying strategies across Meta, Google, LinkedIn, YouTube, and more to maximize reach and conversions."
  },
  {
    icon: <Phone className="h-12 w-12 text-brand-green" />,
    title: "AI Follow-Up",
    description: "Voice AI follow-up for lead nurturing and qualification, ensuring no opportunity slips through the cracks."
  },
  {
    icon: <BarChart3 className="h-12 w-12 text-brand-green" />,
    title: "Optimization",
    description: "Continuous analysis and optimization of campaign performance to ensure maximum ROI and conversion rates."
  }
];

const WhatWeDoSection = () => {
  return (
    <section id="what-we-do" className="section-padding bg-background">
      <div className="container mx-auto">
        <div className="text-center mb-16">
          <h2 className="text-3xl md:text-5xl font-bold mb-4">What We Do</h2>
          <div className="h-1 w-24 bg-brand-green mx-auto mb-8"></div>
          <p className="text-xl max-w-3xl mx-auto">
            Our comprehensive 5-step approach combines data, AI, and human expertise 
            to deliver end-to-end marketing campaigns that drive real business results.
          </p>
        </div>
        
        <div className="grid grid-cols-1 md:grid-cols-3 lg:grid-cols-5 gap-8">
          {steps.map((step, index) => (
            <Card key={index} className="card-hover">
              <CardHeader className="pb-2">
                <div className="mb-4">{step.icon}</div>
                <CardTitle>{step.title}</CardTitle>
              </CardHeader>
              <CardContent>
                <p>{step.description}</p>
              </CardContent>
            </Card>
          ))}
        </div>
        
        <div className="mt-16 text-center">
          <h3 className="text-2xl font-bold mb-6">Multi-channel, multi-touch campaign automation built to drive conversions</h3>
          <p className="text-lg mb-8 max-w-3xl mx-auto">
            Our AI-driven platform orchestrates your entire campaign across all channels, 
            ensuring consistent messaging and optimal timing for each touchpoint.
          </p>
        </div>
      </div>
    </section>
  );
};

export default WhatWeDoSection;
