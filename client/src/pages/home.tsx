import TradingCalculator from "@/components/trading-calculator";
import ItemDatabase from "@/components/item-database";
import TrendingSection from "@/components/trending-section";

export default function Home() {
  return (
    <>
      <div className="bg-dark-900 text-white font-inter">
        
        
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

      </div>
    </>
  );
}
