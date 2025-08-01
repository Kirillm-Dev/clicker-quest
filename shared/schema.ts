import { sql } from "drizzle-orm";
import { pgTable, text, varchar, integer, real, boolean, jsonb } from "drizzle-orm/pg-core";
import { createInsertSchema } from "drizzle-zod";
import { z } from "zod";

export const gameStates = pgTable("game_states", {
  id: varchar("id").primaryKey().default(sql`gen_random_uuid()`),
  playerId: text("player_id").notNull().unique(),
  coins: real("coins").notNull().default(0),
  energy: integer("energy").notNull().default(100),
  totalClicks: integer("total_clicks").notNull().default(0),
  clickPower: integer("click_power").notNull().default(1),
  coinsPerSecond: real("coins_per_second").notNull().default(0),
  multiplier: real("multiplier").notNull().default(1),
  prestige: integer("prestige").notNull().default(0),
  prestigePoints: integer("prestige_points").notNull().default(0),
  allTimeCoins: real("all_time_coins").notNull().default(0),
  playTime: integer("play_time").notNull().default(0),
  upgrades: jsonb("upgrades").notNull().default({}),
  buildings: jsonb("buildings").notNull().default({}),
  achievements: jsonb("achievements").notNull().default([]),
  settings: jsonb("settings").notNull().default({}),
  lastSave: integer("last_save").notNull().default(0),
});

export const insertGameStateSchema = createInsertSchema(gameStates).omit({
  id: true,
});

export type InsertGameState = z.infer<typeof insertGameStateSchema>;
export type GameState = typeof gameStates.$inferSelect;

// Game data types
export interface UpgradeData {
  id: string;
  name: string;
  description: string;
  icon: string;
  baseCost: number;
  costMultiplier: number;
  effect: {
    type: 'clickPower' | 'autoClick' | 'multiplier' | 'coinsPerSecond';
    value: number;
  };
  category: 'clickers' | 'buildings' | 'multipliers';
  unlockRequirement?: {
    type: 'clicks' | 'coins' | 'prestige' | 'achievement';
    value: number;
  };
}

export interface AchievementData {
  id: string;
  name: string;
  description: string;
  icon: string;
  requirement: {
    type: 'clicks' | 'coins' | 'upgrades' | 'prestige' | 'buildings';
    value: number;
  };
  reward?: {
    type: 'clickPower' | 'multiplier' | 'prestigePoints';
    value: number;
  };
}

export interface PrestigeUpgrade {
  id: string;
  name: string;
  description: string;
  cost: number;
  effect: {
    type: 'clickPowerMultiplier' | 'autoClickerSpeed' | 'coinMultiplier';
    value: number;
  };
  purchased: boolean;
}
