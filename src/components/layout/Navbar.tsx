import { NavLink } from "react-router-dom";
import { Zap, Menu, X } from "lucide-react";
import { useState } from "react";
import { Button } from "@/components/ui/button";

export function Navbar() {
  const [isOpen, setIsOpen] = useState(false);

  const toggleMenu = () => setIsOpen(!isOpen);

  return (
    <nav className="bg-[#1a1a2e] sticky top-0 z-50 shadow-md">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex items-center justify-between h-16">
          <div className="flex-shrink-0">
            <NavLink to="/" className="flex items-center gap-2 text-[#00fff5] text-xl font-bold transition-transform hover:scale-105">
              <Zap className="h-6 w-6" />
              RNVidyut
            </NavLink>
          </div>
          
          <div className="hidden md:block">
            <div className="ml-10 flex items-baseline space-x-8">
              <NavLink 
                to="/" 
                className={({isActive}) => `px-3 py-2 rounded-md text-sm font-medium transition-colors duration-300 ${isActive ? 'text-[#00fff5] bg-white/5' : 'text-gray-300 hover:text-white hover:bg-white/10'}`}
              >
                Home
              </NavLink>
              <NavLink 
                to="/about" 
                className={({isActive}) => `px-3 py-2 rounded-md text-sm font-medium transition-colors duration-300 ${isActive ? 'text-[#00fff5] bg-white/5' : 'text-gray-300 hover:text-white hover:bg-white/10'}`}
              >
                About
              </NavLink>
              <NavLink 
                to="/contact" 
                className={({isActive}) => `px-3 py-2 rounded-md text-sm font-medium transition-colors duration-300 ${isActive ? 'text-[#00fff5] bg-white/5' : 'text-gray-300 hover:text-white hover:bg-white/10'}`}
              >
                Contact
              </NavLink>
            </div>
          </div>
          
          <div className="-mr-2 flex md:hidden">
            <Button variant="ghost" className="text-gray-300 hover:text-white hover:bg-white/10" onClick={toggleMenu}>
              <span className="sr-only">Open main menu</span>
              {isOpen ? <X className="block h-6 w-6" /> : <Menu className="block h-6 w-6" />}
            </Button>
          </div>
        </div>
      </div>

      {/* Mobile menu */}
      {isOpen && (
        <div className="md:hidden bg-[#1a1a2e]/95 backdrop-blur-sm border-t border-white/10 animate-in slide-in-from-top-2">
          <div className="px-2 pt-2 pb-3 space-y-1 sm:px-3">
            <NavLink 
              to="/" 
              className={({isActive}) => `block px-3 py-2 rounded-md text-base font-medium ${isActive ? 'text-[#00fff5] bg-white/5' : 'text-gray-300 hover:text-white hover:bg-white/10'}`}
              onClick={() => setIsOpen(false)}
            >
              Home
            </NavLink>
            <NavLink 
              to="/about" 
              className={({isActive}) => `block px-3 py-2 rounded-md text-base font-medium ${isActive ? 'text-[#00fff5] bg-white/5' : 'text-gray-300 hover:text-white hover:bg-white/10'}`}
              onClick={() => setIsOpen(false)}
            >
              About
            </NavLink>
            <NavLink 
              to="/contact" 
              className={({isActive}) => `block px-3 py-2 rounded-md text-base font-medium ${isActive ? 'text-[#00fff5] bg-white/5' : 'text-gray-300 hover:text-white hover:bg-white/10'}`}
              onClick={() => setIsOpen(false)}
            >
              Contact
            </NavLink>
          </div>
        </div>
      )}
    </nav>
  );
}
