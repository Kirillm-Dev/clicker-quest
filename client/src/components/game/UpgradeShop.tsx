import { useGameStore } from '@/lib/gameState';
import { formatNumber } from '@/lib/gameLogic';
import { Button } from '@/components/ui/button';
import { Card, CardContent } from '@/components/ui/card';
import { Tabs, TabsContent, TabsList, TabsTrigger } from '@/components/ui/tabs';
import { MousePointer, Factory, TrendingUp, Lock } from 'lucide-react';

export function UpgradeShop() {
  const { 
    coins, 
    upgrades, 
    totalClicks,
    activeTab, 
    setActiveTab, 
    purchaseUpgrade, 
    addNotification 
  } = useGameStore();
  
  const upgradeData = [
    {
      id: 'basic-clicker',
      name: 'Basic Auto-Clicker',
      description: '+2 clicks per second',
      icon: MousePointer,
      baseCost: 50,
      costMultiplier: 1.15,
      category: 'clickers' as const
    },
    {
      id: 'power-clicker',
      name: 'Power Auto-Clicker', 
      description: '+8 clicks per second',
      icon: Factory,
      baseCost: 500,
      costMultiplier: 1.2,
      category: 'clickers' as const
    },
    {
      id: 'turbo-clicker',
      name: 'Turbo Clicker',
      description: '+25 clicks per second',
      icon: TrendingUp,
      baseCost: 2500,
      costMultiplier: 1.25,
      category: 'clickers' as const,
      unlockRequirement: 50000
    }
  ];
  
  const handleUpgradePurchase = (upgradeId: string) => {
    const success = purchaseUpgrade(upgradeId);
    if (success) {
      addNotification({
        type: 'upgrade',
        title: 'Upgrade Purchased!',
        message: upgradeData.find(u => u.id === upgradeId)?.name || 'Unknown upgrade'
      });
    }
  };
  
  const getUpgradeCost = (upgrade: typeof upgradeData[0]) => {
    const currentUpgrade = upgrades[upgrade.id];
    if (currentUpgrade && currentUpgrade.cost) {
      return currentUpgrade.cost;
    }
    const owned = currentUpgrade?.owned || 0;
    return Math.floor(upgrade.baseCost * Math.pow(upgrade.costMultiplier, owned));
  };
  
  const isUpgradeUnlocked = (upgrade: typeof upgradeData[0]) => {
    if (!upgrade.unlockRequirement) return true;
    return totalClicks >= upgrade.unlockRequirement;
  };
  
  const canAffordUpgrade = (upgrade: typeof upgradeData[0]) => {
    return coins >= getUpgradeCost(upgrade);
  };
  
  return (
    <Card className="bg-gradient-to-br from-slate-800/50 to-slate-900/50 backdrop-blur-sm border-white/10">
      <CardContent className="p-3 sm:p-6">
        <h3 className="text-lg sm:text-2xl font-bold mb-3 sm:mb-4">Upgrades Shop</h3>
        
        <Tabs value={activeTab} onValueChange={(value) => setActiveTab(value as any)} className="w-full">
          <TabsList className="grid w-full grid-cols-3 bg-slate-800/30 text-xs sm:text-sm">
            <TabsTrigger value="clickers" className="flex items-center gap-1 sm:gap-2 p-2 sm:p-3">
              <MousePointer className="h-3 w-3 sm:h-4 sm:w-4" />
              <span className="hidden sm:inline">Clickers</span>
              <span className="sm:hidden">Click</span>
            </TabsTrigger>
            <TabsTrigger value="buildings" className="flex items-center gap-1 sm:gap-2 p-2 sm:p-3">
              <Factory className="h-3 w-3 sm:h-4 sm:w-4" />
              <span className="hidden sm:inline">Buildings</span>
              <span className="sm:hidden">Build</span>
            </TabsTrigger>
            <TabsTrigger value="multipliers" className="flex items-center gap-1 sm:gap-2 p-2 sm:p-3">
              <TrendingUp className="h-3 w-3 sm:h-4 sm:w-4" />
              <span className="hidden sm:inline">Boosts</span>
              <span className="sm:hidden">Boost</span>
            </TabsTrigger>
          </TabsList>
          
          <TabsContent value="clickers" className="space-y-3 mt-6">
            {upgradeData.filter(u => u.category === 'clickers').map((upgrade) => {
              const owned = upgrades[upgrade.id]?.owned || 0;
              const cost = getUpgradeCost(upgrade);
              const unlocked = isUpgradeUnlocked(upgrade);
              const canAfford = canAffordUpgrade(upgrade);
              
              return (
                <Card 
                  key={upgrade.id}
                  className={`bg-slate-800/50 transition-colors cursor-pointer ${
                    unlocked && canAfford 
                      ? 'border-blue-500/30 hover:border-blue-500/50' 
                      : unlocked 
                      ? 'border-white/10 hover:border-white/20' 
                      : 'border-red-500/30 opacity-60'
                  }`}
                  onClick={() => unlocked && canAfford && handleUpgradePurchase(upgrade.id)}
                >
                  <CardContent className="p-4">
                    <div className="flex items-center justify-between">
                      <div className="flex items-center space-x-3">
                        <div className={`w-12 h-12 rounded-lg flex items-center justify-center ${
                          unlocked 
                            ? 'bg-gradient-to-br from-blue-500 to-blue-600' 
                            : 'bg-gradient-to-br from-red-500 to-red-600'
                        }`}>
                          {unlocked ? (
                            <upgrade.icon className="h-6 w-6 text-white" />
                          ) : (
                            <Lock className="h-6 w-6 text-white" />
                          )}
                        </div>
                        <div>
                          <h4 className="font-bold">{upgrade.name}</h4>
                          <p className="text-sm text-gray-400">{upgrade.description}</p>
                          {unlocked ? (
                            <p className="text-xs text-green-400">Owned: {owned}</p>
                          ) : (
                            <p className="text-xs text-red-400">
                              Requires: {formatNumber(upgrade.unlockRequirement!)} total clicks
                            </p>
                          )}
                        </div>
                      </div>
                      <div className="text-right">
                        <div className={`font-mono font-bold ${
                          canAfford && unlocked ? 'text-yellow-400' : 'text-gray-500'
                        }`}>
                          {formatNumber(cost)}
                        </div>
                        <div className="text-xs text-gray-400">coins</div>
                      </div>
                    </div>
                  </CardContent>
                </Card>
              );
            })}
          </TabsContent>
          
          <TabsContent value="buildings" className="space-y-3 mt-6">
            <div className="text-center text-gray-400 py-8">
              Buildings coming soon!
            </div>
          </TabsContent>
          
          <TabsContent value="multipliers" className="space-y-3 mt-6">
            <div className="text-center text-gray-400 py-8">
              Multiplier upgrades coming soon!
            </div>
          </TabsContent>
        </Tabs>
      </CardContent>
    </Card>
  );
}
