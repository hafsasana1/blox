import { useState } from "react";
import { useQuery, useMutation } from "@tanstack/react-query";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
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

// Item Selection Component
function ItemSelector({ onItemSelect, onClose, title }: { 
  onItemSelect: (item: Item) => void; 
  onClose: () => void;
  title: string;
}) {
  const { data: allItems = [], isLoading } = useQuery<Item[]>({
    queryKey: ['/api/items'],
    queryFn: async () => {
      const response = await fetch('/api/items');
      if (!response.ok) throw new Error('Failed to fetch items');
      return response.json();
    }
  });

  const [selectedCategory, setSelectedCategory] = useState<string>('all');

  const filteredItems = selectedCategory === 'all' 
    ? allItems 
    : allItems.filter(item => item.category === selectedCategory);

  if (isLoading) {
    return (
      <div className="p-4 text-center text-gray-400">
        <i className="fas fa-spinner fa-spin"></i> Loading items...
      </div>
    );
  }

  return (
    <div className="w-80 bg-dark-800 border border-dark-600 rounded-lg p-4">
      <div className="flex items-center justify-between mb-4">
        <h3 className="text-lg font-bold text-white">{title}</h3>
        <button 
          onClick={onClose}
          className="text-gray-400 hover:text-white transition-colors"
        >
          <i className="fas fa-times"></i>
        </button>
      </div>
      
      {/* Category Filter */}
      <div className="flex space-x-2 mb-4">
        {['all', 'fruits', 'gamepasses', 'limiteds'].map(category => (
          <button
            key={category}
            onClick={() => setSelectedCategory(category)}
            className={`px-3 py-1 rounded text-sm transition-colors ${
              selectedCategory === category 
                ? 'bg-purple-600 text-white' 
                : 'bg-dark-700 text-gray-400 hover:text-white'
            }`}
          >
            {category === 'all' ? 'All' : category.charAt(0).toUpperCase() + category.slice(1)}
          </button>
        ))}
      </div>

      {/* Items Grid */}
      <div className="max-h-96 overflow-y-auto">
        <div className="grid grid-cols-3 gap-2">
          {filteredItems.map((item) => (
            <button
              key={item.id}
              onClick={() => onItemSelect(item)}
              className="aspect-square bg-dark-700 border border-dark-600 rounded-lg p-2 flex flex-col items-center justify-center hover:border-purple-500 transition-colors group"
              data-testid={`select-item-${item.slug}`}
            >
              <img 
                src={item.imageUrl} 
                alt={item.name} 
                className="w-12 h-12 object-contain rounded-md mb-1" 
              />
              <span className="text-xs text-white text-center truncate w-full group-hover:text-purple-300">
                {item.name}
              </span>
              <span className="text-xs text-gray-400 font-mono">
                {item.value}
              </span>
            </button>
          ))}
        </div>
        
        {filteredItems.length === 0 && (
          <div className="text-center py-8 text-gray-500">
            <i className="fas fa-inbox text-2xl mb-2"></i>
            <p>No items found</p>
          </div>
        )}
      </div>
    </div>
  );
}

export default function TradingCalculator() {
  const [yourItems, setYourItems] = useState<Item[]>([]);
  const [theirItems, setTheirItems] = useState<Item[]>([]);
  const [showYourItemSelector, setShowYourItemSelector] = useState(false);
  const [showTheirItemSelector, setShowTheirItemSelector] = useState(false);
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
      setShowYourItemSelector(false); // Close selector after adding
      toast({
        title: "Item added",
        description: `${item.name} added to your offer`,
      });
    } else {
      toast({
        title: "Item already added",
        description: `${item.name} is already in your offer`,
        variant: "destructive"
      });
    }
  };

  const addItemToTheirOffer = (item: Item) => {
    if (!theirItems.find(i => i.id === item.id)) {
      setTheirItems([...theirItems, item]);
      setShowTheirItemSelector(false); // Close selector after adding
      toast({
        title: "Item added",
        description: `${item.name} added to their offer`,
      });
    } else {
      toast({
        title: "Item already added",
        description: `${item.name} is already in their offer`,
        variant: "destructive"
      });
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
    setShowYourItemSelector(false);
    setShowTheirItemSelector(false);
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
                  <div className="text-lg font-bold text-white" data-testid="your-total-price">
                    {yourItems.reduce((sum, item) => {
                      const price = item.robuxPrice ? parseInt(item.robuxPrice) : 0;
                      return sum + (isNaN(price) ? 0 : price);
                    }, 0)}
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
                    onClick={() => setShowYourItemSelector(!showYourItemSelector)}
                    className="aspect-square bg-dark-700 border-2 border-dashed border-purple-500/50 rounded-lg flex flex-col items-center justify-center hover:border-purple-400/70 transition-colors cursor-pointer w-full"
                    data-testid="add-item-your-side"
                  >
                    <i className="fas fa-plus text-purple-400 text-xl mb-1"></i>
                    <span className="text-xs text-purple-400">Add Item</span>
                  </button>
                  {showYourItemSelector && (
                    <div className="absolute top-full left-0 mt-2 z-50">
                      <ItemSelector
                        onItemSelect={addItemToYourOffer}
                        onClose={() => setShowYourItemSelector(false)}
                        title="Add to Your Side"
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
                  <div className="text-lg font-bold text-white" data-testid="their-total-price">
                    {theirItems.reduce((sum, item) => {
                      const price = item.robuxPrice ? parseInt(item.robuxPrice) : 0;
                      return sum + (isNaN(price) ? 0 : price);
                    }, 0)}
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
                    onClick={() => setShowTheirItemSelector(!showTheirItemSelector)}
                    className="aspect-square bg-dark-700 border-2 border-dashed border-teal-500/50 rounded-lg flex flex-col items-center justify-center hover:border-teal-400/70 transition-colors cursor-pointer w-full"
                    data-testid="add-item-their-side"
                  >
                    <i className="fas fa-plus text-teal-400 text-xl mb-1"></i>
                    <span className="text-xs text-teal-400">Add Item</span>
                  </button>
                  {showTheirItemSelector && (
                    <div className="absolute top-full right-0 mt-2 z-50">
                      <ItemSelector
                        onItemSelect={addItemToTheirOffer}
                        onClose={() => setShowTheirItemSelector(false)}
                        title="Add to Their Side"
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

          {/* Trade Result - Match Reference Screenshot */}
          {calculation && (
            <div className="mt-8 space-y-6">
              {/* Result Indicator */}
              <div className="flex justify-center">
                <div className={`inline-flex items-center space-x-3 px-6 py-3 rounded-xl border-2 ${
                  calculation.fairnessRating === 'w' ? 'bg-green-900/30 border-green-500/50' :
                  calculation.fairnessRating === 'f' ? 'bg-blue-900/30 border-blue-500/50' :
                  'bg-red-900/30 border-red-500/50'
                }`} data-testid="fairness-rating">
                  <i className={`fas ${
                    calculation.fairnessRating === 'w' ? 'fa-arrow-trend-up text-green-400' :
                    calculation.fairnessRating === 'f' ? 'fa-balance-scale text-blue-400' :
                    'fa-arrow-trend-down text-red-400'
                  } text-xl`}></i>
                  <span className={`text-2xl font-bold ${
                    calculation.fairnessRating === 'w' ? 'text-green-400' :
                    calculation.fairnessRating === 'f' ? 'text-blue-400' :
                    'text-red-400'
                  }`}>
                    {calculation.fairnessRating === 'w' ? 'Win' :
                     calculation.fairnessRating === 'f' ? 'Fair' : 'Loss'}
                  </span>
                </div>
              </div>

              {/* Value Comparison */}
              <div className="bg-dark-800/50 rounded-xl p-6 border border-dark-600">
                <div className="grid grid-cols-3 gap-6 items-center mb-6">
                  {/* Your Offer */}
                  <div className="text-center">
                    <div className="text-sm text-gray-400 uppercase mb-2">YOUR OFFER</div>
                    <div className="text-3xl font-bold text-purple-400 mb-2" data-testid="your-total-display">
                      {yourTotalValue.toLocaleString()}
                    </div>
                    <div className="text-sm text-gray-400 mb-1">Demand: {Math.round(yourAvgDemand)}/10</div>
                    <div className="text-sm text-yellow-400">
                      Price: {yourItems.reduce((sum, item) => {
                        const price = item.robuxPrice ? parseInt(item.robuxPrice) : 0;
                        return sum + (isNaN(price) ? 0 : price);
                      }, 0)}
                    </div>
                  </div>

                  {/* VS */}
                  <div className="text-center">
                    <div className="text-2xl font-bold text-gray-400">vs</div>
                  </div>

                  {/* Their Offer */}
                  <div className="text-center">
                    <div className="text-sm text-gray-400 uppercase mb-2">THEIR OFFER</div>
                    <div className="text-3xl font-bold text-teal-400 mb-2" data-testid="their-total-display">
                      {theirTotalValue.toLocaleString()}
                    </div>
                    <div className="text-sm text-gray-400 mb-1">Demand: {Math.round(theirAvgDemand)}/10</div>
                    <div className="text-sm text-yellow-400">
                      Price: {theirItems.reduce((sum, item) => {
                        const price = item.robuxPrice ? parseInt(item.robuxPrice) : 0;
                        return sum + (isNaN(price) ? 0 : price);
                      }, 0)}
                    </div>
                  </div>
                </div>

                {/* Progress Bar */}
                <div className="relative h-8 bg-dark-700 rounded-full overflow-hidden">
                  <div 
                    className="absolute left-0 top-0 h-full bg-gradient-to-r from-purple-500 to-purple-400 flex items-center justify-start pl-4 text-white font-bold text-sm"
                    style={{ width: `${(yourTotalValue / (yourTotalValue + theirTotalValue)) * 100}%` }}
                  >
                    {Math.round((yourTotalValue / (yourTotalValue + theirTotalValue)) * 100)}%
                  </div>
                  <div 
                    className="absolute right-0 top-0 h-full bg-gradient-to-l from-teal-500 to-teal-400 flex items-center justify-end pr-4 text-white font-bold text-sm"
                    style={{ width: `${(theirTotalValue / (yourTotalValue + theirTotalValue)) * 100}%` }}
                  >
                    {Math.round((theirTotalValue / (yourTotalValue + theirTotalValue)) * 100)}%
                  </div>
                </div>

                {/* Difference */}
                <div className="text-center mt-6">
                  <div className="text-sm text-gray-400 uppercase mb-2">DIFFERENCE</div>
                  <div className={`text-2xl font-bold ${
                    calculation.valueDifference > 0 ? 'text-green-400' :
                    calculation.valueDifference < 0 ? 'text-red-400' : 'text-gray-400'
                  }`} data-testid="value-difference">
                    {calculation.valueDifference >= 0 ? '' : '-'}{Math.abs(calculation.valueDifference).toLocaleString()}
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
