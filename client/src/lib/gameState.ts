import { create } from 'zustand';
import { persist } from 'zustand/middleware';
import { UpgradeData, AchievementData, PrestigeUpgrade } from '@shared/schema';

export interface GameStore {
  // Core game state
  coins: number;
  energy: number;
  totalClicks: number;
  clickPower: number;
  coinsPerSecond: number;
  multiplier: number;
  prestige: number;
  prestigePoints: number;
  allTimeCoins: number;
  playTime: number;
  
  // Collections
  upgrades: Record<string, { owned: number; cost: number }>;
  buildings: Record<string, { owned: number; cost: number }>;
  achievements: string[];
  prestigeUpgrades: Record<string, boolean>;
  
  // Settings
  settings: {
    soundEnabled: boolean;
    autoSaveEnabled: boolean;
    notificationsEnabled: boolean;
  };
  
  // UI state
  activeTab: 'clickers' | 'buildings' | 'multipliers';
  notifications: Array<{
    id: string;
    type: 'achievement' | 'upgrade' | 'prestige';
    title: string;
    message: string;
    timestamp: number;
  }>;
  
  // Actions
  performClick: () => void;
  purchaseUpgrade: (upgradeId: string) => boolean;
  purchasePrestigeUpgrade: (upgradeId: string) => boolean;
  performPrestige: () => void;
  unlockAchievement: (achievementId: string) => void;
  addNotification: (notification: Omit<GameStore['notifications'][0], 'id' | 'timestamp'>) => void;
  removeNotification: (id: string) => void;
  setActiveTab: (tab: GameStore['activeTab']) => void;
  updateSettings: (settings: Partial<GameStore['settings']>) => void;
  incrementPlayTime: () => void;
  calculatePassiveIncome: (deltaTime: number) => void;
  resetGame: () => void;
  saveGame: () => void;
  checkAchievements: () => void;
}

const initialState = {
  coins: 0,
  energy: 100,
  totalClicks: 0,
  clickPower: 1,
  coinsPerSecond: 0,
  multiplier: 1,
  prestige: 0,
  prestigePoints: 0,
  allTimeCoins: 0,
  playTime: 0,
  upgrades: {},
  buildings: {},
  achievements: [],
  prestigeUpgrades: {},
  settings: {
    soundEnabled: true,
    autoSaveEnabled: true,
    notificationsEnabled: true,
  },
  activeTab: 'clickers' as const,
  notifications: [],
};

export const useGameStore = create<GameStore>()(
  persist(
    (set, get) => ({
      ...initialState,
      
      performClick: () => {
        const state = get();
        const coinsGained = state.clickPower * state.multiplier;
        
        set({
          coins: state.coins + coinsGained,
          totalClicks: state.totalClicks + 1,
          allTimeCoins: state.allTimeCoins + coinsGained,
        });
        
        // Check for click-based achievements
        const { checkAchievements } = get();
        if (checkAchievements) checkAchievements();
      },
      
      purchaseUpgrade: (upgradeId: string) => {
        const state = get();
        const upgradeData = getUpgradeData(upgradeId);
        if (!upgradeData) return false;
        
        const currentUpgrade = state.upgrades[upgradeId] || { owned: 0, cost: upgradeData.baseCost };
        const cost = currentUpgrade.cost || Math.floor(upgradeData.baseCost * Math.pow(upgradeData.costMultiplier, currentUpgrade.owned));
        
        if (state.coins >= cost) {
          const newOwned = currentUpgrade.owned + 1;
          const newCost = Math.floor(upgradeData.baseCost * Math.pow(upgradeData.costMultiplier, newOwned));
          
          set({
            coins: state.coins - cost,
            upgrades: {
              ...state.upgrades,
              [upgradeId]: { owned: newOwned, cost: newCost }
            }
          });
          
          // Apply upgrade effect
          applyUpgradeEffect(upgradeData, set, get);
          return true;
        }
        return false;
      },
      
      purchasePrestigeUpgrade: (upgradeId: string) => {
        const state = get();
        const upgradeData = getPrestigeUpgradeData(upgradeId);
        
        if (!upgradeData || state.prestigeUpgrades[upgradeId] || state.prestigePoints < upgradeData.cost) {
          return false;
        }
        
        set({
          prestigePoints: state.prestigePoints - upgradeData.cost,
          prestigeUpgrades: {
            ...state.prestigeUpgrades,
            [upgradeId]: true
          }
        });
        
        // Apply prestige upgrade effect
        applyPrestigeUpgradeEffect(upgradeData, set, get);
        return true;
      },
      
      performPrestige: () => {
        const state = get();
        const prestigeGain = calculatePrestigeGain(state.allTimeCoins);
        
        if (prestigeGain > 0) {
          set({
            ...initialState,
            prestige: state.prestige + 1,
            prestigePoints: state.prestigePoints + prestigeGain,
            prestigeUpgrades: state.prestigeUpgrades,
            achievements: state.achievements,
            settings: state.settings,
            playTime: state.playTime,
          });
          
          get().addNotification({
            type: 'prestige',
            title: 'Prestige Complete!',
            message: `Gained ${prestigeGain} Prestige Points`
          });
        }
      },
      
      unlockAchievement: (achievementId: string) => {
        const state = get();
        if (!state.achievements.includes(achievementId)) {
          const achievementData = getAchievementData(achievementId);
          if (achievementData) {
            set({
              achievements: [...state.achievements, achievementId]
            });
            
            get().addNotification({
              type: 'achievement',
              title: 'Achievement Unlocked!',
              message: achievementData.name
            });
            
            // Apply achievement reward
            if (achievementData.reward) {
              applyAchievementReward(achievementData.reward, set, get);
            }
          }
        }
      },
      
      addNotification: (notification) => {
        const id = Math.random().toString(36).substr(2, 9);
        const timestamp = Date.now();
        
        set((state) => ({
          notifications: [...state.notifications, { ...notification, id, timestamp }]
        }));
        
        // Auto-remove after 5 seconds
        setTimeout(() => {
          get().removeNotification(id);
        }, 5000);
      },
      
      removeNotification: (id: string) => {
        set((state) => ({
          notifications: state.notifications.filter(n => n.id !== id)
        }));
      },
      
      setActiveTab: (tab) => set({ activeTab: tab }),
      
      updateSettings: (newSettings) => {
        set((state) => ({
          settings: { ...state.settings, ...newSettings }
        }));
      },
      
      incrementPlayTime: () => {
        set((state) => ({ playTime: state.playTime + 1 }));
      },
      
      calculatePassiveIncome: (deltaTime: number) => {
        const state = get();
        const passiveCoins = (state.coinsPerSecond * deltaTime) / 1000;
        
        if (passiveCoins > 0) {
          set({
            coins: state.coins + passiveCoins,
            allTimeCoins: state.allTimeCoins + passiveCoins,
          });
        }
      },
      
      resetGame: () => {
        set(initialState);
        localStorage.removeItem('game-store');
      },
      
      saveGame: () => {
        // This is handled automatically by zustand persist
        console.log('Game saved!');
      },
      
      // Achievement checking helper
      checkAchievements: () => {
        const state = get();
        
        // Check various achievement conditions
        if (state.totalClicks >= 1000 && !state.achievements.includes('click-master')) {
          get().unlockAchievement('click-master');
        }
        
        if (state.allTimeCoins >= 100000 && !state.achievements.includes('coin-collector')) {
          get().unlockAchievement('coin-collector');
        }
        
        if (Object.values(state.upgrades).some(u => u.owned > 0) && !state.achievements.includes('auto-pioneer')) {
          get().unlockAchievement('auto-pioneer');
        }
      },
    }),
    {
      name: 'game-store',
      partialize: (state) => ({
        coins: state.coins,
        energy: state.energy,
        totalClicks: state.totalClicks,
        clickPower: state.clickPower,
        coinsPerSecond: state.coinsPerSecond,
        multiplier: state.multiplier,
        prestige: state.prestige,
        prestigePoints: state.prestigePoints,
        allTimeCoins: state.allTimeCoins,
        playTime: state.playTime,
        upgrades: state.upgrades,
        buildings: state.buildings,
        achievements: state.achievements,
        prestigeUpgrades: state.prestigeUpgrades,
        settings: state.settings,
      }),
    }
  )
);

// Helper functions
function getUpgradeData(upgradeId: string): UpgradeData | null {
  const upgrades: Record<string, UpgradeData> = {
    'basic-clicker': {
      id: 'basic-clicker',
      name: 'Basic Auto-Clicker',
      description: '+2 clicks per second',
      icon: 'fas fa-hand-pointer',
      baseCost: 50,
      costMultiplier: 1.15,
      effect: { type: 'coinsPerSecond', value: 2 },
      category: 'clickers'
    },
    'power-clicker': {
      id: 'power-clicker',
      name: 'Power Auto-Clicker',
      description: '+8 clicks per second',
      icon: 'fas fa-bolt',
      baseCost: 500,
      costMultiplier: 1.2,
      effect: { type: 'coinsPerSecond', value: 8 },
      category: 'clickers'
    },
    'turbo-clicker': {
      id: 'turbo-clicker',
      name: 'Turbo Clicker',
      description: '+25 clicks per second',
      icon: 'fas fa-rocket',
      baseCost: 2500,
      costMultiplier: 1.25,
      effect: { type: 'coinsPerSecond', value: 25 },
      category: 'clickers',
      unlockRequirement: { type: 'clicks', value: 50000 }
    },
  };
  
  return upgrades[upgradeId] || null;
}

function getAchievementData(achievementId: string): AchievementData | null {
  const achievements: Record<string, AchievementData> = {
    'click-master': {
      id: 'click-master',
      name: 'Click Master',
      description: '1,000 clicks reached',
      icon: 'fas fa-trophy',
      requirement: { type: 'clicks', value: 1000 },
      reward: { type: 'clickPower', value: 1 }
    },
    'coin-collector': {
      id: 'coin-collector',
      name: 'Coin Collector',
      description: '100K coins earned',
      icon: 'fas fa-medal',
      requirement: { type: 'coins', value: 100000 },
      reward: { type: 'multiplier', value: 0.1 }
    },
    'auto-pioneer': {
      id: 'auto-pioneer',
      name: 'Auto Pioneer',
      description: 'First auto-clicker bought',
      icon: 'fas fa-star',
      requirement: { type: 'upgrades', value: 1 }
    }
  };
  
  return achievements[achievementId] || null;
}

function getPrestigeUpgradeData(upgradeId: string): PrestigeUpgrade | null {
  const upgrades: Record<string, PrestigeUpgrade> = {
    'golden-touch': {
      id: 'golden-touch',
      name: 'Golden Touch',
      description: '+10% click power permanently',
      cost: 25,
      effect: { type: 'clickPowerMultiplier', value: 0.1 },
      purchased: false
    },
    'speed-boost': {
      id: 'speed-boost',
      name: 'Speed Boost',
      description: 'Auto-clickers work 20% faster',
      cost: 40,
      effect: { type: 'autoClickerSpeed', value: 0.2 },
      purchased: false
    }
  };
  
  return upgrades[upgradeId] || null;
}

function applyUpgradeEffect(upgrade: UpgradeData, set: any, get: any) {
  const state = get();
  
  switch (upgrade.effect.type) {
    case 'clickPower':
      set({ clickPower: state.clickPower + upgrade.effect.value });
      break;
    case 'coinsPerSecond':
      set({ coinsPerSecond: state.coinsPerSecond + upgrade.effect.value });
      break;
    case 'multiplier':
      set({ multiplier: state.multiplier + upgrade.effect.value });
      break;
  }
}

function applyPrestigeUpgradeEffect(upgrade: PrestigeUpgrade, set: any, get: any) {
  const state = get();
  
  switch (upgrade.effect.type) {
    case 'clickPowerMultiplier':
      set({ clickPower: Math.floor(state.clickPower * (1 + upgrade.effect.value)) });
      break;
    case 'autoClickerSpeed':
      set({ coinsPerSecond: state.coinsPerSecond * (1 + upgrade.effect.value) });
      break;
    case 'coinMultiplier':
      set({ multiplier: state.multiplier * (1 + upgrade.effect.value) });
      break;
  }
}

function applyAchievementReward(reward: any, set: any, get: any) {
  const state = get();
  
  switch (reward.type) {
    case 'clickPower':
      set({ clickPower: state.clickPower + reward.value });
      break;
    case 'multiplier':
      set({ multiplier: state.multiplier + reward.value });
      break;
    case 'prestigePoints':
      set({ prestigePoints: state.prestigePoints + reward.value });
      break;
  }
}

function calculatePrestigeGain(allTimeCoins: number): number {
  return Math.floor(Math.sqrt(allTimeCoins / 1000000));
}
