
import React, { useState } from 'react';
import { Tabs, TabsContent, TabsList, TabsTrigger } from "@/components/ui/tabs";
import { Card, CardContent, CardHeader, CardTitle, CardDescription } from "@/components/ui/card";
import { CheckCircle2 } from 'lucide-react';

const useCases = [
  {
    id: "saas",
    title: "SaaS Companies",
    description: "Accelerate growth with targeted campaigns that reach decision-makers actively seeking software solutions.",
    benefits: [
      "Identify and engage prospects showing intent signals for your solution category",
      "Generate qualified demo requests and sales conversations",
      "Reduce CAC and shorten sales cycles with AI-powered nurturing",
      "Scale customer acquisition without scaling your marketing team"
    ],
    results: "30-50% reduction in cost per qualified lead"
  },
  {
    id: "dtc",
    title: "DTC Brands",
    description: "Drive customer acquisition and retention with personalized campaigns across multiple touchpoints.",
    benefits: [
      "Create thumb-stopping creative that resonates with your target audience",
      "Optimize media spend across platforms for maximum ROAS",
      "Deploy strategic retargeting campaigns to capture abandoned carts",
      "Leverage voice AI for post-purchase satisfaction and retention"
    ],
    results: "2-3x improvement in overall ROAS"
  },
  {
    id: "agencies",
    title: "Marketing Agencies",
    description: "Extend your capabilities with white-labeled campaigns and specialized expertise.",
    benefits: [
      "Offer comprehensive GTM services without expanding in-house capabilities",
      "Access specialized expertise across channels and industries",
      "Scale client campaigns quickly with our ready-to-deploy infrastructure",
      "Improve client results while maintaining healthy margins"
    ],
    results: "40%+ increase in client retention rates"
  },
  {
    id: "enterprise",
    title: "Enterprise GTM Teams",
    description: "Augment your existing team with specialized expertise and advanced capabilities.",
    benefits: [
      "Deploy specialized campaigns without lengthy hiring processes",
      "Accelerate time-to-market for new products or markets",
      "Integrate with existing martech stack and workflows",
      "Access cutting-edge AI and data capabilities not available in-house"
    ],
    results: "60% faster campaign deployment and 25% higher engagement rates"
  }
];

const UseCasesSection = () => {
  const [activeTab, setActiveTab] = useState("saas");
  
  return (
    <section id="use-cases" className="section-padding bg-muted">
      <div className="container mx-auto">
        <div className="text-center mb-16">
          <h2 className="text-3xl md:text-5xl font-bold mb-4">Use Cases</h2>
          <div className="h-1 w-24 bg-brand-green mx-auto mb-8"></div>
          <p className="text-xl max-w-3xl mx-auto">
            Our solutions are tailored to meet the unique needs of various industries and business models.
          </p>
        </div>
        
        <Tabs defaultValue="saas" value={activeTab} onValueChange={setActiveTab} className="max-w-4xl mx-auto">
          <TabsList className="w-full grid grid-cols-2 md:grid-cols-4 mb-8">
            {useCases.map((useCase) => (
              <TabsTrigger 
                key={useCase.id} 
                value={useCase.id}
                className="text-sm md:text-base py-3"
              >
                {useCase.title}
              </TabsTrigger>
            ))}
          </TabsList>
          
          {useCases.map((useCase) => (
            <TabsContent key={useCase.id} value={useCase.id} className="animate-fade-in">
              <Card className="border-brand-green/20">
                <CardHeader>
                  <CardTitle className="text-2xl md:text-3xl">{useCase.title}</CardTitle>
                  <CardDescription className="text-lg md:text-xl">{useCase.description}</CardDescription>
                </CardHeader>
                <CardContent>
                  <h4 className="font-semibold text-lg mb-4">Key Benefits:</h4>
                  <ul className="space-y-3 mb-6">
                    {useCase.benefits.map((benefit, index) => (
                      <li key={index} className="flex items-start">
                        <CheckCircle2 className="text-brand-green h-5 w-5 shrink-0 mr-3 mt-0.5" />
                        <span>{benefit}</span>
                      </li>
                    ))}
                  </ul>
                  <div className="mt-6 p-4 bg-brand-green/10 rounded-lg">
                    <p className="font-semibold">Typical Results: <span className="text-brand-green">{useCase.results}</span></p>
                  </div>
                </CardContent>
              </Card>
            </TabsContent>
          ))}
        </Tabs>
      </div>
    </section>
  );
};

export default UseCasesSection;
