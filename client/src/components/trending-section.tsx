import { useQuery } from "@tanstack/react-query";
import type { Item } from "@shared/schema";

export default function TrendingSection() {
  const { data: trendingItems = [] } = useQuery<Item[]>({
    queryKey: ['/api/trending'],
    enabled: true
  });

  const risingItems = trendingItems.filter((item: Item) => item.trend === 'overpaid' || item.trend === 'soon');
  const highDemandItems = trendingItems.filter((item: Item) => item.demand >= 8).slice(0, 3);

  return (
    <section id="trends" className="mb-16">
      <div className="bg-dark-800 rounded-2xl border border-dark-700 overflow-hidden">
        <div className="bg-gradient-to-r from-gaming-orange/20 to-gaming-red/20 p-6 border-b border-dark-700">
          <h2 className="text-2xl font-bold text-center">
            <i className="fas fa-fire mr-3 text-gaming-orange"></i>
            Trending & Market Analysis
          </h2>
          <p className="text-center text-gray-400 mt-2">Real-time market trends and value predictions</p>
        </div>

        <div className="p-6">
          <div className="grid md:grid-cols-3 gap-6">
            {/* Rising Values */}
            <div className="bg-gaming-green/10 rounded-xl p-6 border border-gaming-green/20">
              <h3 className="text-lg font-bold text-gaming-green mb-4 flex items-center">
                <i className="fas fa-arrow-up mr-2"></i>
                Rising Values
              </h3>
              <div className="space-y-3" data-testid="rising-values">
                {risingItems.slice(0, 3).map((item: Item) => (
                  <div key={item.id} className="flex items-center justify-between">
                    <span className="text-white">{item.name}</span>
                    <span className="text-gaming-green font-mono">
                      {item.trend === 'soon' ? 'SOON' : '📈'}
                    </span>
                  </div>
                ))}
                {risingItems.length === 0 && (
                  <p className="text-gray-400 text-sm">No rising items currently</p>
                )}
              </div>
            </div>

            {/* High Demand */}
            <div className="bg-gaming-blue/10 rounded-xl p-6 border border-gaming-blue/20">
              <h3 className="text-lg font-bold text-gaming-blue mb-4 flex items-center">
                <i className="fas fa-fire mr-2"></i>
                High Demand
              </h3>
              <div className="space-y-3" data-testid="high-demand">
                {highDemandItems.map((item: Item) => (
                  <div key={item.id} className="flex items-center justify-between">
                    <span className="text-white">{item.name}</span>
                    <span className="text-gaming-blue font-mono">{item.demand}/10</span>
                  </div>
                ))}
                {highDemandItems.length === 0 && (
                  <p className="text-gray-400 text-sm">No high demand items currently</p>
                )}
              </div>
            </div>

            {/* Market Alerts */}
            <div className="bg-gaming-orange/10 rounded-xl p-6 border border-gaming-orange/20">
              <h3 className="text-lg font-bold text-gaming-orange mb-4 flex items-center">
                <i className="fas fa-exclamation-triangle mr-2"></i>
                Market Alerts
              </h3>
              <div className="space-y-3" data-testid="market-alerts">
                {trendingItems.some((item: Item) => item.trend === 'soon') && (
                  <div className="text-sm">
                    <p className="text-white font-medium">Update Coming Soon</p>
                    <p className="text-gray-400">Some values may change</p>
                  </div>
                )}
                {trendingItems.some((item: Item) => item.category === 'fruits' && parseFloat(item.numericValue) > 1000000000) && (
                  <div className="text-sm">
                    <p className="text-white font-medium">High-Value Fruits Active</p>
                    <p className="text-gray-400">Trade with caution</p>
                  </div>
                )}
                {!trendingItems.some((item: Item) => item.trend === 'soon') && (
                  <div className="text-sm">
                    <p className="text-white font-medium">Market Stable</p>
                    <p className="text-gray-400">No major alerts currently</p>
                  </div>
                )}
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
