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
  const [showYourSearch, setShowYourSearch] = useState(false);
  const [showTheirSearch, setShowTheirSearch] = useState(false);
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
      setShowYourSearch(false); // Close search after adding
    }
  };

  const addItemToTheirOffer = (item: Item) => {
    if (!theirItems.find(i => i.id === item.id)) {
      setTheirItems([...theirItems, item]);
      setShowTheirSearch(false); // Close search after adding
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
    setShowYourSearch(false);
    setShowTheirSearch(false);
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
      <div className="bg-dark-900/50 rounded-2xl border border-dark-700 overflow-hidden backdrop-blur-sm">
        {/* Calculator Header */}
        <div className="bg-gradient-to-r from-gaming-purple/20 to-gaming-blue/20 p-6 border-b border-dark-700">
          <h2 className="text-2xl font-bold text-center">
            <i className="fas fa-balance-scale mr-3 text-gaming-blue"></i>
            Trade Calculator
          </h2>
          <p className="text-center text-gray-400 mt-2">Compare your offers and get fair trade recommendations</p>
        </div>

        <div className="p-8">
          {/* Grid Layout - Two Sides */}
          <div className="grid lg:grid-cols-2 gap-12">
            
            {/* You Side - Purple Theme */}
            <div className="space-y-6">
              {/* You Header */}
              <div className="flex items-center justify-center space-x-2">
                <div className="w-3 h-3 bg-purple-500 rounded-full"></div>
                <h3 className="text-xl font-bold text-purple-400">You</h3>
              </div>

              {/* Stats Row */}
              <div className="grid grid-cols-3 gap-4">
                <div className="bg-dark-800 rounded-lg p-3 border border-purple-500/20">
                  <div className="flex items-center space-x-2 mb-1">
                    <div className="w-2 h-2 bg-purple-500 rounded-full"></div>
                    <span className="text-xs text-gray-400 uppercase">VALUE</span>
                  </div>
                  <div className="text-lg font-bold text-white" data-testid="your-total-value">
                    {yourTotalValue.toLocaleString()}
                  </div>
                </div>
                
                <div className="bg-dark-800 rounded-lg p-3 border border-yellow-500/20">
                  <div className="flex items-center space-x-2 mb-1">
                    <div className="w-2 h-2 bg-yellow-500 rounded-full"></div>
                    <span className="text-xs text-gray-400 uppercase">PRICE</span>
                  </div>
                  <div className="text-lg font-bold text-white">
                    {yourItems.reduce((sum, item) => sum + (parseInt(item.robuxPrice || "0") || 0), 0)}
                  </div>
                </div>
                
                <div className="bg-dark-800 rounded-lg p-3 border border-green-500/20">
                  <div className="flex items-center space-x-2 mb-1">
                    <div className="w-2 h-2 bg-green-500 rounded-full"></div>
                    <span className="text-xs text-gray-400 uppercase">DEMAND</span>
                  </div>
                  <div className="text-lg font-bold text-white">
                    {Math.round(yourAvgDemand)}/10
                  </div>
                </div>
              </div>

              {/* Item Grid */}
              <div className="grid grid-cols-4 gap-3">
                {/* Add Item Slot */}
                <div className="relative">
                  <button
                    onClick={() => setShowYourSearch(!showYourSearch)}
                    className="aspect-square bg-dark-700 border-2 border-dashed border-purple-500/50 rounded-lg flex flex-col items-center justify-center hover:border-purple-400/70 transition-colors cursor-pointer w-full"
                    data-testid="add-item-your-side"
                  >
                    <i className="fas fa-plus text-purple-400 text-xl mb-1"></i>
                    <span className="text-xs text-purple-400">Add Item</span>
                  </button>
                  {showYourSearch && (
                    <div className="absolute top-full left-0 w-64 mt-2 z-50 bg-dark-800 border border-dark-600 rounded-lg p-3">
                      <div className="flex items-center justify-between mb-2">
                        <span className="text-sm text-gray-400">Add to Your Side</span>
                        <button 
                          onClick={() => setShowYourSearch(false)}
                          className="text-gray-400 hover:text-white"
                        >
                          <i className="fas fa-times"></i>
                        </button>
                      </div>
                      <SearchInput 
                        onItemSelect={addItemToYourOffer}
                        placeholder="Search items..."
                        testId="search-your-offer"
                      />
                    </div>
                  )}
                </div>

                {/* Item Slots */}
                {yourItems.slice(0, 15).map((item, index) => (
                  <div key={item.id} className="relative group">
                    <div className="aspect-square bg-dark-700 border border-purple-500/30 rounded-lg p-2 flex flex-col items-center justify-center hover:border-purple-400 transition-colors" data-testid={`your-item-${item.id}`}>
                      <img src={item.imageUrl} alt={item.name} className="w-12 h-12 object-contain rounded-md mb-1" />
                      <span className="text-xs text-white text-center truncate w-full">{item.name}</span>
                    </div>
                    <button 
                      className="absolute -top-2 -right-2 w-5 h-5 bg-red-500 rounded-full flex items-center justify-center opacity-0 group-hover:opacity-100 transition-opacity"
                      onClick={() => removeItemFromYourOffer(item.id)}
                      data-testid={`remove-your-item-${item.id}`}
                    >
                      <i className="fas fa-times text-xs text-white"></i>
                    </button>
                  </div>
                ))}

                {/* Empty Slots */}
                {Array.from({ length: 15 - yourItems.length }).map((_, index) => (
                  <div key={`empty-your-${index}`} className="aspect-square bg-dark-700 border border-dark-600 rounded-lg"></div>
                ))}
              </div>
            </div>

            {/* Them Side - Blue/Teal Theme */}
            <div className="space-y-6">
              {/* Them Header */}
              <div className="flex items-center justify-center space-x-2">
                <div className="w-3 h-3 bg-teal-500 rounded-full"></div>
                <h3 className="text-xl font-bold text-teal-400">Them</h3>
              </div>

              {/* Stats Row */}
              <div className="grid grid-cols-3 gap-4">
                <div className="bg-dark-800 rounded-lg p-3 border border-purple-500/20">
                  <div className="flex items-center space-x-2 mb-1">
                    <div className="w-2 h-2 bg-purple-500 rounded-full"></div>
                    <span className="text-xs text-gray-400 uppercase">VALUE</span>
                  </div>
                  <div className="text-lg font-bold text-white" data-testid="their-total-value">
                    {theirTotalValue.toLocaleString()}
                  </div>
                </div>
                
                <div className="bg-dark-800 rounded-lg p-3 border border-yellow-500/20">
                  <div className="flex items-center space-x-2 mb-1">
                    <div className="w-2 h-2 bg-yellow-500 rounded-full"></div>
                    <span className="text-xs text-gray-400 uppercase">PRICE</span>
                  </div>
                  <div className="text-lg font-bold text-white">
                    {theirItems.reduce((sum, item) => sum + (parseInt(item.robuxPrice || "0") || 0), 0)}
                  </div>
                </div>
                
                <div className="bg-dark-800 rounded-lg p-3 border border-green-500/20">
                  <div className="flex items-center space-x-2 mb-1">
                    <div className="w-2 h-2 bg-green-500 rounded-full"></div>
                    <span className="text-xs text-gray-400 uppercase">DEMAND</span>
                  </div>
                  <div className="text-lg font-bold text-white">
                    {Math.round(theirAvgDemand)}/10
                  </div>
                </div>
              </div>

              {/* Item Grid */}
              <div className="grid grid-cols-4 gap-3">
                {/* Add Item Slot */}
                <div className="relative">
                  <button
                    onClick={() => setShowTheirSearch(!showTheirSearch)}
                    className="aspect-square bg-dark-700 border-2 border-dashed border-teal-500/50 rounded-lg flex flex-col items-center justify-center hover:border-teal-400/70 transition-colors cursor-pointer w-full"
                    data-testid="add-item-their-side"
                  >
                    <i className="fas fa-plus text-teal-400 text-xl mb-1"></i>
                    <span className="text-xs text-teal-400">Add Item</span>
                  </button>
                  {showTheirSearch && (
                    <div className="absolute top-full right-0 w-64 mt-2 z-50 bg-dark-800 border border-dark-600 rounded-lg p-3">
                      <div className="flex items-center justify-between mb-2">
                        <span className="text-sm text-gray-400">Add to Their Side</span>
                        <button 
                          onClick={() => setShowTheirSearch(false)}
                          className="text-gray-400 hover:text-white"
                        >
                          <i className="fas fa-times"></i>
                        </button>
                      </div>
                      <SearchInput 
                        onItemSelect={addItemToTheirOffer}
                        placeholder="Search items..."
                        testId="search-their-offer"
                      />
                    </div>
                  )}
                </div>

                {/* Item Slots */}
                {theirItems.slice(0, 15).map((item, index) => (
                  <div key={item.id} className="relative group">
                    <div className="aspect-square bg-dark-700 border border-teal-500/30 rounded-lg p-2 flex flex-col items-center justify-center hover:border-teal-400 transition-colors" data-testid={`their-item-${item.id}`}>
                      <img src={item.imageUrl} alt={item.name} className="w-12 h-12 object-contain rounded-md mb-1" />
                      <span className="text-xs text-white text-center truncate w-full">{item.name}</span>
                    </div>
                    <button 
                      className="absolute -top-2 -right-2 w-5 h-5 bg-red-500 rounded-full flex items-center justify-center opacity-0 group-hover:opacity-100 transition-opacity"
                      onClick={() => removeItemFromTheirOffer(item.id)}
                      data-testid={`remove-their-item-${item.id}`}
                    >
                      <i className="fas fa-times text-xs text-white"></i>
                    </button>
                  </div>
                ))}

                {/* Empty Slots */}
                {Array.from({ length: 15 - theirItems.length }).map((_, index) => (
                  <div key={`empty-their-${index}`} className="aspect-square bg-dark-700 border border-dark-600 rounded-lg"></div>
                ))}
              </div>
            </div>
          </div>

          {/* Bottom Controls */}
          <div className="mt-8 flex justify-center space-x-4">
            <Button 
              onClick={calculateTrade}
              disabled={calculateTradeMutation.isPending}
              data-testid="calculate-trade"
              className="bg-gradient-to-r from-purple-600 to-teal-600 hover:from-purple-700 hover:to-teal-700"
            >
              <i className="fas fa-calculator mr-2"></i>
              {calculateTradeMutation.isPending ? 'Calculating...' : 'Calculate Trade'}
            </Button>
            <Button 
              variant="outline"
              onClick={resetCalculator}
              data-testid="reset-calculator"
            >
              <i className="fas fa-redo mr-2"></i>
              Reset
            </Button>
          </div>

          {/* Trade Result */}
          {calculation && (
            <div className="mt-6 text-center">
              <div className="inline-flex items-center space-x-4 bg-dark-800 rounded-lg p-4 border border-dark-600">
                <div className="text-center">
                  <div className="text-3xl font-bold mb-1" data-testid="fairness-rating">
                    <span className={
                      calculation.fairnessRating === 'w' ? 'text-green-400' :
                      calculation.fairnessRating === 'f' ? 'text-blue-400' : 'text-red-400'
                    }>
                      {calculation.fairnessRating.toUpperCase()}
                    </span>
                  </div>
                  <div className="text-sm text-gray-400">
                    {calculation.fairnessRating === 'w' ? 'Win' :
                     calculation.fairnessRating === 'f' ? 'Fair' : 'Loss'}
                  </div>
                </div>
                <div className="text-center">
                  <div className="text-sm text-gray-400 mb-1">Difference</div>
                  <div className="font-mono font-bold" data-testid="value-difference">
                    {calculation.valueDifference >= 0 ? '+' : ''}{formatValue(Math.abs(calculation.valueDifference).toString())}
                  </div>
                </div>
              </div>
            </div>
          )}
        </div>
      </div>
    </section>
  );
}
