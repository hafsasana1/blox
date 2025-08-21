import { useState, useEffect, useRef } from "react";
import { useQuery } from "@tanstack/react-query";
import { Input } from "@/components/ui/input";
import type { Item } from "@shared/schema";

interface SearchInputProps {
  onItemSelect: (item: Item) => void;
  placeholder?: string;
  testId?: string;
}

export default function SearchInput({ onItemSelect, placeholder = "Search items...", testId }: SearchInputProps) {
  const [query, setQuery] = useState("");
  const [isOpen, setIsOpen] = useState(false);
  const inputRef = useRef<HTMLInputElement>(null);
  const dropdownRef = useRef<HTMLDivElement>(null);

  const { data: searchResults = [] } = useQuery<Item[]>({
    queryKey: ['/api/search', query],
    queryFn: async () => {
      const response = await fetch(`/api/search?q=${encodeURIComponent(query)}`);
      if (!response.ok) throw new Error('Failed to search items');
      return response.json();
    },
    enabled: query.length > 2,
    staleTime: 300000 // 5 minutes
  });

  useEffect(() => {
    const handleClickOutside = (event: MouseEvent) => {
      if (
        dropdownRef.current && 
        !dropdownRef.current.contains(event.target as Node) &&
        !inputRef.current?.contains(event.target as Node)
      ) {
        setIsOpen(false);
      }
    };

    document.addEventListener('mousedown', handleClickOutside);
    return () => document.removeEventListener('mousedown', handleClickOutside);
  }, []);

  const handleInputChange = (value: string) => {
    setQuery(value);
    setIsOpen(value.length > 2);
  };

  const handleItemSelect = (item: Item) => {
    onItemSelect(item);
    setQuery("");
    setIsOpen(false);
    inputRef.current?.blur();
  };

  const formatValue = (value: string) => {
    const num = parseFloat(value);
    if (num >= 1000000000) return `${(num / 1000000000).toFixed(1)}B`;
    if (num >= 1000000) return `${(num / 1000000).toFixed(1)}M`;
    if (num >= 1000) return `${(num / 1000).toFixed(1)}K`;
    return num.toString();
  };

  return (
    <div className="relative">
      <div className="flex items-center space-x-3">
        <Input
          ref={inputRef}
          type="text"
          placeholder={placeholder}
          value={query}
          onChange={(e) => handleInputChange(e.target.value)}
          className="flex-1 bg-dark-600 border border-dark-500 rounded-lg px-4 py-2 text-white placeholder-gray-400 focus:border-gaming-blue focus:outline-none"
          data-testid={testId}
        />
      </div>

      {/* Search Results Dropdown */}
      {isOpen && searchResults.length > 0 && (
        <div 
          ref={dropdownRef}
          className="absolute top-full left-0 right-0 mt-2 bg-dark-700 border border-dark-600 rounded-lg shadow-lg z-50 max-h-80 overflow-y-auto"
          data-testid="search-results"
        >
          {searchResults.map((item: Item) => (
            <div
              key={item.id}
              className="flex items-center space-x-3 p-3 hover:bg-dark-600 cursor-pointer transition-colors"
              onClick={() => handleItemSelect(item)}
              data-testid={`search-result-${item.id}`}
            >
              <img 
                src={item.imageUrl} 
                alt={item.name} 
                className="w-12 h-12 rounded-lg object-cover"
              />
              <div className="flex-1">
                <h4 className="font-semibold text-white">{item.name}</h4>
                <p className="text-sm text-gray-400 capitalize">
                  {item.rarity} • {item.type || item.category}
                </p>
              </div>
              <div className="text-right">
                <p className="font-mono font-bold text-gaming-green">{item.value}</p>
                <p className="text-xs text-gray-400">Demand: {item.demand}/10</p>
              </div>
            </div>
          ))}
        </div>
      )}

      {/* No Results */}
      {isOpen && query.length > 2 && searchResults.length === 0 && (
        <div 
          ref={dropdownRef}
          className="absolute top-full left-0 right-0 mt-2 bg-dark-700 border border-dark-600 rounded-lg shadow-lg z-50 p-4 text-center"
        >
          <p className="text-gray-400">No items found for "{query}"</p>
        </div>
      )}
    </div>
  );
}
