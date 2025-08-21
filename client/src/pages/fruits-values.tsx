import { useQuery } from "@tanstack/react-query";
import { Link } from "wouter";
import { Helmet } from "react-helmet-async";
import { TrendingUp, ArrowRight, Star, Zap } from "lucide-react";

export default function FruitsValues() {
  const { data: categories } = useQuery({
    queryKey: ["/api/categories/fruits"],
  });

  const { data: trending } = useQuery({
    queryKey: ["/api/trending"],
  });

  const rarityCategories = [
    {
      name: "Legendary",
      slug: "legendary",
      description: "The most powerful and sought-after fruits",
      color: "from-yellow-500 to-orange-500",
      icon: "fas fa-crown",
      count: Array.isArray(categories) ? categories.filter((item: any) => item.rarity === "legendary").length : 0
    },
    {
      name: "Mythical",
      slug: "mythical", 
      description: "Extremely rare fruits with unique abilities",
      color: "from-purple-500 to-pink-500",
      icon: "fas fa-gem",
      count: Array.isArray(categories) ? categories.filter((item: any) => item.rarity === "mythical").length : 0
    },
    {
      name: "Rare",
      slug: "rare",
      description: "Valuable fruits with strong capabilities",
      color: "from-blue-500 to-cyan-500", 
      icon: "fas fa-star",
      count: Array.isArray(categories) ? categories.filter((item: any) => item.rarity === "rare").length : 0
    },
    {
      name: "Common",
      slug: "common",
      description: "Accessible fruits perfect for beginners",
      color: "from-green-500 to-teal-500",
      icon: "fas fa-seedling",
      count: Array.isArray(categories) ? categories.filter((item: any) => item.rarity === "common").length : 0
    }
  ];

  return (
    <>
      <Helmet>
        <title>Blox Fruits Values - Complete Price Guide 2025 | BloxCalc</title>
        <meta name="description" content="Complete Blox Fruits value guide with real-time prices, trends, and trading tips. Find values for Legendary, Mythical, Rare and Common fruits with demand ratings." />
        <meta property="og:title" content="Blox Fruits Values - Complete Price Guide 2025" />
        <meta property="og:description" content="Complete Blox Fruits value guide with real-time prices, trends, and trading tips." />
        <meta property="og:type" content="website" />
      </Helmet>

      <div className="min-h-screen bg-gradient-to-b from-dark-900 to-dark-800">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-12">
          {/* Hero Section */}
          <div className="text-center mb-16">
            <h1 className="text-4xl md:text-6xl font-bold bg-gradient-to-r from-purple-400 via-blue-400 to-teal-400 bg-clip-text text-transparent mb-6">
              Blox Fruits Values
            </h1>
            <p className="text-xl text-gray-300 max-w-3xl mx-auto mb-8">
              Discover real-time values, trends, and trading insights for all Blox Fruits. 
              Make informed trading decisions with our comprehensive price guide.
            </p>
            <div className="flex flex-wrap justify-center gap-4">
              <Link 
                href="/" 
                className="bg-purple-600 hover:bg-purple-700 text-white px-6 py-3 rounded-lg font-medium transition-colors flex items-center space-x-2"
                data-testid="cta-calculator"
              >
                <i className="fas fa-calculator"></i>
                <span>Use Calculator</span>
              </Link>
              <button className="bg-dark-700 hover:bg-dark-600 text-white px-6 py-3 rounded-lg font-medium transition-colors flex items-center space-x-2">
                <TrendingUp className="w-5 h-5" />
                <span>View Trends</span>
              </button>
            </div>
          </div>

          {/* Category Grid */}
          <div className="mb-16">
            <h2 className="text-3xl font-bold text-white mb-8 text-center">Browse by Rarity</h2>
            <div className="grid md:grid-cols-2 lg:grid-cols-4 gap-6">
              {rarityCategories.map((category) => (
                <Link 
                  key={category.slug}
                  href={`/fruits-values/${category.slug}`}
                  className="group bg-dark-800/50 border border-dark-600 rounded-xl p-6 hover:border-gray-500 transition-all duration-300 hover:scale-105"
                  data-testid={`category-${category.slug}`}
                >
                  <div className={`w-16 h-16 bg-gradient-to-br ${category.color} rounded-lg flex items-center justify-center mb-4 group-hover:scale-110 transition-transform`}>
                    <i className={`${category.icon} text-white text-2xl`}></i>
                  </div>
                  <h3 className="text-xl font-bold text-white mb-2">{category.name} Fruits</h3>
                  <p className="text-gray-400 text-sm mb-4">{category.description}</p>
                  <div className="flex items-center justify-between">
                    <span className="text-purple-400 font-medium">{category.count} fruits</span>
                    <ArrowRight className="w-5 h-5 text-gray-400 group-hover:text-purple-400 transition-colors" />
                  </div>
                </Link>
              ))}
            </div>
          </div>

          {/* Trending Fruits */}
          {Array.isArray(trending) && trending.length > 0 && (
            <div className="mb-16">
              <h2 className="text-3xl font-bold text-white mb-8 text-center">Trending Now</h2>
              <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-6">
                {trending.slice(0, 6).map((fruit: any, index: number) => (
                  <Link
                    key={fruit.slug}
                    href={`/fruit/${fruit.slug}`}
                    className="bg-dark-800/50 border border-dark-600 rounded-xl p-6 hover:border-gray-500 transition-all duration-300 group"
                    data-testid={`trending-fruit-${fruit.slug}`}
                  >
                    <div className="flex items-center justify-between mb-4">
                      <div className="flex items-center space-x-3">
                        <div className="w-12 h-12 bg-gradient-to-br from-purple-500 to-blue-600 rounded-lg flex items-center justify-center">
                          <span className="text-white font-bold">#{index + 1}</span>
                        </div>
                        <div>
                          <h3 className="text-lg font-bold text-white group-hover:text-purple-400 transition-colors">
                            {fruit.name}
                          </h3>
                          <span className={`text-xs px-2 py-1 rounded-full ${
                            fruit.rarity === 'legendary' ? 'bg-yellow-500/20 text-yellow-400' :
                            fruit.rarity === 'mythical' ? 'bg-purple-500/20 text-purple-400' :
                            fruit.rarity === 'rare' ? 'bg-blue-500/20 text-blue-400' :
                            'bg-green-500/20 text-green-400'
                          }`}>
                            {fruit.rarity}
                          </span>
                        </div>
                      </div>
                      <div className="text-right">
                        <div className="text-lg font-bold text-white">{fruit.value}</div>
                        <div className={`text-sm flex items-center space-x-1 ${
                          fruit.trend === 'overpaid' ? 'text-red-400' :
                          fruit.trend === 'underpaid' ? 'text-green-400' :
                          'text-gray-400'
                        }`}>
                          {fruit.trend === 'overpaid' && <i className="fas fa-arrow-up"></i>}
                          {fruit.trend === 'underpaid' && <i className="fas fa-arrow-down"></i>}
                          {fruit.trend === 'stable' && <i className="fas fa-minus"></i>}
                          <span>{fruit.trend}</span>
                        </div>
                      </div>
                    </div>
                    <div className="flex items-center justify-between">
                      <div className="flex items-center space-x-2">
                        <Star className="w-4 h-4 text-yellow-400" />
                        <span className="text-sm text-gray-400">Demand: {fruit.demand}/10</span>
                      </div>
                      <div className="flex items-center space-x-1 text-purple-400">
                        <span className="text-sm">View Details</span>
                        <ArrowRight className="w-4 h-4" />
                      </div>
                    </div>
                  </Link>
                ))}
              </div>
            </div>
          )}

          {/* Quick Stats */}
          <div className="bg-dark-800/30 border border-dark-600 rounded-xl p-8 text-center">
            <h3 className="text-2xl font-bold text-white mb-4">Trading Platform Stats</h3>
            <div className="grid md:grid-cols-3 gap-8">
              <div>
                <div className="text-3xl font-bold text-purple-400 mb-2">50+</div>
                <div className="text-gray-400">Fruits Tracked</div>
              </div>
              <div>
                <div className="text-3xl font-bold text-blue-400 mb-2">Real-time</div>
                <div className="text-gray-400">Value Updates</div>
              </div>
              <div>
                <div className="text-3xl font-bold text-teal-400 mb-2">24/7</div>
                <div className="text-gray-400">Market Analysis</div>
              </div>
            </div>
          </div>
        </div>
      </div>
    </>
  );
}