import React from 'react';
import { Linkedin, Twitter, Facebook, Instagram, Mail, Phone } from 'lucide-react';

const Footer = () => {
  return (
    <footer className="bg-brand-navy text-white py-12 px-4">
      <div className="container mx-auto">
        <div className="grid grid-cols-1 md:grid-cols-4 gap-8 mb-12">
          <div>
            <a href="#" className="flex items-center mb-4">
              <span className="text-xl font-bold gradient-text">BizyPro.co</span>
            </a>
            <p className="text-gray-300 mb-4">
              AI-powered go-to-market solutions for B2B companies.
            </p>
            <div className="flex space-x-4">
              <a href="#" className="text-gray-300 hover:text-brand-green transition-colors">
                <Linkedin size={20} />
              </a>
              <a href="#" className="text-gray-300 hover:text-brand-green transition-colors">
                <Twitter size={20} />
              </a>
              <a href="#" className="text-gray-300 hover:text-brand-green transition-colors">
                <Facebook size={20} />
              </a>
              <a href="#" className="text-gray-300 hover:text-brand-green transition-colors">
                <Instagram size={20} />
              </a>
            </div>
          </div>
          
          <div>
            <h3 className="text-lg font-bold mb-4">Solutions</h3>
            <ul className="space-y-2">
              <li><a href="#" className="text-gray-300 hover:text-brand-green transition-colors">Intent Data</a></li>
              <li><a href="#" className="text-gray-300 hover:text-brand-green transition-colors">AI Creative</a></li>
              <li><a href="#" className="text-gray-300 hover:text-brand-green transition-colors">Media Buying</a></li>
              <li><a href="#" className="text-gray-300 hover:text-brand-green transition-colors">Voice AI</a></li>
              <li><a href="#" className="text-gray-300 hover:text-brand-green transition-colors">Campaign Automation</a></li>
            </ul>
          </div>
          
          <div>
            <h3 className="text-lg font-bold mb-4">Company</h3>
            <ul className="space-y-2">
              <li><a href="#" className="text-gray-300 hover:text-brand-green transition-colors">About Us</a></li>
              <li><a href="#" className="text-gray-300 hover:text-brand-green transition-colors">Careers</a></li>
              <li><a href="#" className="text-gray-300 hover:text-brand-green transition-colors">Blog</a></li>
              <li><a href="#" className="text-gray-300 hover:text-brand-green transition-colors">Press</a></li>
              <li><a href="#" className="text-gray-300 hover:text-brand-green transition-colors">Contact</a></li>
            </ul>
          </div>
          
          <div>
            <h3 className="text-lg font-bold mb-4">Contact Us</h3>
            <ul className="space-y-2">
              <li className="flex items-center">
                <Mail size={18} className="text-brand-green mr-2" />
                <a href="mailto:info@nexusgtm.com" className="text-gray-300 hover:text-brand-green transition-colors">
                  info@nexusgtm.com
                </a>
              </li>
              <li className="flex items-center">
                <Phone size={18} className="text-brand-green mr-2" />
                <a href="tel:+1-800-555-0123" className="text-gray-300 hover:text-brand-green transition-colors">
                  +1 (800) 555-0123
                </a>
              </li>
            </ul>
            <div className="mt-4">
              <button className="btn-secondary text-sm py-2 px-4">Book a Strategy Call</button>
            </div>
          </div>
        </div>
        
        <div className="border-t border-white/10 pt-8 text-center md:flex md:justify-between md:text-left">
          <p className="text-gray-400">
            &copy; {new Date().getFullYear()} BizyPro.co. All rights reserved.
          </p>
          <div className="mt-4 md:mt-0 space-x-4">
            <a href="#" className="text-gray-400 hover:text-brand-green transition-colors">Privacy Policy</a>
            <a href="#" className="text-gray-400 hover:text-brand-green transition-colors">Terms of Service</a>
          </div>
        </div>
      </div>
    </footer>
  );
};

export default Footer;
