import { useQuery } from "@tanstack/react-query";
import { useParams, Link } from "wouter";
import { Helmet } from "react-helmet-async";
import { ArrowLeft, TrendingUp, Star, Calculator, ExternalLink } from "lucide-react";

export default function IndividualFruit() {
  const { slug } = useParams<{ slug: string }>();
  
  const { data: items } = useQuery({
    queryKey: ["/api/items"],
  });

  const fruit = Array.isArray(items) ? items.find((item: any) => item.slug === slug) : null;

  if (!fruit) {
    return (
      <div className="min-h-screen bg-dark-900 flex items-center justify-center">
        <div className="text-center">
          <div className="text-6xl text-gray-600 mb-4">🔍</div>
          <h1 className="text-2xl font-bold text-white mb-2">Fruit Not Found</h1>
          <p className="text-gray-400 mb-6">The fruit you're looking for doesn't exist.</p>
          <Link href="/fruits-values" className="bg-purple-600 hover:bg-purple-700 text-white px-6 py-3 rounded-lg transition-colors">
            Back to Fruits Values
          </Link>
        </div>
      </div>
    );
  }

  const relatedFruits = Array.isArray(items) ? items.filter((item: any) => 
    item.category === 'fruits' && 
    item.rarity === fruit.rarity && 
    item.slug !== fruit.slug
  ).slice(0, 3) : [];

  return (
    <>
      <Helmet>
        <title>{fruit.name} Value - Blox Fruits Price Guide | BloxCalc</title>
        <meta name="description" content={`Complete ${fruit.name} value guide with real-time price, trend analysis, and trading tips. Current value: ${fruit.value}, Demand: ${fruit.demand}/10`} />
        <meta property="og:title" content={`${fruit.name} Value - Blox Fruits Price Guide`} />
        <meta property="og:description" content={`Current value: ${fruit.value}, Demand: ${fruit.demand}/10. Get real-time ${fruit.name} trading insights.`} />
      </Helmet>

      <div className="min-h-screen bg-gradient-to-b from-dark-900 to-dark-800">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-12">
          {/* Breadcrumb */}
          <div className="flex items-center space-x-2 text-sm text-gray-400 mb-8">
            <Link href="/fruits-values" className="hover:text-purple-400 transition-colors">
              Fruits Values
            </Link>
            <span>/</span>
            <Link href={`/fruits-values/${fruit.rarity}`} className="hover:text-purple-400 transition-colors capitalize">
              {fruit.rarity}
            </Link>
            <span>/</span>
            <span className="text-white">{fruit.name}</span>
          </div>

          {/* Back Button */}
          <Link 
            href={`/fruits-values/${fruit.rarity}`}
            className="inline-flex items-center space-x-2 text-gray-400 hover:text-white transition-colors mb-8"
            data-testid="back-button"
          >
            <ArrowLeft className="w-4 h-4" />
            <span>Back to {fruit.rarity} Fruits</span>
          </Link>

          {/* Fruit Header */}
          <div className="grid lg:grid-cols-2 gap-12 mb-16">
            <div>
              <div className="flex items-center space-x-4 mb-6">
                <div className="w-16 h-16 bg-gradient-to-br from-purple-500 to-blue-600 rounded-xl flex items-center justify-center">
                  <i className="fas fa-apple-alt text-white text-2xl"></i>
                </div>
                <div>
                  <h1 className="text-4xl md:text-5xl font-bold text-white mb-2">{fruit.name}</h1>
                  <span className={`px-3 py-1 rounded-full text-sm font-medium ${
                    fruit.rarity === 'legendary' ? 'bg-yellow-500/20 text-yellow-400' :
                    fruit.rarity === 'mythical' ? 'bg-purple-500/20 text-purple-400' :
                    fruit.rarity === 'rare' ? 'bg-blue-500/20 text-blue-400' :
                    'bg-green-500/20 text-green-400'
                  }`}>
                    {fruit.rarity} {fruit.type && `• ${fruit.type}`}
                  </span>
                </div>
              </div>
              
              <p className="text-xl text-gray-300 mb-8">
                Complete value analysis and trading insights for {fruit.name} in Blox Fruits. 
                Make informed trading decisions with real-time market data.
              </p>

              <Link 
                href="/" 
                className="bg-purple-600 hover:bg-purple-700 text-white px-8 py-4 rounded-lg font-medium transition-colors inline-flex items-center space-x-2"
                data-testid="cta-calculator"
              >
                <Calculator className="w-5 h-5" />
                <span>Check this in Calculator</span>
              </Link>
            </div>

            {/* Value Chart */}
            <div className="bg-dark-800/50 border border-dark-600 rounded-xl p-8">
              <h2 className="text-2xl font-bold text-white mb-6">Current Market Value</h2>
              
              <div className="space-y-6">
                <div className="text-center">
                  <div className="text-4xl font-bold text-purple-400 mb-2">{fruit.value}</div>
                  <div className={`flex items-center justify-center space-x-2 ${
                    fruit.trend === 'overpaid' ? 'text-red-400' :
                    fruit.trend === 'underpaid' ? 'text-green-400' :
                    'text-gray-400'
                  }`}>
                    {fruit.trend === 'overpaid' && <i className="fas fa-arrow-up"></i>}
                    {fruit.trend === 'underpaid' && <i className="fas fa-arrow-down"></i>}
                    {fruit.trend === 'stable' && <i className="fas fa-minus"></i>}
                    <span className="capitalize font-medium">{fruit.trend}</span>
                  </div>
                </div>

                <div className="grid grid-cols-2 gap-4">
                  <div className="bg-dark-700/50 rounded-lg p-4 text-center">
                    <div className="text-sm text-gray-400 mb-1">Demand</div>
                    <div className="flex items-center justify-center space-x-1">
                      <Star className="w-4 h-4 text-yellow-400" />
                      <span className="font-bold text-white">{fruit.demand}/10</span>
                    </div>
                  </div>
                  <div className="bg-dark-700/50 rounded-lg p-4 text-center">
                    <div className="text-sm text-gray-400 mb-1">Beli Price</div>
                    <div className="font-bold text-white">{fruit.beliPrice || 'N/A'}</div>
                  </div>
                </div>

                <div className="border-t border-dark-600 pt-4">
                  <div className="text-sm text-gray-400 mb-2">Last Updated</div>
                  <div className="text-white font-medium">{fruit.lastUpdated}</div>
                </div>
              </div>
            </div>
          </div>

          {/* Trading Analysis */}
          <div className="grid lg:grid-cols-2 gap-8 mb-16">
            <div className="bg-dark-800/30 border border-dark-600 rounded-xl p-8">
              <h3 className="text-2xl font-bold text-white mb-6 flex items-center space-x-2">
                <TrendingUp className="w-6 h-6 text-green-400" />
                <span>Trading Insights</span>
              </h3>
              <div className="space-y-4">
                <div>
                  <h4 className="font-semibold text-white mb-2">Market Position</h4>
                  <p className="text-gray-400 text-sm">
                    {fruit.trend === 'overpaid' && "Currently trading above average value. Good time to trade away."}
                    {fruit.trend === 'underpaid' && "Trading below typical value. Consider holding or acquiring."}
                    {fruit.trend === 'stable' && "Maintaining steady value. Reliable for balanced trades."}
                  </p>
                </div>
                <div>
                  <h4 className="font-semibold text-white mb-2">Demand Analysis</h4>
                  <p className="text-gray-400 text-sm">
                    {fruit.demand >= 8 && "High demand fruit - expect to overpay slightly in trades."}
                    {fruit.demand >= 5 && fruit.demand < 8 && "Moderate demand - good for balanced trading."}
                    {fruit.demand < 5 && "Lower demand - may require adds to complete trades."}
                  </p>
                </div>
                <div>
                  <h4 className="font-semibold text-white mb-2">Trading Tips</h4>
                  <ul className="text-gray-400 text-sm space-y-1">
                    <li>• Use our calculator for accurate trade comparisons</li>
                    <li>• Consider permanent vs normal variants</li>
                    <li>• Check current trends before major trades</li>
                    <li>• Factor in demand when negotiating</li>
                  </ul>
                </div>
              </div>
            </div>

            <div className="bg-dark-800/30 border border-dark-600 rounded-xl p-8">
              <h3 className="text-2xl font-bold text-white mb-6">Quick Actions</h3>
              <div className="space-y-4">
                <Link 
                  href="/"
                  className="w-full bg-purple-600 hover:bg-purple-700 text-white px-6 py-4 rounded-lg font-medium transition-colors flex items-center justify-center space-x-2"
                  data-testid="quick-calculator"
                >
                  <Calculator className="w-5 h-5" />
                  <span>Calculate Trade Value</span>
                </Link>
                <Link 
                  href={`/fruits-values/${fruit.rarity}`}
                  className="w-full bg-dark-700 hover:bg-dark-600 text-white px-6 py-4 rounded-lg font-medium transition-colors flex items-center justify-center space-x-2"
                >
                  <TrendingUp className="w-5 h-5" />
                  <span>View {fruit.rarity} Fruits</span>
                </Link>
                <Link 
                  href="/fruits-values"
                  className="w-full bg-dark-700 hover:bg-dark-600 text-white px-6 py-4 rounded-lg font-medium transition-colors flex items-center justify-center space-x-2"
                >
                  <ExternalLink className="w-5 h-5" />
                  <span>Browse All Fruits</span>
                </Link>
              </div>
            </div>
          </div>

          {/* Related Fruits */}
          {relatedFruits.length > 0 && (
            <div>
              <h3 className="text-2xl font-bold text-white mb-8">Similar {fruit.rarity} Fruits</h3>
              <div className="grid md:grid-cols-3 gap-6">
                {relatedFruits.map((relatedFruit: any) => (
                  <Link
                    key={relatedFruit.slug}
                    href={`/fruit/${relatedFruit.slug}`}
                    className="bg-dark-800/50 border border-dark-600 rounded-xl p-6 hover:border-gray-500 transition-all duration-300 group"
                    data-testid={`related-fruit-${relatedFruit.slug}`}
                  >
                    <h4 className="text-lg font-bold text-white group-hover:text-purple-400 transition-colors mb-2">
                      {relatedFruit.name}
                    </h4>
                    <div className="flex items-center justify-between mb-4">
                      <span className="text-purple-400 font-medium">{relatedFruit.value}</span>
                      <div className="flex items-center space-x-1">
                        <Star className="w-4 h-4 text-yellow-400" />
                        <span className="text-sm text-gray-400">{relatedFruit.demand}/10</span>
                      </div>
                    </div>
                    <div className={`text-sm flex items-center space-x-1 ${
                      relatedFruit.trend === 'overpaid' ? 'text-red-400' :
                      relatedFruit.trend === 'underpaid' ? 'text-green-400' :
                      'text-gray-400'
                    }`}>
                      {relatedFruit.trend === 'overpaid' && <i className="fas fa-arrow-up"></i>}
                      {relatedFruit.trend === 'underpaid' && <i className="fas fa-arrow-down"></i>}
                      {relatedFruit.trend === 'stable' && <i className="fas fa-minus"></i>}
                      <span className="capitalize">{relatedFruit.trend}</span>
                    </div>
                  </Link>
                ))}
              </div>
            </div>
          )}
        </div>
      </div>
    </>
  );
}