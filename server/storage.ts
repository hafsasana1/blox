import { type Item, type InsertItem, type Trade, type InsertTrade, type ItemFilters } from "@shared/schema";
import { randomUUID } from "crypto";

export interface IStorage {
  // Item management
  getItems(filters?: ItemFilters): Promise<Item[]>;
  getItemById(id: string): Promise<Item | undefined>;
  getItemBySlug(slug: string): Promise<Item | undefined>;
  createItem(item: InsertItem): Promise<Item>;
  updateItem(id: string, item: Partial<InsertItem>): Promise<Item | undefined>;
  
  // Trading
  createTrade(trade: InsertTrade): Promise<Trade>;
  getTradeById(id: string): Promise<Trade | undefined>;
  
  // Search and filtering
  searchItems(query: string): Promise<Item[]>;
  getTrendingItems(): Promise<Item[]>;
  getItemsByCategory(category: string): Promise<Item[]>;
}

export class MemStorage implements IStorage {
  private items: Map<string, Item>;
  private trades: Map<string, Trade>;

  constructor() {
    this.items = new Map();
    this.trades = new Map();
    this.seedData();
  }

  private seedData() {
    // Seed with real data from bloxfruitsvalues.com
    const seedItems: InsertItem[] = [
      // Mythical Fruits
      {
        name: "West Dragon",
        slug: "west-dragon",
        category: "fruits",
        rarity: "mythical",
        type: "beast",
        value: "1.3B",
        numericValue: "1300000000",
        trend: "overpaid",
        demand: 10,
        beliPrice: "15M",
        robuxPrice: null,
        imageUrl: "https://i.postimg.cc/7LfBxxs8/West-Dragon.png",
        isHot: true,
        hotLevel: 3,
        lastUpdated: "3 days ago"
      },
      {
        name: "East Dragon",
        slug: "east-dragon",
        category: "fruits",
        rarity: "mythical",
        type: "beast",
        value: "1B",
        numericValue: "1000000000",
        trend: "overpaid",
        demand: 10,
        beliPrice: "15M",
        robuxPrice: null,
        imageUrl: "https://i.postimg.cc/gkzHzzjS/East-Dragon.png",
        isHot: false,
        hotLevel: 0,
        lastUpdated: "3 days ago"
      },
      {
        name: "Kitsune",
        slug: "kitsune",
        category: "fruits",
        rarity: "mythical",
        type: "beast",
        value: "255M",
        numericValue: "255000000",
        trend: "overpaid",
        demand: 10,
        beliPrice: "8M",
        robuxPrice: null,
        imageUrl: "https://i.postimg.cc/CLxbycr9/Kitsune.png",
        isHot: true,
        hotLevel: 2,
        lastUpdated: "3 days ago"
      },
      {
        name: "Yeti",
        slug: "yeti",
        category: "fruits",
        rarity: "mythical",
        type: "beast",
        value: "140M",
        numericValue: "140000000",
        trend: "overpaid",
        demand: 10,
        beliPrice: "5M",
        robuxPrice: null,
        imageUrl: "https://i.postimg.cc/mrJmk0Jc/Yeti.png",
        isHot: false,
        hotLevel: 0,
        lastUpdated: "3 days ago"
      },
      {
        name: "Leopard",
        slug: "leopard",
        category: "fruits",
        rarity: "mythical",
        type: "beast",
        value: "55M",
        numericValue: "55000000",
        trend: "overpaid",
        demand: 10,
        beliPrice: "5M",
        robuxPrice: null,
        imageUrl: "https://i.postimg.cc/rwdWsKkJ/Leopard.png",
        isHot: false,
        hotLevel: 0,
        lastUpdated: "3 days ago"
      },
      {
        name: "Dough",
        slug: "dough",
        category: "fruits",
        rarity: "mythical",
        type: "logia",
        value: "30M",
        numericValue: "30000000",
        trend: "stable",
        demand: 10,
        beliPrice: "2.8M",
        robuxPrice: null,
        imageUrl: "https://i.postimg.cc/wxckYyqR/Dough.png",
        isHot: false,
        hotLevel: 0,
        lastUpdated: "3 days ago"
      },
      // Legendary Fruits
      {
        name: "Rumble",
        slug: "rumble",
        category: "fruits",
        rarity: "legendary",
        type: "logia",
        value: "75M",
        numericValue: "75000000",
        trend: "soon",
        demand: 10,
        beliPrice: "2.1M",
        robuxPrice: null,
        imageUrl: "https://i.postimg.cc/MHTHLFZD/Rumble.png",
        isHot: true,
        hotLevel: 3,
        lastUpdated: "3 days ago"
      },
      {
        name: "Buddha",
        slug: "buddha",
        category: "fruits",
        rarity: "legendary",
        type: "beast",
        value: "10M",
        numericValue: "10000000",
        trend: "overpaid",
        demand: 10,
        beliPrice: "1.2M",
        robuxPrice: null,
        imageUrl: "https://i.postimg.cc/02nZD6h1/Buddha.png",
        isHot: false,
        hotLevel: 0,
        lastUpdated: "3 days ago"
      },
      // Gamepasses
      {
        name: "Fruit Notifier",
        slug: "fruit-notifier",
        category: "gamepasses",
        rarity: "legendary",
        type: null,
        value: "1.4B",
        numericValue: "1400000000",
        trend: "stable",
        demand: 9,
        beliPrice: null,
        robuxPrice: "2.7K",
        imageUrl: "https://i.postimg.cc/Zqdr70sR/Fruit-Notifer.png",
        isHot: false,
        hotLevel: 0,
        lastUpdated: "3 days ago"
      },
      {
        name: "Dark Blade",
        slug: "dark-blade",
        category: "gamepasses",
        rarity: "legendary",
        type: null,
        value: "510M",
        numericValue: "510000000",
        trend: "stable",
        demand: 9,
        beliPrice: null,
        robuxPrice: "1.2K",
        imageUrl: "https://i.postimg.cc/fLYfLkYF/Dark-Blade.png",
        isHot: false,
        hotLevel: 0,
        lastUpdated: "3 days ago"
      },
      // Limiteds
      {
        name: "Parrot",
        slug: "parrot",
        category: "limiteds",
        rarity: "rare",
        type: null,
        value: "315M",
        numericValue: "315000000",
        trend: "underpaid",
        demand: 1,
        beliPrice: null,
        robuxPrice: "499",
        imageUrl: "https://i.postimg.cc/dt3ZNLLY/Parrot.png",
        isHot: false,
        hotLevel: 0,
        lastUpdated: "3 days ago"
      },
      // More Legendary & Rare Fruits
      {
        name: "Pain",
        slug: "pain",
        category: "fruits",
        rarity: "legendary",
        type: "natural",
        value: "20M",
        numericValue: "20000000",
        trend: "soon",
        demand: 7,
        beliPrice: "2.3M",
        robuxPrice: null,
        imageUrl: "https://i.postimg.cc/mk21srj7/Pain.png",
        isHot: true,
        hotLevel: 1,
        lastUpdated: "3 days ago"
      },
      {
        name: "Portal",
        slug: "portal",
        category: "fruits",
        rarity: "legendary",
        type: "natural",
        value: "15M",
        numericValue: "15000000",
        trend: "overpaid",
        demand: 10,
        beliPrice: "1.9M",
        robuxPrice: null,
        imageUrl: "https://i.postimg.cc/DzkWz65v/Portal.png",
        isHot: false,
        hotLevel: 0,
        lastUpdated: "3 days ago"
      },
      {
        name: "Magma",
        slug: "magma",
        category: "fruits",
        rarity: "rare",
        type: "logia",
        value: "1.1M",
        numericValue: "1100000",
        trend: "overpaid",
        demand: 8,
        beliPrice: "960K",
        robuxPrice: null,
        imageUrl: "https://i.postimg.cc/W3VJ58JW/Magma.png",
        isHot: false,
        hotLevel: 0,
        lastUpdated: "3 days ago"
      },
      {
        name: "Light",
        slug: "light",
        category: "fruits",
        rarity: "rare",
        type: "logia",
        value: "800K",
        numericValue: "800000",
        trend: "stable",
        demand: 2,
        beliPrice: "650K",
        robuxPrice: null,
        imageUrl: "https://i.postimg.cc/K8dTMxcy/Light.png",
        isHot: false,
        hotLevel: 0,
        lastUpdated: "3 days ago"
      },
      {
        name: "Diamond",
        slug: "diamond",
        category: "fruits",
        rarity: "uncommon",
        type: "natural",
        value: "1M",
        numericValue: "1000000",
        trend: "stable",
        demand: 2,
        beliPrice: "600K",
        robuxPrice: null,
        imageUrl: "https://i.postimg.cc/3N7CD7Bw/Diamond.png",
        isHot: false,
        hotLevel: 0,
        lastUpdated: "3 days ago"
      },
      {
        name: "Ice",
        slug: "ice",
        category: "fruits",
        rarity: "uncommon",
        type: "logia",
        value: "550K",
        numericValue: "550000",
        trend: "stable",
        demand: 2,
        beliPrice: "350K",
        robuxPrice: null,
        imageUrl: "https://i.postimg.cc/zDjTPs7n/Ice.png",
        isHot: false,
        hotLevel: 0,
        lastUpdated: "3 days ago"
      },
      {
        name: "Flame",
        slug: "flame",
        category: "fruits",
        rarity: "uncommon",
        type: "logia",
        value: "250K",
        numericValue: "250000",
        trend: "stable",
        demand: 1,
        beliPrice: "250K",
        robuxPrice: null,
        imageUrl: "https://i.postimg.cc/y8WhRLF0/Flame.png",
        isHot: false,
        hotLevel: 0,
        lastUpdated: "3 days ago"
      },
      // Common Fruits
      {
        name: "Spin",
        slug: "spin",
        category: "fruits",
        rarity: "common",
        type: "natural",
        value: "7.5K",
        numericValue: "7500",
        trend: "stable",
        demand: 1,
        beliPrice: "7.5K",
        robuxPrice: null,
        imageUrl: "https://i.postimg.cc/jj4jSbLc/Spin.png",
        isHot: false,
        hotLevel: 0,
        lastUpdated: "3 days ago"
      },
      {
        name: "Bomb",
        slug: "bomb",
        category: "fruits",
        rarity: "common",
        type: "natural",
        value: "80K",
        numericValue: "80000",
        trend: "stable",
        demand: 1,
        beliPrice: "80K",
        robuxPrice: null,
        imageUrl: "https://i.postimg.cc/y8NjP1zg/Bomb.png",
        isHot: false,
        hotLevel: 0,
        lastUpdated: "3 days ago"
      },
      {
        name: "Spike",
        slug: "spike",
        category: "fruits",
        rarity: "common",
        type: "natural",
        value: "180K",
        numericValue: "180000",
        trend: "stable",
        demand: 1,
        beliPrice: "180K",
        robuxPrice: null,
        imageUrl: "https://i.postimg.cc/fbNLsLTk/Spike.png",
        isHot: false,
        hotLevel: 0,
        lastUpdated: "3 days ago"
      },
      // More Gamepasses
      {
        name: "2x Mastery",
        slug: "2x-mastery",
        category: "gamepasses",
        rarity: "legendary",
        type: null,
        value: "440M",
        numericValue: "440000000",
        trend: "stable",
        demand: 8,
        beliPrice: null,
        robuxPrice: "800",
        imageUrl: "https://i.postimg.cc/bwqR6H2C/2x-Mastery.png",
        isHot: false,
        hotLevel: 0,
        lastUpdated: "3 days ago"
      },
      {
        name: "Fast Boats",
        slug: "fast-boats",
        category: "gamepasses",
        rarity: "rare",
        type: null,
        value: "150M",
        numericValue: "150000000",
        trend: "stable",
        demand: 6,
        beliPrice: null,
        robuxPrice: "450",
        imageUrl: "https://i.postimg.cc/T3zRq8X7/Fast-Boats.png",
        isHot: false,
        hotLevel: 0,
        lastUpdated: "3 days ago"
      },
      // More Limiteds
      {
        name: "Permanent Dragon Token",
        slug: "permanent-dragon-token",
        category: "limiteds",
        rarity: "mythical",
        type: null,
        value: "2.8B",
        numericValue: "2800000000",
        trend: "overpaid",
        demand: 6,
        beliPrice: null,
        robuxPrice: "N/A",
        imageUrl: "https://i.postimg.cc/59nFmw9g/Permanent-Dragon-Token.png",
        isHot: false,
        hotLevel: 0,
        lastUpdated: "3 days ago"
      }
    ];

    seedItems.forEach(item => {
      const id = randomUUID();
      this.items.set(id, { 
        ...item, 
        id,
        type: item.type || null,
        isHot: item.isHot || false,
        hotLevel: item.hotLevel || 0,
        beliPrice: item.beliPrice || null,
        robuxPrice: item.robuxPrice || null
      });
    });
  }

  async getItems(filters?: ItemFilters): Promise<Item[]> {
    let items = Array.from(this.items.values());

    if (filters?.search) {
      const query = filters.search.toLowerCase();
      items = items.filter(item => 
        item.name.toLowerCase().includes(query) ||
        item.category.toLowerCase().includes(query) ||
        item.rarity.toLowerCase().includes(query)
      );
    }

    if (filters?.category && filters.category !== "all") {
      items = items.filter(item => item.category === filters.category);
    }

    if (filters?.rarity) {
      items = items.filter(item => item.rarity === filters.rarity);
    }

    if (filters?.trend) {
      items = items.filter(item => item.trend === filters.trend);
    }

    if (filters?.valueRange) {
      items = items.filter(item => {
        const value = parseFloat(item.numericValue);
        switch (filters.valueRange) {
          case "1b+":
            return value >= 1000000000;
          case "100m-1b":
            return value >= 100000000 && value < 1000000000;
          case "10m-100m":
            return value >= 10000000 && value < 100000000;
          case "1m-10m":
            return value >= 1000000 && value < 10000000;
          case "under-1m":
            return value < 1000000;
          default:
            return true;
        }
      });
    }

    // Sort items
    if (filters?.sortBy) {
      switch (filters.sortBy) {
        case "value-desc":
          items.sort((a, b) => parseFloat(b.numericValue) - parseFloat(a.numericValue));
          break;
        case "value-asc":
          items.sort((a, b) => parseFloat(a.numericValue) - parseFloat(b.numericValue));
          break;
        case "demand-desc":
          items.sort((a, b) => b.demand - a.demand);
          break;
        case "name-asc":
          items.sort((a, b) => a.name.localeCompare(b.name));
          break;
        default:
          // Default to value descending
          items.sort((a, b) => parseFloat(b.numericValue) - parseFloat(a.numericValue));
      }
    } else {
      // Default sort by value descending
      items.sort((a, b) => parseFloat(b.numericValue) - parseFloat(a.numericValue));
    }

    return items;
  }

  async getItemById(id: string): Promise<Item | undefined> {
    return this.items.get(id);
  }

  async getItemBySlug(slug: string): Promise<Item | undefined> {
    return Array.from(this.items.values()).find(item => item.slug === slug);
  }

  async createItem(insertItem: InsertItem): Promise<Item> {
    const id = randomUUID();
    const item: Item = { 
      ...insertItem, 
      id,
      type: insertItem.type || null,
      isHot: insertItem.isHot || false,
      hotLevel: insertItem.hotLevel || 0,
      beliPrice: insertItem.beliPrice || null,
      robuxPrice: insertItem.robuxPrice || null
    };
    this.items.set(id, item);
    return item;
  }

  async updateItem(id: string, updateData: Partial<InsertItem>): Promise<Item | undefined> {
    const item = this.items.get(id);
    if (!item) return undefined;

    const updatedItem = { ...item, ...updateData };
    this.items.set(id, updatedItem);
    return updatedItem;
  }

  async createTrade(insertTrade: InsertTrade): Promise<Trade> {
    const id = randomUUID();
    const trade: Trade = {
      ...insertTrade,
      id,
      createdAt: new Date().toISOString()
    };
    this.trades.set(id, trade);
    return trade;
  }

  async getTradeById(id: string): Promise<Trade | undefined> {
    return this.trades.get(id);
  }

  async searchItems(query: string): Promise<Item[]> {
    const searchQuery = query.toLowerCase();
    return Array.from(this.items.values()).filter(item =>
      item.name.toLowerCase().includes(searchQuery) ||
      item.category.toLowerCase().includes(searchQuery) ||
      item.rarity.toLowerCase().includes(searchQuery) ||
      (item.type && item.type.toLowerCase().includes(searchQuery))
    );
  }

  async getTrendingItems(): Promise<Item[]> {
    return Array.from(this.items.values())
      .filter(item => item.isHot || item.trend === "soon" || item.demand >= 8)
      .sort((a, b) => {
        // Sort by hot level first, then by demand
        if (a.hotLevel !== b.hotLevel) return (b.hotLevel || 0) - (a.hotLevel || 0);
        return b.demand - a.demand;
      })
      .slice(0, 10);
  }

  async getItemsByCategory(category: string): Promise<Item[]> {
    return Array.from(this.items.values()).filter(item => item.category === category);
  }
}

export const storage = new MemStorage();
