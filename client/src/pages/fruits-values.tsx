import { useQuery } from "@tanstack/react-query";
import { Link } from "wouter";
import { Helmet } from "react-helmet-async";
import { TrendingUp, ArrowRight, Star, Zap } from "lucide-react";

export default function FruitsValues() {
  const { data: allItems } = useQuery({
    queryKey: ["/api/items"],
  });

  const { data: trending } = useQuery({
    queryKey: ["/api/trending"],
  });

  const rarityCategories = [
    {
      name: "Legendary",
      slug: "legendary",
      description: "The most powerful and sought-after items",
      color: "from-yellow-500 to-orange-500",
      icon: "fas fa-crown",
      count: Array.isArray(allItems) ? allItems.filter((item: any) => item.rarity === "legendary").length : 0
    },
    {
      name: "Mythical",
      slug: "mythical", 
      description: "Extremely rare items with unique abilities",
      color: "from-purple-500 to-pink-500",
      icon: "fas fa-gem",
      count: Array.isArray(allItems) ? allItems.filter((item: any) => item.rarity === "mythical").length : 0
    },
    {
      name: "Rare",
      slug: "rare",
      description: "Valuable items with strong capabilities",
      color: "from-blue-500 to-cyan-500", 
      icon: "fas fa-star",
      count: Array.isArray(allItems) ? allItems.filter((item: any) => item.rarity === "rare").length : 0
    },
    {
      name: "Common",
      slug: "common",
      description: "Accessible items perfect for beginners",
      color: "from-green-500 to-teal-500",
      icon: "fas fa-seedling",
      count: Array.isArray(allItems) ? allItems.filter((item: any) => item.rarity === "common").length : 0
    }
  ];

  // Get item type counts
  const itemTypeCounts = {
    fruits: Array.isArray(allItems) ? allItems.filter((item: any) => item.category === "fruits").length : 0,
    gamepasses: Array.isArray(allItems) ? allItems.filter((item: any) => item.category === "gamepasses").length : 0,
    limiteds: Array.isArray(allItems) ? allItems.filter((item: any) => item.category === "limiteds").length : 0
  };

  return (
    <>
      <Helmet>
        <title>Blox Fruits Values - Complete Item Price Guide 2025 | BloxCalc</title>
        <meta name="description" content="Complete Blox Fruits value guide with real-time prices for fruits, gamepasses, and limiteds. Find values for all items with demand ratings and trends." />
        <meta property="og:title" content="Blox Fruits Values - Complete Item Price Guide 2025" />
        <meta property="og:description" content="Complete Blox Fruits value guide with real-time prices for all items including fruits, gamepasses, and limiteds." />
        <meta property="og:type" content="website" />
      </Helmet>

      <div className="min-h-screen bg-gradient-to-b from-dark-900 to-dark-800">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-12">
          {/* Hero Section */}
          <div className="text-center mb-16">
            <h1 className="text-4xl md:text-6xl font-bold bg-gradient-to-r from-purple-400 via-blue-400 to-teal-400 bg-clip-text text-transparent mb-6">
              Blox Fruits Item Values
            </h1>
            <p className="text-xl text-gray-300 max-w-3xl mx-auto mb-8">
              Discover real-time values, trends, and trading insights for all Blox Fruits items including fruits, gamepasses, and limiteds. 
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

          {/* Item Type Categories */}
          <div className="mb-16">
            <h2 className="text-3xl font-bold text-white mb-8 text-center">Browse by Item Type</h2>
            <div className="grid md:grid-cols-3 gap-6 mb-12">
              <Link 
                href="/fruits-values"
                className="group bg-dark-800/50 border border-dark-600 rounded-xl p-6 hover:border-gray-500 transition-all duration-300 hover:scale-105"
                data-testid="category-fruits"
              >
                <div className="w-16 h-16 bg-gradient-to-br from-green-500 to-teal-500 rounded-lg flex items-center justify-center mb-4 group-hover:scale-110 transition-transform">
                  <i className="fas fa-apple-alt text-white text-2xl"></i>
                </div>
                <h3 className="text-xl font-bold text-white mb-2">Fruits</h3>
                <p className="text-gray-400 text-sm mb-4">Devil fruits with unique powers and abilities</p>
                <div className="flex items-center justify-between">
                  <span className="text-green-400 font-medium">{itemTypeCounts.fruits} fruits</span>
                  <ArrowRight className="w-5 h-5 text-gray-400 group-hover:text-green-400 transition-colors" />
                </div>
              </Link>
              <Link 
                href="/fruits-values"
                className="group bg-dark-800/50 border border-dark-600 rounded-xl p-6 hover:border-gray-500 transition-all duration-300 hover:scale-105"
                data-testid="category-gamepasses"
              >
                <div className="w-16 h-16 bg-gradient-to-br from-blue-500 to-cyan-500 rounded-lg flex items-center justify-center mb-4 group-hover:scale-110 transition-transform">
                  <i className="fas fa-gamepad text-white text-2xl"></i>
                </div>
                <h3 className="text-xl font-bold text-white mb-2">Gamepasses</h3>
                <p className="text-gray-400 text-sm mb-4">Premium features and permanent upgrades</p>
                <div className="flex items-center justify-between">
                  <span className="text-blue-400 font-medium">{itemTypeCounts.gamepasses} gamepasses</span>
                  <ArrowRight className="w-5 h-5 text-gray-400 group-hover:text-blue-400 transition-colors" />
                </div>
              </Link>
              <Link 
                href="/fruits-values"
                className="group bg-dark-800/50 border border-dark-600 rounded-xl p-6 hover:border-gray-500 transition-all duration-300 hover:scale-105"
                data-testid="category-limiteds"
              >
                <div className="w-16 h-16 bg-gradient-to-br from-purple-500 to-pink-500 rounded-lg flex items-center justify-center mb-4 group-hover:scale-110 transition-transform">
                  <i className="fas fa-crown text-white text-2xl"></i>
                </div>
                <h3 className="text-xl font-bold text-white mb-2">Limiteds</h3>
                <p className="text-gray-400 text-sm mb-4">Exclusive and rare collectible items</p>
                <div className="flex items-center justify-between">
                  <span className="text-purple-400 font-medium">{itemTypeCounts.limiteds} limiteds</span>
                  <ArrowRight className="w-5 h-5 text-gray-400 group-hover:text-purple-400 transition-colors" />
                </div>
              </Link>
            </div>
          </div>

          {/* Rarity Categories */}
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
                  <h3 className="text-xl font-bold text-white mb-2">{category.name} Items</h3>
                  <p className="text-gray-400 text-sm mb-4">{category.description}</p>
                  <div className="flex items-center justify-between">
                    <span className="text-purple-400 font-medium">{category.count} items</span>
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

          {/* All Items Display */}
          <div className="mb-16">
            <h2 className="text-3xl font-bold text-white mb-8 text-center">All Items</h2>
            <div className="grid md:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-4">
              {Array.isArray(allItems) && allItems.map((item: any) => (
                <Link
                  key={item.slug}
                  href={`/fruit/${item.slug}`}
                  className="bg-dark-800/50 border border-dark-600 rounded-lg p-4 hover:border-gray-500 transition-all duration-300 group"
                  data-testid={`item-${item.slug}`}
                >
                  <div className="flex items-center justify-between mb-3">
                    <div>
                      <h4 className="font-bold text-white group-hover:text-purple-400 transition-colors text-sm">
                        {item.name}
                      </h4>
                      <div className="flex items-center space-x-2 mt-1">
                        <span className={`text-xs px-2 py-1 rounded-full ${
                          item.rarity === 'legendary' ? 'bg-yellow-500/20 text-yellow-400' :
                          item.rarity === 'mythical' ? 'bg-purple-500/20 text-purple-400' :
                          item.rarity === 'rare' ? 'bg-blue-500/20 text-blue-400' :
                          'bg-green-500/20 text-green-400'
                        }`}>
                          {item.rarity}
                        </span>
                        <span className={`text-xs px-2 py-1 rounded-full ${
                          item.category === 'fruits' ? 'bg-green-500/20 text-green-400' :
                          item.category === 'gamepasses' ? 'bg-blue-500/20 text-blue-400' :
                          'bg-purple-500/20 text-purple-400'
                        }`}>
                          {item.category}
                        </span>
                      </div>
                    </div>
                    <div className="text-right">
                      <div className="font-bold text-white text-sm">{item.value}</div>
                      <div className={`text-xs flex items-center space-x-1 ${
                        item.trend === 'overpaid' ? 'text-red-400' :
                        item.trend === 'underpaid' ? 'text-green-400' :
                        'text-gray-400'
                      }`}>
                        {item.trend === 'overpaid' && <i className="fas fa-arrow-up"></i>}
                        {item.trend === 'underpaid' && <i className="fas fa-arrow-down"></i>}
                        {item.trend === 'stable' && <i className="fas fa-minus"></i>}
                        <span>{item.trend}</span>
                      </div>
                    </div>
                  </div>
                  <div className="flex items-center justify-between text-xs">
                    <div className="flex items-center space-x-1">
                      <Star className="w-3 h-3 text-yellow-400" />
                      <span className="text-gray-400">{item.demand}/10</span>
                    </div>
                    <span className="text-gray-500">Updated {item.lastUpdated}</span>
                  </div>
                </Link>
              ))}
            </div>
          </div>

          {/* Quick Stats */}
          <div className="bg-dark-800/30 border border-dark-600 rounded-xl p-8 text-center">
            <h3 className="text-2xl font-bold text-white mb-4">Trading Platform Stats</h3>
            <div className="grid md:grid-cols-4 gap-8">
              <div>
                <div className="text-3xl font-bold text-green-400 mb-2">{itemTypeCounts.fruits}</div>
                <div className="text-gray-400">Fruits</div>
              </div>
              <div>
                <div className="text-3xl font-bold text-blue-400 mb-2">{itemTypeCounts.gamepasses}</div>
                <div className="text-gray-400">Gamepasses</div>
              </div>
              <div>
                <div className="text-3xl font-bold text-purple-400 mb-2">{itemTypeCounts.limiteds}</div>
                <div className="text-gray-400">Limiteds</div>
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