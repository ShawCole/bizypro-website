
import React from 'react';
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { ArrowRight } from 'lucide-react';
import { Button } from "@/components/ui/button";

const caseStudies = [
  {
    company: "SaaS Platform",
    industry: "Enterprise Software",
    result: "45% reduction in CAC",
    description: "Implemented intent-based targeting and AI follow-up to optimize lead generation for a B2B SaaS platform."
  },
  {
    company: "E-commerce Brand",
    industry: "Direct-to-Consumer",
    result: "2.8x ROAS increase",
    description: "Deployed omnichannel creative and media strategy that dramatically improved return on ad spend."
  },
  {
    company: "Marketing Agency",
    industry: "Professional Services",
    result: "Scaled to 20+ clients",
    description: "Provided white-label GTM services enabling rapid scaling without additional headcount."
  }
];

const stats = [
  { label: "Avg. Increase in Qualified Leads", value: "187%" },
  { label: "Cost per Lead Reduction", value: "42%" },
  { label: "Typical Implementation Time", value: "2 Weeks" },
  { label: "Client Retention Rate", value: "94%" }
];

const ResultsSection = () => {
  return (
    <section id="results" className="section-padding bg-muted">
      <div className="container mx-auto">
        <div className="text-center mb-16">
          <h2 className="text-3xl md:text-5xl font-bold mb-4">Results</h2>
          <div className="h-1 w-24 bg-brand-green mx-auto mb-8"></div>
          <p className="text-xl max-w-3xl mx-auto">
            Our approach consistently delivers measurable business outcomes across industries and company sizes.
          </p>
        </div>
        
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8 mb-16">
          {caseStudies.map((study, index) => (
            <Card key={index} className="card-hover">
              <CardHeader>
                <CardTitle className="flex justify-between items-start">
                  <span className="text-xl">{study.company}</span>
                  <span className="text-brand-green font-bold">{study.result}</span>
                </CardTitle>
                <p className="text-sm text-muted-foreground">{study.industry}</p>
              </CardHeader>
              <CardContent>
                <p>{study.description}</p>
                <Button variant="link" className="p-0 mt-4 text-brand-green flex items-center">
                  Read case study <ArrowRight className="ml-1 h-4 w-4" />
                </Button>
              </CardContent>
            </Card>
          ))}
        </div>
        
        <div className="grid grid-cols-2 md:grid-cols-4 gap-4 md:gap-8 max-w-4xl mx-auto">
          {stats.map((stat, index) => (
            <div 
              key={index} 
              className="bg-background p-6 rounded-lg text-center card-hover"
            >
              <div className="text-3xl md:text-4xl font-bold text-brand-green mb-2">
                {stat.value}
              </div>
              <p className="text-sm md:text-base">{stat.label}</p>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
};

export default ResultsSection;
