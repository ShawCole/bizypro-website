
import React, { useState } from 'react';
import { Database, PenLine, Bot, GraphLineUp, Users, ArrowRightLeft, Mic, VolumeX } from 'lucide-react';
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { Tabs, TabsContent, TabsLink, TabsList, TabsTrigger } from "@/components/ui/tabs";

const steps = [
  {
    icon: <Database className="h-12 w-12 text-brand-green" />,
    title: "Data",
    description: "Our intent-based lead lists are sourced via Data-as-a-Service, identifying prospects actively searching for solutions like yours."
  },
  {
    icon: <PenLine className="h-12 w-12 text-brand-green" />,
    title: "Ads",
    description: "Omnichannel media buying strategies across Meta, Google, LinkedIn, YouTube, and more with AI-powered ad creative and digital asset generation tailored to your brand."
  },
  {
    icon: <Bot className="h-12 w-12 text-brand-green" />,
    title: "AI",
    description: "Voice AI follow-up for lead nurturing and qualification, ensuring no opportunity slips through the cracks, with continuous analysis and optimization of campaign performance."
  }
];

const WhatWeDoSection = () => {
  const [activeCategory, setActiveCategory] = useState('data');

  return (
    <section id="what-we-do" className="section-padding bg-background">
      <div className="container mx-auto">
        <div className="text-center mb-16">
          <h2 className="text-3xl md:text-5xl font-bold mb-4">What We Do</h2>
          <div className="h-1 w-24 bg-brand-green mx-auto mb-8"></div>
          <p className="text-xl max-w-3xl mx-auto">
            Our comprehensive 3-step approach combines data, AI, and human expertise 
            to deliver end-to-end marketing campaigns that drive real business results.
          </p>
        </div>
        
        <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
          {steps.map((step, index) => (
            <Card 
              key={index} 
              className={`card-hover cursor-pointer transition-all duration-300 ${activeCategory === step.title.toLowerCase() ? 'ring-2 ring-brand-green ring-opacity-70' : ''}`}
              onClick={() => setActiveCategory(step.title.toLowerCase())}
              onMouseEnter={() => setActiveCategory(step.title.toLowerCase())}
            >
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
        
        {/* Dynamic content section */}
        <div id={`what-we-do-${activeCategory}`} className="mt-16 py-8 bg-muted/30 rounded-lg border border-border/50 animate-fadeIn">
          {activeCategory === 'data' && <DataSection />}
          {activeCategory === 'ads' && <AdsSection />}
          {activeCategory === 'ai' && <AISection />}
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

const DataSection = () => {
  const [selectedAudience, setSelectedAudience] = useState('tech');
  
  const audiences = [
    { id: 'tech', name: 'Tech Startups' },
    { id: 'finance', name: 'Financial Services' },
    { id: 'healthcare', name: 'Healthcare' },
    { id: 'ecommerce', name: 'E-Commerce' }
  ];
  
  return (
    <div className="container mx-auto px-4">
      <h3 className="text-2xl font-bold mb-6 text-center">Data-Driven Audience Insights</h3>
      
      <div className="mb-8">
        <label className="block text-sm font-medium mb-2">Select Target Audience:</label>
        <div className="flex flex-wrap gap-2">
          {audiences.map((audience) => (
            <Button
              key={audience.id}
              variant={selectedAudience === audience.id ? "default" : "outline"}
              onClick={() => setSelectedAudience(audience.id)}
              className="mb-2"
            >
              {audience.name}
            </Button>
          ))}
        </div>
      </div>
      
      <div className="grid grid-cols-1 md:grid-cols-2 gap-6 mb-8">
        <div className="bg-background p-6 rounded-lg shadow-sm border border-border/50">
          <h4 className="text-lg font-medium mb-4 flex items-center">
            <Users className="mr-2 h-5 w-5 text-brand-green" />
            Audience Demographics
          </h4>
          <div className="h-64 flex items-center justify-center bg-muted/50 rounded">
            <GraphLineUp className="h-16 w-16 text-muted-foreground" />
            <span className="ml-2 text-muted-foreground">Demographics chart for {audiences.find(a => a.id === selectedAudience)?.name}</span>
          </div>
        </div>
        
        <div className="bg-background p-6 rounded-lg shadow-sm border border-border/50">
          <h4 className="text-lg font-medium mb-4 flex items-center">
            <ArrowRightLeft className="mr-2 h-5 w-5 text-brand-green" />
            Conversion Metrics
          </h4>
          <div className="h-64 flex items-center justify-center bg-muted/50 rounded">
            <GraphLineUp className="h-16 w-16 text-muted-foreground" />
            <span className="ml-2 text-muted-foreground">Conversion metrics for {audiences.find(a => a.id === selectedAudience)?.name}</span>
          </div>
        </div>
      </div>
      
      <div className="text-center">
        <Button size="lg">
          Request Audience Analysis
        </Button>
      </div>
    </div>
  );
};

const AdsSection = () => {
  const adExamples = [
    { platform: 'Facebook', industry: 'SaaS' },
    { platform: 'LinkedIn', industry: 'Financial Services' },
    { platform: 'Google Display', industry: 'Healthcare' }
  ];
  
  return (
    <div className="container mx-auto px-4">
      <h3 className="text-2xl font-bold mb-6 text-center">Ad Creation Process</h3>
      
      <div className="grid grid-cols-1 lg:grid-cols-3 gap-8 mb-12">
        <div className="p-6 bg-background rounded-lg shadow-sm border border-border/50 flex flex-col items-center text-center">
          <div className="w-12 h-12 rounded-full bg-brand-green/20 flex items-center justify-center mb-4">
            <span className="text-brand-green font-bold">1</span>
          </div>
          <h4 className="text-lg font-medium mb-2">Competitor Analysis</h4>
          <p className="text-muted-foreground">We analyze top-performing ads from competitors to identify successful strategies</p>
        </div>
        
        <div className="p-6 bg-background rounded-lg shadow-sm border border-border/50 flex flex-col items-center text-center">
          <div className="w-12 h-12 rounded-full bg-brand-green/20 flex items-center justify-center mb-4">
            <span className="text-brand-green font-bold">2</span>
          </div>
          <h4 className="text-lg font-medium mb-2">Creative Development</h4>
          <p className="text-muted-foreground">Our AI-powered platform generates tailored creative assets aligned with your brand</p>
        </div>
        
        <div className="p-6 bg-background rounded-lg shadow-sm border border-border/50 flex flex-col items-center text-center">
          <div className="w-12 h-12 rounded-full bg-brand-green/20 flex items-center justify-center mb-4">
            <span className="text-brand-green font-bold">3</span>
          </div>
          <h4 className="text-lg font-medium mb-2">Optimization</h4>
          <p className="text-muted-foreground">Continuous A/B testing and refinement to improve performance metrics</p>
        </div>
      </div>
      
      <div className="mb-8">
        <h4 className="text-lg font-medium mb-4">Example Ad Inspirations</h4>
        <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
          {adExamples.map((example, index) => (
            <div key={index} className="bg-muted/30 p-4 rounded-lg border border-border/50">
              <div className="aspect-video bg-muted flex items-center justify-center mb-2">
                <PenLine className="h-8 w-8 text-muted-foreground" />
              </div>
              <div className="flex justify-between text-sm">
                <span className="font-medium">{example.platform}</span>
                <span className="text-muted-foreground">{example.industry}</span>
              </div>
            </div>
          ))}
        </div>
      </div>
      
      <div className="text-center">
        <Button size="lg">
          Request Similar Ad Concepts
        </Button>
      </div>
    </div>
  );
};

const AISection = () => {
  const [isListening, setIsListening] = useState(false);
  
  return (
    <div className="container mx-auto px-4">
      <h3 className="text-2xl font-bold mb-6 text-center">Voice AI Assistant</h3>
      
      <div className="max-w-md mx-auto mb-8 p-6 bg-background rounded-lg shadow-sm border border-border/50">
        <div className="text-center mb-6">
          <p className="mb-4">Experience our Voice AI technology by asking a question</p>
          
          <Button 
            size="lg" 
            className={`rounded-full h-20 w-20 flex items-center justify-center transition-all ${isListening ? 'bg-red-500 hover:bg-red-600' : ''}`}
            onClick={() => setIsListening(!isListening)}
          >
            {isListening ? 
              <VolumeX className="h-8 w-8" /> : 
              <Mic className="h-8 w-8" />
            }
          </Button>
          
          <p className="mt-2 text-sm text-muted-foreground">
            {isListening ? 'Listening... Click to stop' : 'Click to start speaking'}
          </p>
        </div>
        
        <div className="p-4 rounded bg-muted/30 min-h-24 flex items-center justify-center">
          <p className="text-muted-foreground italic">
            {isListening ? 'Listening to your question...' : 'AI response will appear here'}
          </p>
        </div>
      </div>
      
      <div className="max-w-2xl mx-auto">
        <h4 className="text-lg font-medium mb-4">Voice AI Benefits:</h4>
        <ul className="space-y-2">
          <li className="flex items-start">
            <span className="mr-2 text-brand-green">✓</span>
            <span>Lead qualification 24/7 without human intervention</span>
          </li>
          <li className="flex items-start">
            <span className="mr-2 text-brand-green">✓</span>
            <span>Natural conversation flow that builds prospect rapport</span>
          </li>
          <li className="flex items-start">
            <span className="mr-2 text-brand-green">✓</span>
            <span>Seamless handoff to sales team when prospects are ready</span>
          </li>
          <li className="flex items-start">
            <span className="mr-2 text-brand-green">✓</span>
            <span>Rich data collection and insights from every conversation</span>
          </li>
        </ul>
      </div>
    </div>
  );
};

export default WhatWeDoSection;
