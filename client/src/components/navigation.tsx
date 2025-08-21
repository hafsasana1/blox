import { Link, useLocation } from "wouter";
import { useState } from "react";
import { Menu, X, ChevronDown } from "lucide-react";

export function Navigation() {
  const [location] = useLocation();
  const [isOpen, setIsOpen] = useState(false);
  const [isFruitsOpen, setIsFruitsOpen] = useState(false);

  const navigation = [
    { name: "Calculator", href: "/", current: location === "/" },
    { 
      name: "Fruits Values", 
      href: "/fruits-values", 
      current: location.startsWith("/fruits-values") || location.startsWith("/fruit/"),
      hasDropdown: true,
      dropdownItems: [
        { name: "All Fruits", href: "/fruits-values" },
        { name: "Legendary", href: "/fruits-values/legendary" },
        { name: "Mythical", href: "/fruits-values/mythical" },
        { name: "Rare", href: "/fruits-values/rare" },
        { name: "Common", href: "/fruits-values/common" }
      ]
    },
    { name: "Blog", href: "/blog", current: location.startsWith("/blog") },
    { name: "About", href: "/about", current: location === "/about" }
  ];

  return (
    <nav className="bg-dark-900/95 backdrop-blur-sm border-b border-dark-700 sticky top-0 z-50" data-testid="main-navigation">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex justify-between h-16">
          {/* Logo */}
          <div className="flex items-center">
            <Link href="/" className="flex items-center space-x-2" data-testid="logo-link">
              <div className="w-8 h-8 bg-gradient-to-br from-purple-500 to-blue-600 rounded-lg flex items-center justify-center">
                <i className="fas fa-calculator text-white text-sm"></i>
              </div>
              <span className="text-xl font-bold text-white">BloxCalc</span>
            </Link>
          </div>

          {/* Desktop Navigation */}
          <div className="hidden md:flex items-center space-x-8">
            {navigation.map((item) => (
              <div key={item.name} className="relative">
                {item.hasDropdown ? (
                  <div 
                    className="relative"
                    onMouseEnter={() => setIsFruitsOpen(true)}
                    onMouseLeave={() => setIsFruitsOpen(false)}
                  >
                    <Link
                      href={item.href}
                      className={`flex items-center space-x-1 px-3 py-2 rounded-md text-sm font-medium transition-colors ${
                        item.current
                          ? "text-purple-400 bg-purple-500/10"
                          : "text-gray-300 hover:text-white hover:bg-dark-800"
                      }`}
                      data-testid={`nav-${item.name.toLowerCase().replace(" ", "-")}`}
                    >
                      <span>{item.name}</span>
                      <ChevronDown className="w-4 h-4" />
                    </Link>
                    
                    {isFruitsOpen && (
                      <div className="absolute top-full left-0 mt-1 w-48 bg-dark-800 border border-dark-600 rounded-lg shadow-lg py-1">
                        {item.dropdownItems?.map((dropItem) => (
                          <Link
                            key={dropItem.name}
                            href={dropItem.href}
                            className="block px-4 py-2 text-sm text-gray-300 hover:text-white hover:bg-dark-700 transition-colors"
                            data-testid={`dropdown-${dropItem.name.toLowerCase().replace(" ", "-")}`}
                          >
                            {dropItem.name}
                          </Link>
                        ))}
                      </div>
                    )}
                  </div>
                ) : (
                  <Link
                    href={item.href}
                    className={`px-3 py-2 rounded-md text-sm font-medium transition-colors ${
                      item.current
                        ? "text-purple-400 bg-purple-500/10"
                        : "text-gray-300 hover:text-white hover:bg-dark-800"
                    }`}
                    data-testid={`nav-${item.name.toLowerCase()}`}
                  >
                    {item.name}
                  </Link>
                )}
              </div>
            ))}
          </div>

          {/* Mobile menu button */}
          <div className="md:hidden flex items-center">
            <button
              onClick={() => setIsOpen(!isOpen)}
              className="text-gray-300 hover:text-white p-2"
              data-testid="mobile-menu-button"
            >
              {isOpen ? <X className="w-6 h-6" /> : <Menu className="w-6 h-6" />}
            </button>
          </div>
        </div>
      </div>

      {/* Mobile Navigation */}
      {isOpen && (
        <div className="md:hidden bg-dark-800 border-t border-dark-700" data-testid="mobile-menu">
          <div className="px-2 pt-2 pb-3 space-y-1">
            {navigation.map((item) => (
              <div key={item.name}>
                <Link
                  href={item.href}
                  onClick={() => setIsOpen(false)}
                  className={`block px-3 py-2 rounded-md text-base font-medium transition-colors ${
                    item.current
                      ? "text-purple-400 bg-purple-500/10"
                      : "text-gray-300 hover:text-white hover:bg-dark-700"
                  }`}
                  data-testid={`mobile-nav-${item.name.toLowerCase().replace(" ", "-")}`}
                >
                  {item.name}
                </Link>
                {item.hasDropdown && (
                  <div className="pl-4 space-y-1">
                    {item.dropdownItems?.map((dropItem) => (
                      <Link
                        key={dropItem.name}
                        href={dropItem.href}
                        onClick={() => setIsOpen(false)}
                        className="block px-3 py-2 text-sm text-gray-400 hover:text-white hover:bg-dark-700 rounded-md transition-colors"
                        data-testid={`mobile-dropdown-${dropItem.name.toLowerCase().replace(" ", "-")}`}
                      >
                        {dropItem.name}
                      </Link>
                    ))}
                  </div>
                )}
              </div>
            ))}
          </div>
        </div>
      )}
    </nav>
  );
}