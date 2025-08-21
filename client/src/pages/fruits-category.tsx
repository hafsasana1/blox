import { useQuery } from "@tanstack/react-query";
import { useParams, Link } from "wouter";
import { Helmet } from "react-helmet-async";
import { ArrowLeft, TrendingUp, Star, ArrowRight } from "lucide-react";

export default function FruitsCategory() {
  const { category } = useParams<{ category: string }>();
  
  const { data: allItems, isLoading } = useQuery({
    queryKey: [`/api/items`],
  });

  const filteredItems = Array.isArray(allItems) ? allItems.filter((item: any) => item.rarity === category) : [];

  const categoryInfo = {
    legendary: {
      title: "Legendary Items",
      description: "The most powerful and sought-after items in Blox Fruits",
      color: "from-yellow-500 to-orange-500",
      icon: "fas fa-crown"
    },
    mythical: {
      title: "Mythical Items", 
      description: "Extremely rare items with unique and powerful abilities",
      color: "from-purple-500 to-pink-500",
      icon: "fas fa-gem"
    },
    rare: {
      title: "Rare Items",
      description: "Valuable items with strong capabilities for advanced players",
      color: "from-blue-500 to-cyan-500",
      icon: "fas fa-star"
    },
    common: {
      title: "Common Items",
      description: "Accessible items perfect for beginners and casual players",
      color: "from-green-500 to-teal-500", 
      icon: "fas fa-seedling"
    }
  };

  const currentCategory = categoryInfo[category as keyof typeof categoryInfo];

  if (!currentCategory) {
    return <div>Category not found</div>;
  }

  return (
    <>
      <Helmet>
        <title>{currentCategory.title} Values - Blox Fruits Price Guide | BloxCalc</title>
        <meta name="description" content={`Complete ${currentCategory.title.toLowerCase()} value guide with real-time prices, trends, and trading tips. ${currentCategory.description}`} />
        <meta property="og:title" content={`${currentCategory.title} Values - Blox Fruits Price Guide`} />
        <meta property="og:description" content={currentCategory.description} />
      </Helmet>

      <div className="min-h-screen bg-gradient-to-b from-dark-900 to-dark-800">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-12">
          {/* Breadcrumb */}
          <div className="flex items-center space-x-2 text-sm text-gray-400 mb-8">
            <Link href="/fruits-values" className="hover:text-purple-400 transition-colors" data-testid="breadcrumb-fruits-values">
              Item Values
            </Link>
            <ArrowRight className="w-4 h-4" />
            <span className="text-white">{currentCategory.title}</span>
          </div>

          {/* Back Button */}
          <Link 
            href="/fruits-values"
            className="inline-flex items-center space-x-2 text-gray-400 hover:text-white transition-colors mb-8"
            data-testid="back-button"
          >
            <ArrowLeft className="w-4 h-4" />
            <span>Back to All Categories</span>
          </Link>

          {/* Category Header */}
          <div className="text-center mb-16">
            <div className={`w-20 h-20 bg-gradient-to-br ${currentCategory.color} rounded-2xl flex items-center justify-center mx-auto mb-6`}>
              <i className={`${currentCategory.icon} text-white text-3xl`}></i>
            </div>
            <h1 className="text-4xl md:text-6xl font-bold bg-gradient-to-r from-purple-400 via-blue-400 to-teal-400 bg-clip-text text-transparent mb-6">
              {currentCategory.title}
            </h1>
            <p className="text-xl text-gray-300 max-w-3xl mx-auto mb-8">
              {currentCategory.description}
            </p>
            <div className="flex flex-wrap justify-center gap-4">
              <Link 
                href="/" 
                className="bg-purple-600 hover:bg-purple-700 text-white px-6 py-3 rounded-lg font-medium transition-colors flex items-center space-x-2"
                data-testid="cta-calculator"
              >
                <i className="fas fa-calculator"></i>
                <span>Calculate Trade</span>
              </Link>
            </div>
          </div>

          {/* Items Grid */}
          {isLoading ? (
            <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-6">
              {[...Array(6)].map((_, i) => (
                <div key={i} className="bg-dark-800/50 border border-dark-600 rounded-xl p-6 animate-pulse">
                  <div className="h-6 bg-gray-700 rounded mb-4"></div>
                  <div className="h-4 bg-gray-700 rounded mb-2"></div>
                  <div className="h-4 bg-gray-700 rounded w-2/3"></div>
                </div>
              ))}
            </div>
          ) : filteredItems.length > 0 ? (
            <>
              <div className="mb-8">
                <h2 className="text-2xl font-bold text-white mb-4">
                  {filteredItems.length} {currentCategory.title} Available
                </h2>
              </div>
              
              <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-6 mb-16">
                {filteredItems.map((item: any) => (
                  <Link
                    key={item.slug}
                    href={`/fruit/${item.slug}`}
                    className="bg-dark-800/50 border border-dark-600 rounded-xl p-6 hover:border-gray-500 transition-all duration-300 group hover:scale-105"
                    data-testid={`item-${item.slug}`}
                  >
                    <div className="flex items-start justify-between mb-4">
                      <div>
                        <h3 className="text-xl font-bold text-white group-hover:text-purple-400 transition-colors mb-2">
                          {item.name}
                        </h3>
                        <div className="flex items-center space-x-2">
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
                        <div className="text-lg font-bold text-white">{item.value}</div>
                        <div className={`text-sm flex items-center space-x-1 ${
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
                    
                    <div className="space-y-3">
                      <div className="flex items-center justify-between">
                        <div className="flex items-center space-x-2">
                          <Star className="w-4 h-4 text-yellow-400" />
                          <span className="text-sm text-gray-400">Demand: {item.demand}/10</span>
                        </div>
                        <div className="flex items-center space-x-1 text-purple-400">
                          <span className="text-sm">View Details</span>
                          <ArrowRight className="w-4 h-4" />
                        </div>
                      </div>
                      
                      <div className="flex items-center justify-between text-sm">
                        <span className="text-gray-400">Price:</span>
                        <span className="text-white font-medium">{item.beliPrice || item.price || 'N/A'}</span>
                      </div>
                      
                      <div className="text-xs text-gray-500">
                        Updated {item.lastUpdated}
                      </div>
                    </div>
                  </Link>
                ))}
              </div>
            </>
          ) : (
            <div className="text-center py-16">
              <div className="text-6xl text-gray-600 mb-4">🔍</div>
              <h3 className="text-xl font-bold text-white mb-2">No Items Found</h3>
              <p className="text-gray-400">No {category} items are available at the moment.</p>
            </div>
          )}

          {/* Trading Tips */}
          <div className="bg-dark-800/30 border border-dark-600 rounded-xl p-8">
            <h3 className="text-2xl font-bold text-white mb-6 flex items-center space-x-2">
              <TrendingUp className="w-6 h-6 text-purple-400" />
              <span>Trading Tips for {currentCategory.title}</span>
            </h3>
            <div className="grid md:grid-cols-2 gap-6">
              <div>
                <h4 className="font-semibold text-white mb-2">Value Insights</h4>
                <ul className="text-gray-400 text-sm space-y-1">
                  {category === 'legendary' && (
                    <>
                      <li>• Always check current trends before trading</li>
                      <li>• High demand fruits often overpay in trades</li>
                      <li>• Perfect for major trade upgrades</li>
                    </>
                  )}
                  {category === 'mythical' && (
                    <>
                      <li>• Extremely valuable for collectors</li>
                      <li>• Watch for sudden value spikes</li>
                      <li>• Great for completing fruit sets</li>
                    </>
                  )}
                  {category === 'rare' && (
                    <>
                      <li>• Good balance of value and availability</li>
                      <li>• Popular for mid-tier trading</li>
                      <li>• Reliable long-term holds</li>
                    </>
                  )}
                  {category === 'common' && (
                    <>
                      <li>• Great for beginners to start trading</li>
                      <li>• Use in bulk for higher-value trades</li>
                      <li>• Low risk trading options</li>
                    </>
                  )}
                </ul>
              </div>
              <div>
                <h4 className="font-semibold text-white mb-2">Trading Strategies</h4>
                <ul className="text-gray-400 text-sm space-y-1">
                  <li>• Use our calculator for accurate comparisons</li>
                  <li>• Check demand levels before offers</li>
                  <li>• Monitor trends for optimal timing</li>
                  <li>• Consider permanent vs normal variants</li>
                </ul>
              </div>
            </div>
          </div>
        </div>
      </div>
    </>
  );
}