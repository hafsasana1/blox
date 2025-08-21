import Navigation from "@/components/navigation";
import TradingCalculator from "@/components/trading-calculator";
import ItemDatabase from "@/components/item-database";
import TrendingSection from "@/components/trending-section";

export default function Home() {
  return (
    <>

      <div className="bg-dark-900 text-white font-inter min-h-screen">
        <Navigation />
        
        <main className="container mx-auto px-4 py-8">
          {/* Page Header */}
          <header className="text-center mb-12">
            <h1 className="text-4xl md:text-5xl font-bold bg-gradient-to-r from-gaming-purple via-gaming-blue to-gaming-green bg-clip-text text-transparent mb-4">
              Blox Fruits Trade Calculator
            </h1>
            <p className="text-xl text-gray-300 max-w-2xl mx-auto">
              Compare trades, analyze values, and make informed trading decisions with real-time data and trend analysis.
            </p>
          </header>

          <TradingCalculator />
          <ItemDatabase />
          <TrendingSection />
        </main>

        {/* Footer */}
        <footer className="bg-dark-800 border-t border-dark-700 mt-16">
          <div className="container mx-auto px-4 py-12">
            <div className="grid md:grid-cols-4 gap-8">
              {/* Brand */}
              <div>
                <div className="flex items-center space-x-3 mb-4">
                  <div className="w-10 h-10 bg-gradient-to-br from-gaming-purple to-gaming-blue rounded-lg flex items-center justify-center">
                    <i className="fas fa-calculator text-white text-lg"></i>
                  </div>
                  <div>
                    <h3 className="text-xl font-bold bg-gradient-to-r from-gaming-purple to-gaming-blue bg-clip-text text-transparent">
                      Cosmic Values
                    </h3>
                  </div>
                </div>
                <p className="text-gray-400 text-sm">
                  The ultimate Blox Fruits trading platform with real-time values and trend analysis.
                </p>
              </div>

              {/* Pages */}
              <div>
                <h4 className="font-semibold text-white mb-4">Pages</h4>
                <ul className="space-y-2 text-sm">
                  <li><a href="#" className="text-gray-400 hover:text-gaming-blue transition-colors">Home</a></li>
                  <li><a href="#calculator" className="text-gray-400 hover:text-gaming-blue transition-colors">Trade Calculator</a></li>
                  <li><a href="#values" className="text-gray-400 hover:text-gaming-blue transition-colors">Values Database</a></li>
                  <li><a href="#trends" className="text-gray-400 hover:text-gaming-blue transition-colors">Trading Platform</a></li>
                </ul>
              </div>

              {/* Socials */}
              <div>
                <h4 className="font-semibold text-white mb-4">Community</h4>
                <ul className="space-y-2 text-sm">
                  <li><a href="#" className="text-gray-400 hover:text-gaming-blue transition-colors flex items-center"><i className="fab fa-discord mr-2"></i>Discord</a></li>
                  <li><a href="#" className="text-gray-400 hover:text-gaming-blue transition-colors flex items-center"><i className="fab fa-twitter mr-2"></i>Twitter</a></li>
                  <li><a href="#" className="text-gray-400 hover:text-gaming-blue transition-colors flex items-center"><i className="fab fa-youtube mr-2"></i>YouTube</a></li>
                </ul>
              </div>

              {/* Legal */}
              <div>
                <h4 className="font-semibold text-white mb-4">Legal & Support</h4>
                <ul className="space-y-2 text-sm">
                  <li><a href="#" className="text-gray-400 hover:text-gaming-blue transition-colors">Privacy Policy</a></li>
                  <li><a href="#" className="text-gray-400 hover:text-gaming-blue transition-colors">Terms of Service</a></li>
                  <li><a href="#" className="text-gray-400 hover:text-gaming-blue transition-colors">FAQ</a></li>
                  <li><a href="#" className="text-gray-400 hover:text-gaming-blue transition-colors">Contact Support</a></li>
                </ul>
              </div>
            </div>

            <div className="border-t border-dark-700 pt-8 mt-8">
              <div className="flex flex-col md:flex-row justify-between items-center">
                <p className="text-gray-400 text-sm">
                  © 2025 Cosmic Values. All rights reserved.
                </p>
                <p className="text-gray-500 text-xs mt-2 md:mt-0">
                  This is a 3rd party website not affiliated with Blox Fruits or Roblox Corporation.
                </p>
              </div>
            </div>
          </div>
        </footer>
      </div>
    </>
  );
}
