import { Link } from "wouter";

export function Footer() {
  return (
    <footer className="bg-dark-800 border-t border-dark-700 mt-16">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-12">
        <div className="grid md:grid-cols-4 gap-8">
          {/* Brand */}
          <div>
            <div className="flex items-center space-x-3 mb-4">
              <div className="w-10 h-10 bg-gradient-to-br from-purple-500 to-blue-600 rounded-lg flex items-center justify-center">
                <i className="fas fa-calculator text-white text-lg"></i>
              </div>
              <div>
                <h3 className="text-xl font-bold bg-gradient-to-r from-purple-400 to-blue-400 bg-clip-text text-transparent">
                  BloxCalc
                </h3>
              </div>
            </div>
            <p className="text-gray-400 text-sm mb-4">
              The ultimate Blox Fruits trading platform with real-time values and transparent methodology.
            </p>
            <div className="flex space-x-3">
              <a href="#" className="text-gray-400 hover:text-purple-400 transition-colors">
                <i className="fab fa-discord text-xl"></i>
              </a>
              <a href="#" className="text-gray-400 hover:text-purple-400 transition-colors">
                <i className="fab fa-twitter text-xl"></i>
              </a>
              <a href="#" className="text-gray-400 hover:text-purple-400 transition-colors">
                <i className="fab fa-youtube text-xl"></i>
              </a>
            </div>
          </div>

          {/* Pages */}
          <div>
            <h4 className="font-semibold text-white mb-4">Pages</h4>
            <ul className="space-y-2 text-sm">
              <li>
                <Link href="/" className="text-gray-400 hover:text-purple-400 transition-colors">
                  Trade Calculator
                </Link>
              </li>
              <li>
                <Link href="/fruits-values" className="text-gray-400 hover:text-purple-400 transition-colors">
                  Item Values
                </Link>
              </li>
              <li>
                <Link href="/blog" className="text-gray-400 hover:text-purple-400 transition-colors">
                  Trading Blog
                </Link>
              </li>
              <li>
                <Link href="/about" className="text-gray-400 hover:text-purple-400 transition-colors">
                  About Us
                </Link>
              </li>
            </ul>
          </div>

          {/* Categories */}
          <div>
            <h4 className="font-semibold text-white mb-4">Categories</h4>
            <ul className="space-y-2 text-sm">
              <li>
                <Link href="/fruits-values/legendary" className="text-gray-400 hover:text-purple-400 transition-colors">
                  Legendary Items
                </Link>
              </li>
              <li>
                <Link href="/fruits-values/mythical" className="text-gray-400 hover:text-purple-400 transition-colors">
                  Mythical Items
                </Link>
              </li>
              <li>
                <Link href="/fruits-values/rare" className="text-gray-400 hover:text-purple-400 transition-colors">
                  Rare Items
                </Link>
              </li>
              <li>
                <Link href="/fruits-values/common" className="text-gray-400 hover:text-purple-400 transition-colors">
                  Common Items
                </Link>
              </li>
            </ul>
          </div>

          {/* Legal & Support */}
          <div>
            <h4 className="font-semibold text-white mb-4">Support & Legal</h4>
            <ul className="space-y-2 text-sm">
              <li>
                <Link href="/about" className="text-gray-400 hover:text-purple-400 transition-colors">
                  How We Calculate Values
                </Link>
              </li>
              <li>
                <a href="#" className="text-gray-400 hover:text-purple-400 transition-colors">
                  Privacy Policy
                </a>
              </li>
              <li>
                <a href="#" className="text-gray-400 hover:text-purple-400 transition-colors">
                  Terms of Service
                </a>
              </li>
              <li>
                <a href="#" className="text-gray-400 hover:text-purple-400 transition-colors">
                  Contact Support
                </a>
              </li>
            </ul>
          </div>
        </div>
        
        <div className="border-t border-dark-600 mt-8 pt-8 text-center">
          <p className="text-gray-400 text-sm">
            © 2025 BloxCalc. All rights reserved. Not affiliated with Roblox Corporation.
          </p>
          <p className="text-gray-500 text-xs mt-2">
            Blox Fruits is a trademark of Gamer Robot Inc. This is an independent trading platform.
          </p>
        </div>
      </div>
    </footer>
  );
}