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
          {/* Trade Comparison Interface - Similar to reference layout */}
          <div className="grid lg:grid-cols-5 gap-6 mb-8">
            {/* Your Offer - Left Side */}
            <div className="lg:col-span-2">
              <div className="bg-gaming-green/10 rounded-xl p-4 border border-gaming-green/20">
                <h3 className="text-lg font-bold text-gaming-green mb-4 text-center">
                  You
                </h3>
                
                {/* Your Offer Summary - Top */}
                <div className="bg-dark-700 rounded-lg p-4 mb-4 text-center">
                  <div className="text-sm text-gray-400 mb-1">Value</div>
                  <div className="text-2xl font-bold text-gaming-green" data-testid="your-total-value">
                    {formatValue(yourTotalValue.toString())}
                  </div>
                  <div className="text-sm text-gray-400 mt-2">Demand: {yourAvgDemand.toFixed(1)}/10</div>
                </div>

                {/* Add Item Section */}
                <div className="mb-4">
                  <SearchInput 
                    onItemSelect={addItemToYourOffer}
                    placeholder="Add Item"
                    testId="search-your-offer"
                  />
                </div>

                {/* Selected Items Display */}
                <div className="space-y-2 max-h-64 overflow-y-auto">
                  {yourItems.map((item) => (
                    <div key={item.id} className="bg-dark-600 rounded-lg p-3 flex items-center justify-between"
                         data-testid={`your-item-${item.id}`}>
                      <div className="flex items-center space-x-3">
                        <img src={item.imageUrl} alt={item.name} className="w-10 h-10 rounded-lg" />
                        <div className="flex-1 min-w-0">
                          <h4 className="font-semibold text-sm truncate">{item.name}</h4>
                          <p className="text-xs text-gray-400">{item.value}</p>
                        </div>
                      </div>
                      <button 
                        className="text-red-400 hover:text-red-300 text-sm ml-2"
                        onClick={() => removeItemFromYourOffer(item.id)}
                        data-testid={`remove-your-item-${item.id}`}
                      >
                        <i className="fas fa-times"></i>
                      </button>
                    </div>
                  ))}

                  {yourItems.length === 0 && (
                    <div className="text-center py-8 text-gray-500">
                      <p className="text-sm">No items added</p>
                    </div>
                  )}
                </div>
              </div>
            </div>

            {/* VS/Comparison Section - Center */}
            <div className="lg:col-span-1 flex flex-col items-center justify-center">
              <div className="bg-dark-700 rounded-lg p-4 text-center w-full">
                <div className="text-4xl font-bold mb-2">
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
                <div className="text-xs text-gray-400 mb-4">
                  {calculation ? (
                    calculation.fairnessRating === 'w' ? 'Win' :
                    calculation.fairnessRating === 'f' ? 'Fair' : 'Loss'
                  ) : 'Neutral'}
                </div>
                
                {/* Calculate Button */}
                <Button 
                  onClick={calculateTrade}
                  disabled={calculateTradeMutation.isPending}
                  data-testid="calculate-trade"
                  className="w-full mb-2"
                  size="sm"
                >
                  {calculateTradeMutation.isPending ? 'Calculating...' : 'Calculate'}
                </Button>
                
                {/* Reset Button */}
                <Button 
                  variant="outline"
                  size="sm"
                  onClick={resetCalculator}
                  data-testid="reset-calculator"
                  className="w-full"
                >
                  Reset
                </Button>
              </div>
            </div>

            {/* Their Offer - Right Side */}
            <div className="lg:col-span-2">

              <div className="bg-gaming-red/10 rounded-xl p-4 border border-gaming-red/20">
                <h3 className="text-lg font-bold text-gaming-red mb-4 text-center">
                  Them
                </h3>
                
                {/* Their Offer Summary - Top */}
                <div className="bg-dark-700 rounded-lg p-4 mb-4 text-center">
                  <div className="text-sm text-gray-400 mb-1">Value</div>
                  <div className="text-2xl font-bold text-gaming-red" data-testid="their-total-value">
                    {formatValue(theirTotalValue.toString())}
                  </div>
                  <div className="text-sm text-gray-400 mt-2">Demand: {theirAvgDemand.toFixed(1)}/10</div>
                </div>

                {/* Add Item Section */}
                <div className="mb-4">
                  <SearchInput 
                    onItemSelect={addItemToTheirOffer}
                    placeholder="Add Item"
                    testId="search-their-offer"
                  />
                </div>

                {/* Selected Items Display */}
                <div className="space-y-2 max-h-64 overflow-y-auto">
                  {theirItems.map((item) => (
                    <div key={item.id} className="bg-dark-600 rounded-lg p-3 flex items-center justify-between"
                         data-testid={`their-item-${item.id}`}>
                      <div className="flex items-center space-x-3">
                        <img src={item.imageUrl} alt={item.name} className="w-10 h-10 rounded-lg" />
                        <div className="flex-1 min-w-0">
                          <h4 className="font-semibold text-sm truncate">{item.name}</h4>
                          <p className="text-xs text-gray-400">{item.value}</p>
                        </div>
                      </div>
                      <button 
                        className="text-red-400 hover:text-red-300 text-sm ml-2"
                        onClick={() => removeItemFromTheirOffer(item.id)}
                        data-testid={`remove-their-item-${item.id}`}
                      >
                        <i className="fas fa-times"></i>
                      </button>
                    </div>
                  ))}

                  {theirItems.length === 0 && (
                    <div className="text-center py-8 text-gray-500">
                      <p className="text-sm">No items added</p>
                    </div>
                  )}
                </div>
              </div>
            </div>
          </div>

          {/* Additional Trade Info - Bottom Section */}
          {(yourItems.length > 0 || theirItems.length > 0) && (
            <div className="bg-dark-700 rounded-xl p-4 mt-6">
              <div className="grid md:grid-cols-3 gap-4 text-center">
                <div>
                  <div className="text-sm text-gray-400 mb-1">Your Offer</div>
                  <div className="text-lg font-mono font-bold text-gaming-green">
                    {formatValue(yourTotalValue.toString())}
                  </div>
                  <div className="text-xs text-gray-500">Demand: {yourAvgDemand.toFixed(1)}/10</div>
                </div>
                
                <div className="flex items-center justify-center">
                  <div className="text-2xl font-bold">VS</div>
                </div>
                
                <div>
                  <div className="text-sm text-gray-400 mb-1">Their Offer</div>
                  <div className="text-lg font-mono font-bold text-gaming-red">
                    {formatValue(theirTotalValue.toString())}
                  </div>
                  <div className="text-xs text-gray-500">Demand: {theirAvgDemand.toFixed(1)}/10</div>
                </div>
              </div>
            </div>
          )}
        </div>
      </div>
    </section>
  );
}
