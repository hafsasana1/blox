import type { Express } from "express";
import { createServer, type Server } from "http";
import { storage } from "./storage";
import { itemFiltersSchema } from "@shared/schema";

export async function registerRoutes(app: Express): Promise<Server> {
  // Get all items with filtering
  app.get("/api/items", async (req, res) => {
    try {
      const filters = itemFiltersSchema.parse(req.query);
      const items = await storage.getItems(filters);
      res.json(items);
    } catch (error) {
      res.status(400).json({ message: "Invalid filters", error });
    }
  });

  // Get item by ID
  app.get("/api/items/:id", async (req, res) => {
    try {
      const item = await storage.getItemById(req.params.id);
      if (!item) {
        return res.status(404).json({ message: "Item not found" });
      }
      res.json(item);
    } catch (error) {
      res.status(500).json({ message: "Internal server error", error });
    }
  });

  // Get item by slug
  app.get("/api/items/slug/:slug", async (req, res) => {
    try {
      const item = await storage.getItemBySlug(req.params.slug);
      if (!item) {
        return res.status(404).json({ message: "Item not found" });
      }
      res.json(item);
    } catch (error) {
      res.status(500).json({ message: "Internal server error", error });
    }
  });

  // Search items
  app.get("/api/search", async (req, res) => {
    try {
      const query = req.query.q as string;
      if (!query) {
        return res.status(400).json({ message: "Search query is required" });
      }
      const items = await storage.searchItems(query);
      res.json(items);
    } catch (error) {
      res.status(500).json({ message: "Internal server error", error });
    }
  });

  // Get trending items
  app.get("/api/trending", async (req, res) => {
    try {
      const items = await storage.getTrendingItems();
      res.json(items);
    } catch (error) {
      res.status(500).json({ message: "Internal server error", error });
    }
  });

  // Get items by category
  app.get("/api/categories/:category", async (req, res) => {
    try {
      const items = await storage.getItemsByCategory(req.params.category);
      res.json(items);
    } catch (error) {
      res.status(500).json({ message: "Internal server error", error });
    }
  });

  // Calculate trade
  app.post("/api/calculate-trade", async (req, res) => {
    try {
      const { yourItems, theirItems } = req.body;
      
      if (!Array.isArray(yourItems) || !Array.isArray(theirItems)) {
        return res.status(400).json({ message: "Invalid items format" });
      }

      // Calculate total values
      let yourTotalValue = 0;
      let theirTotalValue = 0;
      let yourTotalDemand = 0;
      let theirTotalDemand = 0;

      for (const itemId of yourItems) {
        const item = await storage.getItemById(itemId);
        if (item) {
          yourTotalValue += parseFloat(item.numericValue);
          yourTotalDemand += item.demand;
        }
      }

      for (const itemId of theirItems) {
        const item = await storage.getItemById(itemId);
        if (item) {
          theirTotalValue += parseFloat(item.numericValue);
          theirTotalDemand += item.demand;
        }
      }

      // Calculate averages
      const yourAvgDemand = yourItems.length > 0 ? yourTotalDemand / yourItems.length : 0;
      const theirAvgDemand = theirItems.length > 0 ? theirTotalDemand / theirItems.length : 0;

      // Calculate fairness (simplified)
      const valueDifference = yourTotalValue - theirTotalValue;
      const valueDifferencePercent = theirTotalValue > 0 ? (valueDifference / theirTotalValue) * 100 : 0;

      let fairnessRating: 'w' | 'f' | 'l';
      if (valueDifferencePercent > 10) {
        fairnessRating = 'l'; // Loss for you
      } else if (valueDifferencePercent < -10) {
        fairnessRating = 'w'; // Win for you
      } else {
        fairnessRating = 'f'; // Fair
      }

      const result = {
        yourTotalValue,
        theirTotalValue,
        yourAvgDemand,
        theirAvgDemand,
        valueDifference,
        valueDifferencePercent,
        fairnessRating,
        recommendation: fairnessRating === 'w' ? 'accept' : fairnessRating === 'f' ? 'consider' : 'decline'
      };

      res.json(result);
    } catch (error) {
      res.status(500).json({ message: "Internal server error", error });
    }
  });

  const httpServer = createServer(app);
  return httpServer;
}
