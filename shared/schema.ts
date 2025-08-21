import { sql } from "drizzle-orm";
import { pgTable, text, varchar, integer, boolean, decimal } from "drizzle-orm/pg-core";
import { createInsertSchema } from "drizzle-zod";
import { z } from "zod";

export const items = pgTable("items", {
  id: varchar("id").primaryKey().default(sql`gen_random_uuid()`),
  name: text("name").notNull(),
  slug: text("slug").notNull().unique(),
  category: text("category").notNull(), // 'fruits' | 'gamepasses' | 'limiteds'
  rarity: text("rarity").notNull(), // 'mythical' | 'legendary' | 'rare' | 'uncommon' | 'common'
  type: text("type"), // 'beast' | 'logia' | 'natural' | 'elemental' for fruits
  value: text("value").notNull(), // Store as string for large numbers like "1.3B"
  numericValue: decimal("numeric_value", { precision: 20, scale: 2 }).notNull(),
  trend: text("trend").notNull(), // 'overpaid' | 'stable' | 'underpaid' | 'soon'
  demand: integer("demand").notNull(), // 1-10
  beliPrice: text("beli_price"), // For fruits
  robuxPrice: text("robux_price"), // For gamepasses/limiteds
  imageUrl: text("image_url").notNull(),
  isHot: boolean("is_hot").default(false),
  hotLevel: integer("hot_level").default(0), // 0-3 for fire indicators
  lastUpdated: text("last_updated").notNull(),
});

export const trades = pgTable("trades", {
  id: varchar("id").primaryKey().default(sql`gen_random_uuid()`),
  yourItems: text("your_items").notNull(), // JSON array of item IDs
  theirItems: text("their_items").notNull(), // JSON array of item IDs
  yourTotalValue: decimal("your_total_value", { precision: 20, scale: 2 }).notNull(),
  theirTotalValue: decimal("their_total_value", { precision: 20, scale: 2 }).notNull(),
  fairnessRating: text("fairness_rating").notNull(), // 'w' | 'f' | 'l'
  createdAt: text("created_at").notNull(),
});

export const insertItemSchema = createInsertSchema(items).omit({
  id: true,
});

export const insertTradeSchema = createInsertSchema(trades).omit({
  id: true,
  createdAt: true,
});

export type InsertItem = z.infer<typeof insertItemSchema>;
export type Item = typeof items.$inferSelect;
export type InsertTrade = z.infer<typeof insertTradeSchema>;
export type Trade = typeof trades.$inferSelect;

// Filter schemas
export const itemFiltersSchema = z.object({
  search: z.string().optional(),
  category: z.enum(["all", "fruits", "gamepasses", "limiteds"]).optional(),
  rarity: z.enum(["mythical", "legendary", "rare", "uncommon", "common"]).optional(),
  valueRange: z.enum(["1b+", "100m-1b", "10m-100m", "1m-10m", "under-1m"]).optional(),
  trend: z.enum(["overpaid", "stable", "underpaid", "soon"]).optional(),
  sortBy: z.enum(["value-desc", "value-asc", "demand-desc", "name-asc", "updated-desc"]).optional(),
});

export type ItemFilters = z.infer<typeof itemFiltersSchema>;
