import React, { useState, useEffect } from 'react';
import { Moon, Sun, Menu, X, ChevronDown } from 'lucide-react';
import { Button } from "@/components/ui/button";
import { useTheme } from "@/hooks/use-theme";
import {
  DropdownMenu,
  DropdownMenuContent,
  DropdownMenuItem,
  DropdownMenuTrigger,
} from "@/components/ui/dropdown-menu";

const Navbar = () => {
  const [isScrolled, setIsScrolled] = useState(false);
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);
  const {
    theme,
    toggleTheme
  } = useTheme();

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

  return <nav className={`fixed top-0 left-0 right-0 z-50 transition-all duration-300 ${isScrolled ? 'bg-background/80 backdrop-blur-md shadow-md py-3' : 'bg-transparent py-5'}`}>
    <div className="container mx-auto px-4 flex justify-between items-center">
      <a href="#" className="flex items-center">
        <img
          src={isScrolled ? '/BizyPro Logo (Simple_Black).png' : '/BizyPro Logo (Simple_White).png'}
          alt="BizyPro Logo"
          className={`h-10 w-auto transition-all duration-300 ${isScrolled ? 'opacity-100' : 'opacity-90'} scale-125`}
          style={{ transition: 'opacity 0.3s, transform 0.3s' }}
        />
      </a>

      <div className={`hidden md:flex items-center space-x-8 ${isScrolled ? 'text-foreground' : 'text-white'}`}>
        <DropdownMenu>
          <DropdownMenuTrigger asChild>
            <button className={`flex items-center hover:text-brand-green transition-colors ${isScrolled ? 'text-foreground' : 'text-white'}`}>
              What We Do <ChevronDown className="ml-1 h-4 w-4" />
            </button>
          </DropdownMenuTrigger>
          <DropdownMenuContent align="center" className="w-48 bg-background/95 backdrop-blur-sm">
            <DropdownMenuItem asChild>
              <a href="#what-we-do-data" className="cursor-pointer">Data</a>
            </DropdownMenuItem>
            <DropdownMenuItem asChild>
              <a href="#what-we-do-ads" className="cursor-pointer">Ads</a>
            </DropdownMenuItem>
            <DropdownMenuItem asChild>
              <a href="#what-we-do-ai" className="cursor-pointer">AI</a>
            </DropdownMenuItem>
          </DropdownMenuContent>
        </DropdownMenu>
        <a href="#why-us" className={`hover:text-brand-green transition-colors ${isScrolled ? 'text-foreground' : 'text-white'}`}>Why Us</a>
        <a href="#results" className={`hover:text-brand-green transition-colors ${isScrolled ? 'text-foreground' : 'text-white'}`}>Results</a>
        <Button onClick={toggleTheme} variant="ghost" size="icon" className={`ml-2 ${isScrolled ? '' : 'text-white hover:text-white hover:bg-white/10'}`} aria-label="Toggle theme">
          {theme === 'dark' ? <Sun size={20} /> : <Moon size={20} />}
        </Button>
        <Button className={`btn-primary ${isScrolled ? '' : 'bg-white text-brand-navy hover:bg-gray-100'}`}>Get In Touch</Button>
      </div>

      <div className="flex items-center md:hidden">
        <Button onClick={toggleTheme} variant="ghost" size="icon" className="mr-2" aria-label="Toggle theme">
          {theme === 'dark' ? <Sun size={20} /> : <Moon size={20} />}
        </Button>
        <Button variant="ghost" size="icon" onClick={() => setMobileMenuOpen(!mobileMenuOpen)} aria-label="Toggle menu">
          {mobileMenuOpen ? <X size={24} /> : <Menu size={24} />}
        </Button>
      </div>
    </div>

    {/* Mobile menu */}
    {mobileMenuOpen && <div className="md:hidden bg-background/95 backdrop-blur-md p-4 absolute top-full left-0 right-0 shadow-md animate-fade-in">
      <div className="flex flex-col space-y-4">
        <div className="py-2">
          <div className="flex justify-between items-center" onClick={() => setMobileMenuOpen(false)}>
            <a href="#what-we-do" className="text-foreground hover:text-brand-green transition-colors">
              What We Do
            </a>
          </div>
          <div className="pl-4 mt-2 flex flex-col space-y-2">
            <a href="#what-we-do-data" className="text-foreground hover:text-brand-green transition-colors py-1" onClick={() => setMobileMenuOpen(false)}>
              Data
            </a>
            <a href="#what-we-do-ads" className="text-foreground hover:text-brand-green transition-colors py-1" onClick={() => setMobileMenuOpen(false)}>
              Ads
            </a>
            <a href="#what-we-do-ai" className="text-foreground hover:text-brand-green transition-colors py-1" onClick={() => setMobileMenuOpen(false)}>
              AI
            </a>
          </div>
        </div>
        <a href="#why-us" className="text-foreground hover:text-brand-green transition-colors py-2" onClick={() => setMobileMenuOpen(false)}>
          Why Us
        </a>
        <a href="#results" className="text-foreground hover:text-brand-green transition-colors py-2" onClick={() => setMobileMenuOpen(false)}>
          Results
        </a>
        <Button className="btn-primary w-full">Book a Strategy Call</Button>
      </div>
    </div>}
  </nav>;
};

export default Navbar;
