import { type GameState, type InsertGameState } from "@shared/schema";
import { randomUUID } from "crypto";

// modify the interface with any CRUD methods
// you might need

export interface IStorage {
  getGameState(playerId: string): Promise<GameState | undefined>;
  createGameState(gameState: InsertGameState): Promise<GameState>;
  updateGameState(playerId: string, gameState: Partial<GameState>): Promise<GameState | undefined>;
  deleteGameState(playerId: string): Promise<boolean>;
}

export class MemStorage implements IStorage {
  private gameStates: Map<string, GameState>;

  constructor() {
    this.gameStates = new Map();
  }

  async getGameState(playerId: string): Promise<GameState | undefined> {
    return Array.from(this.gameStates.values()).find(
      (state) => state.playerId === playerId,
    );
  }

  async createGameState(insertGameState: InsertGameState): Promise<GameState> {
    const id = randomUUID();
    const gameState: GameState = { 
      id,
      playerId: insertGameState.playerId,
      coins: insertGameState.coins ?? 0,
      energy: insertGameState.energy ?? 100,
      totalClicks: insertGameState.totalClicks ?? 0,
      clickPower: insertGameState.clickPower ?? 1,
      coinsPerSecond: insertGameState.coinsPerSecond ?? 0,
      multiplier: insertGameState.multiplier ?? 1,
      prestige: insertGameState.prestige ?? 0,
      prestigePoints: insertGameState.prestigePoints ?? 0,
      allTimeCoins: insertGameState.allTimeCoins ?? 0,
      playTime: insertGameState.playTime ?? 0,
      upgrades: insertGameState.upgrades ?? {},
      buildings: insertGameState.buildings ?? {},
      achievements: insertGameState.achievements ?? [],
      settings: insertGameState.settings ?? {},
      lastSave: insertGameState.lastSave ?? 0,
    };
    this.gameStates.set(id, gameState);
    return gameState;
  }

  async updateGameState(playerId: string, updates: Partial<GameState>): Promise<GameState | undefined> {
    const existing = await this.getGameState(playerId);
    if (!existing) return undefined;
    
    const updated = { ...existing, ...updates };
    this.gameStates.set(existing.id, updated);
    return updated;
  }

  async deleteGameState(playerId: string): Promise<boolean> {
    const existing = await this.getGameState(playerId);
    if (!existing) return false;
    
    return this.gameStates.delete(existing.id);
  }
}

export const storage = new MemStorage();
