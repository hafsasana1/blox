import { useState } from "react";
import DemandMeter from "@/components/ui/demand-meter";
import type { Item } from "@shared/schema";

interface ItemCardProps {
  item: Item;
  onSelect?: (item: Item) => void;
  isSelected?: boolean;
}

export default function ItemCard({ item, onSelect, isSelected }: ItemCardProps) {
  const [isBookmarked, setIsBookmarked] = useState(false);

  const getRarityColor = (rarity: string) => {
    switch (rarity) {
      case 'mythical': return 'from-purple-900/30 to-purple-800/30 border-purple-500/30 hover:border-purple-400/50';
      case 'legendary': return 'from-orange-900/30 to-yellow-800/30 border-orange-500/30 hover:border-orange-400/50';
      case 'rare': return 'from-blue-900/30 to-blue-800/30 border-blue-500/30 hover:border-blue-400/50';
      case 'uncommon': return 'from-green-900/30 to-green-800/30 border-green-500/30 hover:border-green-400/50';
      default: return 'from-gray-800/30 to-gray-700/30 border-gray-600/30 hover:border-gray-500/50';
    }
  };

  const getRarityTextColor = (rarity: string) => {
    switch (rarity) {
      case 'mythical': return 'text-purple-300';
      case 'legendary': return 'text-orange-300';
      case 'rare': return 'text-blue-300';
      case 'uncommon': return 'text-green-300';
      default: return 'text-gray-300';
    }
  };

  const getTrendColor = (trend: string) => {
    switch (trend) {
      case 'overpaid': return 'bg-red-500/20 text-red-300';
      case 'underpaid': return 'bg-gaming-orange/20 text-gaming-orange';
      case 'soon': return 'bg-gaming-purple/20 text-gaming-purple animate-pulse';
      default: return 'bg-gray-500/20 text-gray-300';
    }
  };

  const getTrendIcon = (trend: string) => {
    switch (trend) {
      case 'overpaid': return 'fas fa-arrow-up';
      case 'underpaid': return 'fas fa-arrow-down';
      case 'soon': return 'fas fa-clock';
      default: return 'fas fa-minus';
    }
  };

  const getTrendText = (trend: string) => {
    switch (trend) {
      case 'overpaid': return 'Overpaid';
      case 'underpaid': return 'Underpaid';
      case 'soon': return 'SOON';
      default: return 'Stable';
    }
  };

  const handleClick = () => {
    if (onSelect) {
      onSelect(item);
    }
  };

  const handleBookmarkClick = (e: React.MouseEvent) => {
    e.stopPropagation();
    setIsBookmarked(!isBookmarked);
  };

  return (
    <div 
      className={`group bg-gradient-to-br ${getRarityColor(item.rarity)} rounded-xl border transition-all duration-300 hover:scale-105 cursor-pointer ${isSelected ? 'ring-2 ring-gaming-blue' : ''}`}
      onClick={handleClick}
      data-testid={`item-card-${item.id}`}
    >
      <div className="p-4">
        {/* Item Header */}
        <div className="flex items-start justify-between mb-3">
          <div className="flex items-center space-x-2">
            <span className={`bg-${item.rarity === 'mythical' ? 'purple' : item.rarity === 'legendary' ? 'orange' : item.rarity === 'rare' ? 'blue' : item.rarity === 'uncommon' ? 'green' : 'gray'}-500/20 ${getRarityTextColor(item.rarity)} px-2 py-1 rounded text-xs font-medium capitalize`}>
              {item.rarity}
            </span>
            {item.isHot && (
              <span className="bg-red-500/20 text-red-300 px-2 py-1 rounded text-xs font-medium">
                {'🔥'.repeat(item.hotLevel || 0)}
              </span>
            )}
          </div>
          <button 
            className={`transition-colors ${isBookmarked ? 'text-yellow-400' : 'text-gray-400 hover:text-yellow-400'}`}
            onClick={handleBookmarkClick}
            data-testid={`bookmark-${item.id}`}
          >
            <i className={isBookmarked ? 'fas fa-bookmark' : 'far fa-bookmark'}></i>
          </button>
        </div>

        {/* Item Image */}
        <div className="relative mb-4">
          <img 
            src={item.imageUrl} 
            alt={`${item.name} - ${item.rarity} ${item.category}`}
            className="w-full h-32 object-cover rounded-lg"
            loading="lazy"
          />
          <div className={`absolute inset-0 bg-${item.rarity === 'mythical' ? 'purple' : item.rarity === 'legendary' ? 'orange' : 'blue'}-500/10 rounded-lg group-hover:bg-${item.rarity === 'mythical' ? 'purple' : item.rarity === 'legendary' ? 'orange' : 'blue'}-500/20 transition-colors`}></div>
        </div>

        {/* Item Info */}
        <div className="space-y-3">
          <div>
            <h3 className={`font-bold text-lg text-white group-hover:${getRarityTextColor(item.rarity)} transition-colors`}>
              {item.name}
            </h3>
            <p className="text-sm text-gray-400 capitalize">
              {item.type ? `${item.type} Type` : item.category} • {item.category === 'fruits' ? 'Regular/Permanent' : 'Gamepass'}
            </p>
          </div>

          {/* Value and Trend */}
          <div className="flex items-center justify-between">
            <div>
              <p className="text-2xl font-mono font-bold text-gaming-green" data-testid={`value-${item.id}`}>
                {item.value}
              </p>
              <p className="text-xs text-gray-400">Value</p>
            </div>
            <div className="text-right">
              <span className={`${getTrendColor(item.trend)} px-2 py-1 rounded-full text-xs font-medium`}
                    data-testid={`trend-${item.id}`}>
                <i className={`${getTrendIcon(item.trend)} mr-1`}></i>
                {getTrendText(item.trend)}
              </span>
            </div>
          </div>

          {/* Demand Meter */}
          <div>
            <div className="flex items-center justify-between mb-1">
              <span className="text-sm text-gray-400">Demand</span>
              <span className="text-sm font-mono text-gaming-green" data-testid={`demand-${item.id}`}>
                {item.demand}/10
              </span>
            </div>
            <DemandMeter demand={item.demand} />
          </div>

          {/* Additional Info */}
          <div className="flex justify-between text-xs text-gray-500">
            <span data-testid={`price-${item.id}`}>
              {item.category === 'fruits' ? `Beli: ${item.beliPrice}` : `Robux: ${item.robuxPrice}`}
            </span>
            <span>Updated: {item.lastUpdated}</span>
          </div>
        </div>
      </div>
    </div>
  );
}
