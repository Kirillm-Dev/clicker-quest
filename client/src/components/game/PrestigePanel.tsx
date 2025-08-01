import { useGameStore } from '@/lib/gameState';
import { formatNumber } from '@/lib/gameLogic';
import { Button } from '@/components/ui/button';
import { Card, CardContent } from '@/components/ui/card';
import { Crown, RotateCcw } from 'lucide-react';

export function PrestigePanel() {
  const { 
    prestigePoints, 
    allTimeCoins, 
    prestigeUpgrades,
    performPrestige, 
    purchasePrestigeUpgrade 
  } = useGameStore();
  
  const calculatePrestigeGain = (coins: number) => {
    return Math.floor(Math.sqrt(coins / 1000000));
  };
  
  const prestigeGain = calculatePrestigeGain(allTimeCoins);
  
  const prestigeUpgradeData = [
    {
      id: 'golden-touch',
      name: 'Golden Touch',
      description: '+10% click power permanently',
      cost: 25
    },
    {
      id: 'speed-boost',
      name: 'Speed Boost',
      description: 'Auto-clickers work 20% faster',
      cost: 40
    }
  ];
  
  return (
    <Card className="bg-gradient-to-br from-yellow-500/10 to-orange-500/10 backdrop-blur-sm border-yellow-500/30">
      <CardContent className="p-6">
        <div className="flex items-center mb-4">
          <Crown className="text-yellow-400 h-6 w-6 mr-3" />
          <h3 className="text-2xl font-bold">Prestige System</h3>
        </div>
        
        <div className="space-y-4">
          <div className="text-center">
            <div className="text-4xl font-mono font-bold text-yellow-400 mb-2">
              {formatNumber(prestigePoints)}
            </div>
            <div className="text-sm text-gray-400">Prestige Points Available</div>
          </div>
          
          <Card className="bg-slate-800/50 border-yellow-500/20">
            <CardContent className="p-4">
              <p className="text-sm text-gray-300 mb-3">
                Reset your progress to gain permanent multipliers and unlock new features!
              </p>
              <div className="text-center">
                <div className="text-lg font-bold text-yellow-400 mb-2">
                  +{prestigeGain} Prestige Points
                </div>
                <Button
                  onClick={performPrestige}
                  disabled={prestigeGain === 0}
                  className="w-full bg-gradient-to-r from-yellow-500 to-orange-500 hover:from-yellow-600 hover:to-orange-600"
                >
                  <RotateCcw className="mr-2 h-4 w-4" />
                  Prestige Now!
                </Button>
              </div>
            </CardContent>
          </Card>
          
          {/* Prestige Upgrades */}
          <div className="space-y-2">
            <h4 className="font-bold text-yellow-400">Prestige Upgrades</h4>
            {prestigeUpgradeData.map((upgrade) => {
              const isPurchased = prestigeUpgrades[upgrade.id];
              const canAfford = prestigePoints >= upgrade.cost;
              
              return (
                <Card 
                  key={upgrade.id}
                  className="bg-slate-800/50 border-yellow-500/20"
                >
                  <CardContent className="p-3">
                    <div className="flex justify-between items-center">
                      <div>
                        <div className="font-medium">{upgrade.name}</div>
                        <div className="text-xs text-gray-400">{upgrade.description}</div>
                      </div>
                      <Button
                        size="sm"
                        disabled={isPurchased || !canAfford}
                        onClick={() => purchasePrestigeUpgrade(upgrade.id)}
                        className="bg-yellow-600 hover:bg-yellow-700"
                      >
                        {isPurchased ? 'Owned' : `${upgrade.cost} PP`}
                      </Button>
                    </div>
                  </CardContent>
                </Card>
              );
            })}
          </div>
        </div>
      </CardContent>
    </Card>
  );
}
