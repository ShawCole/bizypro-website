
import React from 'react';
import { ArrowRight } from 'lucide-react';
import { Button } from "@/components/ui/button";
import { Card, CardContent } from "@/components/ui/card";
import { Input } from "@/components/ui/input";

const CtaSection = () => {
  return (
    <section className="section-padding hero-gradient text-white">
      <div className="container mx-auto">
        <div className="text-center mb-12">
          <h2 className="text-3xl md:text-5xl font-bold mb-4">Ready to Transform Your Go-To-Market Strategy?</h2>
          <p className="text-xl max-w-3xl mx-auto text-gray-200">
            Schedule a strategy call to discuss your specific needs and see how our AI-powered solutions can accelerate your growth.
          </p>
        </div>
        
        <div className="grid grid-cols-1 md:grid-cols-2 gap-12 max-w-5xl mx-auto items-center">
          <div className="space-y-6">
            <h3 className="text-2xl font-bold">Book a Strategy Call</h3>
            <p>During this 30-minute call, we'll discuss:</p>
            <ul className="space-y-3">
              <li className="flex items-start">
                <span className="text-brand-green mr-2">•</span>
                <span>Your current marketing challenges and goals</span>
              </li>
              <li className="flex items-start">
                <span className="text-brand-green mr-2">•</span>
                <span>How our AI-powered approach can help</span>
              </li>
              <li className="flex items-start">
                <span className="text-brand-green mr-2">•</span>
                <span>Specific strategies tailored to your business</span>
              </li>
              <li className="flex items-start">
                <span className="text-brand-green mr-2">•</span>
                <span>Timeline and expected results</span>
              </li>
            </ul>
            
            <Button className="btn-primary flex items-center group">
              Schedule Now 
              <ArrowRight className="ml-2 group-hover:translate-x-1 transition-transform" size={18} />
            </Button>
          </div>
          
          <Card className="bg-white/10 backdrop-blur-sm border-white/20">
            <CardContent className="pt-6">
              <h3 className="text-xl font-bold mb-4">Request More Information</h3>
              <form className="space-y-4">
                <div>
                  <Input 
                    placeholder="Your Name" 
                    className="bg-white/5 border-white/20 text-white placeholder:text-gray-400"
                  />
                </div>
                <div>
                  <Input 
                    type="email" 
                    placeholder="Email Address" 
                    className="bg-white/5 border-white/20 text-white placeholder:text-gray-400"
                  />
                </div>
                <div>
                  <Input 
                    placeholder="Company" 
                    className="bg-white/5 border-white/20 text-white placeholder:text-gray-400"
                  />
                </div>
                <Button className="btn-primary w-full">Get In Touch</Button>
                <p className="text-xs text-center text-gray-400">
                  We respect your privacy and will never share your information.
                </p>
              </form>
            </CardContent>
          </Card>
        </div>
      </div>
    </section>
  );
};

export default CtaSection;
