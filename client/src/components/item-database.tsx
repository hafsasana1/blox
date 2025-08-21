import { useState } from "react";
import { useQuery } from "@tanstack/react-query";
import { Input } from "@/components/ui/input";
import { Button } from "@/components/ui/button";
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from "@/components/ui/select";
import ItemCard from "@/components/item-card";
import type { Item, ItemFilters } from "@shared/schema";

export default function ItemDatabase() {
  const [filters, setFilters] = useState<ItemFilters>({
    category: "all",
    sortBy: "value-desc"
  });
  const [searchQuery, setSearchQuery] = useState("");

  const { data: items = [], isLoading } = useQuery<Item[]>({
    queryKey: ['/api/items', filters],
    queryFn: async () => {
      const searchParams = new URLSearchParams();
      if (filters.search) searchParams.set('search', filters.search);
      if (filters.category) searchParams.set('category', filters.category);
      if (filters.rarity) searchParams.set('rarity', filters.rarity);
      if (filters.valueRange) searchParams.set('valueRange', filters.valueRange);
      if (filters.trend) searchParams.set('trend', filters.trend);
      if (filters.sortBy) searchParams.set('sortBy', filters.sortBy);
      
      const response = await fetch(`/api/items?${searchParams}`);
      if (!response.ok) throw new Error('Failed to fetch items');
      return response.json();
    },
    enabled: true
  });

  interface CategoryCounts {
    fruits: number;
    gamepasses: number;
    limiteds: number;
    total: number;
  }

  const { data: categories = { fruits: 0, gamepasses: 0, limiteds: 0, total: 0 } } = useQuery<CategoryCounts>({
    queryKey: ['/api/categories/stats'],
    queryFn: async () => {
      // Get counts for each category
      const [fruits, gamepasses, limiteds] = await Promise.all([
        fetch('/api/categories/fruits').then(r => r.json()),
        fetch('/api/categories/gamepasses').then(r => r.json()),
        fetch('/api/categories/limiteds').then(r => r.json())
      ]);
      return {
        fruits: fruits.length,
        gamepasses: gamepasses.length,
        limiteds: limiteds.length,
        total: fruits.length + gamepasses.length + limiteds.length
      };
    }
  });

  const handleSearch = (query: string) => {
    setSearchQuery(query);
    setFilters(prev => ({ ...prev, search: query || undefined }));
  };

  const handleCategoryFilter = (category: string) => {
    setFilters(prev => ({ ...prev, category: category as any }));
  };

  const handleFilterChange = (key: keyof ItemFilters, value: string) => {
    setFilters(prev => ({ ...prev, [key]: value === "all" || value === "" ? undefined : value }));
  };

  return (
    <section id="values" className="mb-16">
      <div className="bg-dark-800 rounded-2xl border border-dark-700 overflow-hidden">
        {/* Database Header */}
        <div className="bg-gradient-to-r from-gaming-blue/20 to-gaming-green/20 p-6 border-b border-dark-700">
          <div className="flex flex-col md:flex-row md:items-center md:justify-between">
            <div>
              <h2 className="text-2xl font-bold mb-2">
                <i className="fas fa-database mr-3 text-gaming-green"></i>
                Item Values Database
              </h2>
              <p className="text-gray-400">Real-time values, trends, and demand ratings for all items</p>
            </div>
            <div className="mt-4 md:mt-0">
              <div className="flex items-center space-x-4 text-sm">
                <div className="flex items-center space-x-2">
                  <span className="w-3 h-3 bg-gaming-green rounded-full animate-pulse"></span>
                  <span className="text-gray-400">Live Data</span>
                </div>
                <div className="text-gray-500">Last updated: 3 days ago</div>
              </div>
            </div>
          </div>
        </div>

        <div className="p-6">
          {/* Search and Filters */}
          <div className="flex flex-col lg:flex-row gap-6 mb-8">
            {/* Search Bar */}
            <div className="flex-1">
              <div className="relative">
                <i className="fas fa-search absolute left-4 top-1/2 transform -translate-y-1/2 text-gray-400"></i>
                <Input
                  type="text"
                  placeholder="Search fruits, gamepasses, limiteds..."
                  className="w-full bg-dark-700 border border-dark-600 rounded-lg pl-12 pr-4 py-3 text-white placeholder-gray-400 focus:border-gaming-blue focus:outline-none"
                  value={searchQuery}
                  onChange={(e) => handleSearch(e.target.value)}
                  data-testid="search-items"
                />
              </div>
            </div>

            {/* Category Filters */}
            <div className="flex items-center space-x-3">
              <Button
                variant={filters.category === "all" ? "default" : "secondary"}
                onClick={() => handleCategoryFilter("all")}
                data-testid="filter-all"
              >
                All ({categories.total || 0})
              </Button>
              <Button
                variant={filters.category === "fruits" ? "default" : "secondary"}
                onClick={() => handleCategoryFilter("fruits")}
                data-testid="filter-fruits"
              >
                Fruits ({categories.fruits || 0})
              </Button>
              <Button
                variant={filters.category === "gamepasses" ? "default" : "secondary"}
                onClick={() => handleCategoryFilter("gamepasses")}
                data-testid="filter-gamepasses"
              >
                Gamepasses ({categories.gamepasses || 0})
              </Button>
              <Button
                variant={filters.category === "limiteds" ? "default" : "secondary"}
                onClick={() => handleCategoryFilter("limiteds")}
                data-testid="filter-limiteds"
              >
                Limiteds ({categories.limiteds || 0})
              </Button>
            </div>
          </div>

          {/* Advanced Filters */}
          <div className="bg-dark-700 rounded-lg p-4 mb-6">
            <div className="grid md:grid-cols-4 gap-4">
              {/* Rarity Filter */}
              <div>
                <label className="block text-sm font-medium text-gray-300 mb-2">Rarity</label>
                <Select onValueChange={(value) => handleFilterChange('rarity', value)}>
                  <SelectTrigger className="w-full bg-dark-600 border border-dark-500" data-testid="filter-rarity">
                    <SelectValue placeholder="All Rarities" />
                  </SelectTrigger>
                  <SelectContent>
                    <SelectItem value="all">All Rarities</SelectItem>
                    <SelectItem value="mythical">Mythical</SelectItem>
                    <SelectItem value="legendary">Legendary</SelectItem>
                    <SelectItem value="rare">Rare</SelectItem>
                    <SelectItem value="uncommon">Uncommon</SelectItem>
                    <SelectItem value="common">Common</SelectItem>
                  </SelectContent>
                </Select>
              </div>

              {/* Value Range */}
              <div>
                <label className="block text-sm font-medium text-gray-300 mb-2">Value Range</label>
                <Select onValueChange={(value) => handleFilterChange('valueRange', value)}>
                  <SelectTrigger className="w-full bg-dark-600 border border-dark-500" data-testid="filter-value-range">
                    <SelectValue placeholder="Any Value" />
                  </SelectTrigger>
                  <SelectContent>
                    <SelectItem value="all">Any Value</SelectItem>
                    <SelectItem value="1b+">1B+</SelectItem>
                    <SelectItem value="100m-1b">100M - 1B</SelectItem>
                    <SelectItem value="10m-100m">10M - 100M</SelectItem>
                    <SelectItem value="1m-10m">1M - 10M</SelectItem>
                    <SelectItem value="under-1m">Under 1M</SelectItem>
                  </SelectContent>
                </Select>
              </div>

              {/* Trend Filter */}
              <div>
                <label className="block text-sm font-medium text-gray-300 mb-2">Trend</label>
                <Select onValueChange={(value) => handleFilterChange('trend', value)}>
                  <SelectTrigger className="w-full bg-dark-600 border border-dark-500" data-testid="filter-trend">
                    <SelectValue placeholder="All Trends" />
                  </SelectTrigger>
                  <SelectContent>
                    <SelectItem value="all">All Trends</SelectItem>
                    <SelectItem value="overpaid">Overpaid</SelectItem>
                    <SelectItem value="stable">Stable</SelectItem>
                    <SelectItem value="underpaid">Underpaid</SelectItem>
                    <SelectItem value="soon">Soon</SelectItem>
                  </SelectContent>
                </Select>
              </div>

              {/* Sort Options */}
              <div>
                <label className="block text-sm font-medium text-gray-300 mb-2">Sort By</label>
                <Select 
                  value={filters.sortBy || "value-desc"}
                  onValueChange={(value) => handleFilterChange('sortBy', value)}
                >
                  <SelectTrigger className="w-full bg-dark-600 border border-dark-500" data-testid="filter-sort">
                    <SelectValue />
                  </SelectTrigger>
                  <SelectContent>
                    <SelectItem value="value-desc">Highest Value</SelectItem>
                    <SelectItem value="value-asc">Lowest Value</SelectItem>
                    <SelectItem value="demand-desc">Highest Demand</SelectItem>
                    <SelectItem value="name-asc">Name A-Z</SelectItem>
                    <SelectItem value="updated-desc">Recently Updated</SelectItem>
                  </SelectContent>
                </Select>
              </div>
            </div>
          </div>

          {/* Items Grid */}
          {isLoading ? (
            <div className="text-center py-8">
              <i className="fas fa-spinner fa-spin text-4xl text-gaming-blue mb-4"></i>
              <p className="text-gray-400">Loading items...</p>
            </div>
          ) : items.length === 0 ? (
            <div className="text-center py-8">
              <i className="fas fa-search text-4xl text-gray-500 mb-4"></i>
              <p className="text-gray-400">No items found</p>
              <p className="text-gray-500 text-sm">Try adjusting your search or filters</p>
            </div>
          ) : (
            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-6" data-testid="items-grid">
              {items.map((item: Item) => (
                <ItemCard key={item.id} item={item} />
              ))}
            </div>
          )}

          {/* Load More Button - Hidden for now since pagination not implemented */}
          {items.length > 0 && (
            <div className="text-center mt-8">
              <p className="text-sm text-gray-400">Showing {items.length} items</p>
            </div>
          )}
        </div>
      </div>
    </section>
  );
}
