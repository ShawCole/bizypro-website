
import React, { useState, useEffect } from 'react';
import { Moon, Sun, Menu, X } from 'lucide-react';
import { Button } from "@/components/ui/button";
import { useTheme } from "@/hooks/use-theme";

const Navbar = () => {
  const [isScrolled, setIsScrolled] = useState(false);
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);
  const { theme, toggleTheme } = useTheme();

  useEffect(() => {
    const handleScroll = () => {
      if (window.scrollY > 10) {
        setIsScrolled(true);
      } else {
        setIsScrolled(false);
      }
    };

    window.addEventListener('scroll', handleScroll);
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  return (
    <nav className={`fixed top-0 left-0 right-0 z-50 transition-all duration-300 ${
      isScrolled 
        ? 'bg-background/80 backdrop-blur-md shadow-md py-3' 
        : 'bg-transparent py-5'
    }`}>
      <div className="container mx-auto px-4 flex justify-between items-center">
        <a href="#" className="flex items-center">
          <span className="text-xl font-bold gradient-text">BizyPro.co</span>
        </a>
        
        <div className={`hidden md:flex items-center space-x-8 ${
          isScrolled ? 'text-foreground' : 'text-white'
        }`}>
          <a href="#what-we-do" className={`hover:text-brand-green transition-colors ${
            isScrolled ? 'text-foreground' : 'text-white'
          }`}>What We Do</a>
          <a href="#use-cases" className={`hover:text-brand-green transition-colors ${
            isScrolled ? 'text-foreground' : 'text-white'
          }`}>Use Cases</a>
          <a href="#why-us" className={`hover:text-brand-green transition-colors ${
            isScrolled ? 'text-foreground' : 'text-white'
          }`}>Why Us</a>
          <a href="#results" className={`hover:text-brand-green transition-colors ${
            isScrolled ? 'text-foreground' : 'text-white'
          }`}>Results</a>
          <Button 
            onClick={toggleTheme} 
            variant="ghost" 
            size="icon" 
            className={`ml-2 ${isScrolled ? '' : 'text-white hover:text-white hover:bg-white/10'}`}
            aria-label="Toggle theme"
          >
            {theme === 'dark' ? <Sun size={20} /> : <Moon size={20} />}
          </Button>
          <Button className={`btn-primary ${isScrolled ? '' : 'bg-white text-brand-navy hover:bg-gray-100'}`}>Book a Strategy Call</Button>
        </div>
        
        <div className="flex items-center md:hidden">
          <Button 
            onClick={toggleTheme} 
            variant="ghost" 
            size="icon" 
            className="mr-2"
            aria-label="Toggle theme"
          >
            {theme === 'dark' ? <Sun size={20} /> : <Moon size={20} />}
          </Button>
          <Button 
            variant="ghost" 
            size="icon" 
            onClick={() => setMobileMenuOpen(!mobileMenuOpen)}
            aria-label="Toggle menu"
          >
            {mobileMenuOpen ? <X size={24} /> : <Menu size={24} />}
          </Button>
        </div>
      </div>
      
      {/* Mobile menu */}
      {mobileMenuOpen && (
        <div className="md:hidden bg-background/95 backdrop-blur-md p-4 absolute top-full left-0 right-0 shadow-md animate-fade-in">
          <div className="flex flex-col space-y-4">
            <a 
              href="#what-we-do" 
              className="text-foreground hover:text-brand-green transition-colors py-2"
              onClick={() => setMobileMenuOpen(false)}
            >
              What We Do
            </a>
            <a 
              href="#use-cases" 
              className="text-foreground hover:text-brand-green transition-colors py-2"
              onClick={() => setMobileMenuOpen(false)}
            >
              Use Cases
            </a>
            <a 
              href="#why-us" 
              className="text-foreground hover:text-brand-green transition-colors py-2"
              onClick={() => setMobileMenuOpen(false)}
            >
              Why Us
            </a>
            <a 
              href="#results" 
              className="text-foreground hover:text-brand-green transition-colors py-2"
              onClick={() => setMobileMenuOpen(false)}
            >
              Results
            </a>
            <Button className="btn-primary w-full">Book a Strategy Call</Button>
          </div>
        </div>
      )}
    </nav>
  );
};

export default Navbar;
