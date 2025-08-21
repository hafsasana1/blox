import { useState } from "react";
import { Link } from "wouter";

export default function Navigation() {
  const [isMobileMenuOpen, setIsMobileMenuOpen] = useState(false);

  return (
    <nav className="bg-dark-800/90 backdrop-blur-sm border-b border-dark-700 sticky top-0 z-50">
      <div className="container mx-auto px-4">
        <div className="flex items-center justify-between h-16">
          {/* Logo */}
          <Link href="/" className="flex items-center space-x-3">
            <div className="w-10 h-10 bg-gradient-to-br from-gaming-purple to-gaming-blue rounded-lg flex items-center justify-center">
              <i className="fas fa-calculator text-white text-lg"></i>
            </div>
            <div>
              <h1 className="text-xl font-bold bg-gradient-to-r from-gaming-purple to-gaming-blue bg-clip-text text-transparent">
                Cosmic Values
              </h1>
              <p className="text-xs text-gray-400">Blox Fruits Trading</p>
            </div>
          </Link>

          {/* Navigation Links */}
          <div className="hidden md:flex items-center space-x-6">
            <a href="#calculator" className="text-gaming-blue font-medium hover:text-gaming-purple transition-colors"
               data-testid="nav-calculator">
              <i className="fas fa-calculator mr-2"></i>Calculator
            </a>
            <a href="#values" className="text-gray-300 hover:text-gaming-blue transition-colors"
               data-testid="nav-values">
              <i className="fas fa-chart-line mr-2"></i>Values
            </a>
            <a href="#trends" className="text-gray-300 hover:text-gaming-blue transition-colors"
               data-testid="nav-trends">
              <i className="fas fa-trending-up mr-2"></i>Trends
            </a>
          </div>

          {/* Mobile Menu Button */}
          <button 
            className="md:hidden text-gray-300 hover:text-white"
            onClick={() => setIsMobileMenuOpen(!isMobileMenuOpen)}
            data-testid="mobile-menu-button"
          >
            <i className="fas fa-bars text-xl"></i>
          </button>
        </div>

        {/* Mobile Menu */}
        {isMobileMenuOpen && (
          <div className="md:hidden border-t border-dark-700 py-4">
            <div className="flex flex-col space-y-4">
              <a href="#calculator" className="text-gaming-blue font-medium">
                <i className="fas fa-calculator mr-2"></i>Calculator
              </a>
              <a href="#values" className="text-gray-300 hover:text-gaming-blue transition-colors">
                <i className="fas fa-chart-line mr-2"></i>Values
              </a>
              <a href="#trends" className="text-gray-300 hover:text-gaming-blue transition-colors">
                <i className="fas fa-trending-up mr-2"></i>Trends
              </a>
            </div>
          </div>
        )}
      </div>
    </nav>
  );
}
