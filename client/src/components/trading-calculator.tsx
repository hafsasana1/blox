import { useState } from "react";
import { useQuery, useMutation } from "@tanstack/react-query";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import SearchInput from "@/components/ui/search-input";
import DemandMeter from "@/components/ui/demand-meter";
import { useToast } from "@/hooks/use-toast";
import type { Item } from "@shared/schema";

interface TradeCalculation {
  yourTotalValue: number;
  theirTotalValue: number;
  yourAvgDemand: number;
  theirAvgDemand: number;
  valueDifference: number;
  valueDifferencePercent: number;
  fairnessRating: 'w' | 'f' | 'l';
  recommendation: 'accept' | 'consider' | 'decline';
}

export default function TradingCalculator() {
  const [yourItems, setYourItems] = useState<Item[]>([]);
  const [theirItems, setTheirItems] = useState<Item[]>([]);
  const { toast } = useToast();

  const calculateTradeMutation = useMutation({
    mutationFn: async ({ yourItems, theirItems }: { yourItems: string[], theirItems: string[] }) => {
      const response = await fetch('/api/calculate-trade', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ yourItems, theirItems })
      });
      if (!response.ok) throw new Error('Failed to calculate trade');
      return response.json() as Promise<TradeCalculation>;
    }
  });

  const addItemToYourOffer = (item: Item) => {
    if (!yourItems.find(i => i.id === item.id)) {
      setYourItems([...yourItems, item]);
    }
  };

  const addItemToTheirOffer = (item: Item) => {
    if (!theirItems.find(i => i.id === item.id)) {
      setTheirItems([...theirItems, item]);
    }
  };

  const removeItemFromYourOffer = (itemId: string) => {
    setYourItems(yourItems.filter(item => item.id !== itemId));
  };

  const removeItemFromTheirOffer = (itemId: string) => {
    setTheirItems(theirItems.filter(item => item.id !== itemId));
  };

  const resetCalculator = () => {
    setYourItems([]);
    setTheirItems([]);
  };

  const calculateTrade = () => {
    if (yourItems.length === 0 && theirItems.length === 0) {
      toast({
        title: "No items to calculate",
        description: "Please add items to both offers to calculate trade fairness.",
        variant: "destructive"
      });
      return;
    }

    calculateTradeMutation.mutate({
      yourItems: yourItems.map(item => item.id),
      theirItems: theirItems.map(item => item.id)
    });
  };

  const formatValue = (value: string) => {
    const num = parseFloat(value);
    if (num >= 1000000000) return `${(num / 1000000000).toFixed(1)}B`;
    if (num >= 1000000) return `${(num / 1000000).toFixed(1)}M`;
    if (num >= 1000) return `${(num / 1000).toFixed(1)}K`;
    return num.toString();
  };

  const yourTotalValue = yourItems.reduce((sum, item) => sum + parseFloat(item.numericValue), 0);
  const theirTotalValue = theirItems.reduce((sum, item) => sum + parseFloat(item.numericValue), 0);
  const yourAvgDemand = yourItems.length > 0 ? yourItems.reduce((sum, item) => sum + item.demand, 0) / yourItems.length : 0;
  const theirAvgDemand = theirItems.length > 0 ? theirItems.reduce((sum, item) => sum + item.demand, 0) / theirItems.length : 0;

  const calculation = calculateTradeMutation.data;

  return (
    <section id="calculator" className="mb-16">
      <div className="bg-dark-800 rounded-2xl border border-dark-700 overflow-hidden">
        {/* Calculator Header */}
        <div className="bg-gradient-to-r from-gaming-purple/20 to-gaming-blue/20 p-6 border-b border-dark-700">
          <h2 className="text-2xl font-bold text-center">
            <i className="fas fa-balance-scale mr-3 text-gaming-blue"></i>
            Trade Calculator
          </h2>
          <p className="text-center text-gray-400 mt-2">Compare your offers and get fair trade recommendations</p>
        </div>

        <div className="p-6">
          {/* Trade Comparison Interface */}
          <div className="grid md:grid-cols-2 gap-8 mb-8">
            {/* Your Offer */}
            <div className="space-y-4">
              <div className="bg-gaming-green/10 rounded-xl p-6 border border-gaming-green/20">
                <h3 className="text-xl font-bold text-gaming-green mb-4 flex items-center">
                  <i className="fas fa-user mr-2"></i>
                  Your Offer
                </h3>
                
                {/* Add Item Section */}
                <div className="bg-dark-700 rounded-lg p-4 mb-4">
                  <SearchInput 
                    onItemSelect={addItemToYourOffer}
                    placeholder="Search items for your offer..."
                    testId="search-your-offer"
                  />
                  <div className="text-sm text-gray-400 mt-2">
                    <i className="fas fa-lightbulb mr-1"></i>
                    Type to search fruits, gamepasses, or limiteds
                  </div>
                </div>

                {/* Selected Items Display */}
                <div className="space-y-3">
                  {yourItems.map((item) => (
                    <div key={item.id} className="bg-dark-600 rounded-lg p-3 flex items-center justify-between"
                         data-testid={`your-item-${item.id}`}>
                      <div className="flex items-center space-x-3">
                        <img src={item.imageUrl} alt={item.name} className="w-12 h-12 rounded-lg" />
                        <div>
                          <h4 className="font-semibold">{item.name}</h4>
                          <p className="text-sm text-gray-400 capitalize">{item.rarity} • {item.type || item.category}</p>
                        </div>
                      </div>
                      <div className="text-right">
                        <p className="font-mono font-bold text-gaming-green">{item.value}</p>
                        <button 
                          className="text-red-400 hover:text-red-300 text-sm"
                          onClick={() => removeItemFromYourOffer(item.id)}
                          data-testid={`remove-your-item-${item.id}`}
                        >
                          <i className="fas fa-trash"></i>
                        </button>
                      </div>
                    </div>
                  ))}

                  {yourItems.length === 0 && (
                    <div className="text-center py-8 text-gray-500">
                      <i className="fas fa-inbox text-4xl mb-3 opacity-50"></i>
                      <p>No items added yet</p>
                      <p className="text-sm">Search and add items to your offer</p>
                    </div>
                  )}
                </div>

                {/* Your Offer Summary */}
                <div className="mt-4 p-4 bg-dark-700 rounded-lg">
                  <div className="flex justify-between items-center mb-2">
                    <span className="text-gray-400">Total Value:</span>
                    <span className="font-mono font-bold text-gaming-green text-lg" data-testid="your-total-value">
                      {formatValue(yourTotalValue.toString())}
                    </span>
                  </div>
                  <div className="flex justify-between items-center">
                    <span className="text-gray-400">Average Demand:</span>
                    <div className="flex items-center space-x-2">
                      <DemandMeter demand={Math.round(yourAvgDemand)} />
                      <span className="font-mono text-sm" data-testid="your-avg-demand">
                        {yourAvgDemand.toFixed(1)}/10
                      </span>
                    </div>
                  </div>
                </div>
              </div>
            </div>

            {/* Their Offer */}
            <div className="space-y-4">
              <div className="bg-gaming-red/10 rounded-xl p-6 border border-gaming-red/20">
                <h3 className="text-xl font-bold text-gaming-red mb-4 flex items-center">
                  <i className="fas fa-users mr-2"></i>
                  Their Offer
                </h3>
                
                {/* Add Item Section */}
                <div className="bg-dark-700 rounded-lg p-4 mb-4">
                  <SearchInput 
                    onItemSelect={addItemToTheirOffer}
                    placeholder="Search items for their offer..."
                    testId="search-their-offer"
                  />
                </div>

                {/* Selected Items Display */}
                <div className="space-y-3">
                  {theirItems.map((item) => (
                    <div key={item.id} className="bg-dark-600 rounded-lg p-3 flex items-center justify-between"
                         data-testid={`their-item-${item.id}`}>
                      <div className="flex items-center space-x-3">
                        <img src={item.imageUrl} alt={item.name} className="w-12 h-12 rounded-lg" />
                        <div>
                          <h4 className="font-semibold">{item.name}</h4>
                          <p className="text-sm text-gray-400 capitalize">{item.rarity} • {item.type || item.category}</p>
                        </div>
                      </div>
                      <div className="text-right">
                        <p className="font-mono font-bold text-gaming-red">{item.value}</p>
                        <button 
                          className="text-red-400 hover:text-red-300 text-sm"
                          onClick={() => removeItemFromTheirOffer(item.id)}
                          data-testid={`remove-their-item-${item.id}`}
                        >
                          <i className="fas fa-trash"></i>
                        </button>
                      </div>
                    </div>
                  ))}

                  {theirItems.length === 0 && (
                    <div className="text-center py-8 text-gray-500">
                      <i className="fas fa-inbox text-4xl mb-3 opacity-50"></i>
                      <p>No items added yet</p>
                      <p className="text-sm">Search and add items to their offer</p>
                    </div>
                  )}
                </div>

                {/* Their Offer Summary */}
                <div className="mt-4 p-4 bg-dark-700 rounded-lg">
                  <div className="flex justify-between items-center mb-2">
                    <span className="text-gray-400">Total Value:</span>
                    <span className="font-mono font-bold text-gaming-red text-lg" data-testid="their-total-value">
                      {formatValue(theirTotalValue.toString())}
                    </span>
                  </div>
                  <div className="flex justify-between items-center">
                    <span className="text-gray-400">Average Demand:</span>
                    <div className="flex items-center space-x-2">
                      <DemandMeter demand={Math.round(theirAvgDemand)} />
                      <span className="font-mono text-sm" data-testid="their-avg-demand">
                        {theirAvgDemand.toFixed(1)}/10
                      </span>
                    </div>
                  </div>
                </div>
              </div>
            </div>
          </div>

          {/* Trade Analysis */}
          <div className="bg-gradient-to-r from-gaming-purple/10 to-gaming-blue/10 rounded-xl p-6 border border-gaming-purple/20">
            <h3 className="text-xl font-bold text-center mb-6 flex items-center justify-center">
              <i className="fas fa-chart-line mr-2 text-gaming-blue"></i>
              Trade Analysis
            </h3>

            {/* Comparison Results */}
            <div className="grid md:grid-cols-3 gap-6">
              {/* Value Difference */}
              <div className="text-center">
                <div className="bg-dark-700 rounded-lg p-4">
                  <h4 className="text-sm text-gray-400 mb-2">Value Difference</h4>
                  <div className="text-2xl font-mono font-bold text-gaming-green" data-testid="value-difference">
                    {calculation ? 
                      `${calculation.valueDifference >= 0 ? '+' : ''}${formatValue(Math.abs(calculation.valueDifference).toString())}` :
                      `${yourTotalValue - theirTotalValue >= 0 ? '+' : ''}${formatValue(Math.abs(yourTotalValue - theirTotalValue).toString())}`
                    }
                  </div>
                  <p className="text-xs text-gray-500 mt-1">
                    {(yourTotalValue - theirTotalValue) > 0 ? "You're giving more" : 
                     (yourTotalValue - theirTotalValue) < 0 ? "You're getting more" : "Equal values"}
                  </p>
                </div>
              </div>

              {/* Fairness Rating */}
              <div className="text-center">
                <div className="bg-dark-700 rounded-lg p-4">
                  <h4 className="text-sm text-gray-400 mb-2">Trade Fairness</h4>
                  <div className="text-2xl font-bold" data-testid="fairness-rating">
                    {calculation ? (
                      <span className={
                        calculation.fairnessRating === 'w' ? 'text-gaming-green' :
                        calculation.fairnessRating === 'f' ? 'text-gaming-blue' : 'text-gaming-red'
                      }>
                        {calculation.fairnessRating.toUpperCase()}
                      </span>
                    ) : (
                      <span className="text-gray-400">-</span>
                    )}
                  </div>
                  <p className="text-xs text-gray-500 mt-1">
                    {calculation ? (
                      calculation.fairnessRating === 'w' ? 'Win for you' :
                      calculation.fairnessRating === 'f' ? 'Fair trade' : 'Loss for you'
                    ) : 'Calculate to see'}
                  </p>
                </div>
              </div>

              {/* Recommendation */}
              <div className="text-center">
                <div className="bg-dark-700 rounded-lg p-4">
                  <h4 className="text-sm text-gray-400 mb-2">Recommendation</h4>
                  <div className="text-2xl font-bold" data-testid="recommendation">
                    {calculation ? (
                      calculation.recommendation === 'accept' ? 
                        <i className="fas fa-check-circle text-gaming-green"></i> :
                      calculation.recommendation === 'consider' ?
                        <i className="fas fa-question-circle text-gaming-orange"></i> :
                        <i className="fas fa-times-circle text-gaming-red"></i>
                    ) : (
                      <i className="fas fa-minus-circle text-gray-400"></i>
                    )}
                  </div>
                  <p className="text-xs text-gray-500 mt-1 capitalize">
                    {calculation ? calculation.recommendation : 'Calculate first'}
                  </p>
                </div>
              </div>
            </div>

            {/* Action Buttons */}
            <div className="flex justify-center space-x-4 mt-6">
              <Button 
                variant="destructive"
                onClick={resetCalculator}
                data-testid="reset-calculator"
              >
                <i className="fas fa-redo mr-2"></i>
                Reset Calculator
              </Button>
              <Button 
                onClick={calculateTrade}
                disabled={calculateTradeMutation.isPending}
                data-testid="calculate-trade"
              >
                <i className="fas fa-calculator mr-2"></i>
                {calculateTradeMutation.isPending ? 'Calculating...' : 'Calculate Trade'}
              </Button>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
