import { useEffect, useState } from 'react';
import { useGameStore } from '@/lib/gameState';
import { gameEngine, formatNumber, formatTime } from '@/lib/gameLogic';
import { GameHeader } from '@/components/game/GameHeader';
import { MainClickArea } from '@/components/game/MainClickArea';
import { UpgradeShop } from '@/components/game/UpgradeShop';
import { PrestigePanel } from '@/components/game/PrestigePanel';
import { AchievementSystem } from '@/components/game/AchievementSystem';
import { SettingsModal } from '@/components/game/SettingsModal';
import { NotificationSystem } from '@/components/game/NotificationSystem';
import { Card, CardContent } from '@/components/ui/card';

export default function Game() {
  const [showSettings, setShowSettings] = useState(false);
  const { 
    allTimeCoins, 
    playTime, 
    upgrades, 
    achievements 
  } = useGameStore();
  
  useEffect(() => {
    // Start the game engine
    gameEngine.start();
    
    return () => {
      gameEngine.stop();
    };
  }, []);
  
  const buildingsOwned = Object.values(upgrades).reduce((sum, u) => sum + u.owned, 0);
  const upgradesPurchased = Object.keys(upgrades).length;
  
  return (
    <div className="bg-gradient-to-br from-slate-900 via-purple-900 to-slate-900 min-h-screen font-sans text-white overflow-x-hidden">
      <GameHeader onShowSettings={() => setShowSettings(true)} />
      
      <div className="max-w-7xl mx-auto px-2 sm:px-4 py-3 sm:py-6">
        <div className="grid grid-cols-1 lg:grid-cols-3 gap-3 sm:gap-6">
          <div className="lg:col-span-2">
            <MainClickArea />
          </div>
          
          {/* Right Sidebar */}
          <div className="space-y-3 sm:space-y-6">
            <UpgradeShop />
            
            {/* Mobile-optimized stats and panels */}
            <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-1 gap-3 sm:gap-6">
              <PrestigePanel />
              <AchievementSystem />
            </div>
            
            {/* Quick Stats Panel */}
            <Card className="bg-gradient-to-br from-slate-800/50 to-slate-900/50 backdrop-blur-sm border-white/10">
              <CardContent className="p-3 sm:p-6">
                <h3 className="text-lg sm:text-xl font-bold mb-3 sm:mb-4">Quick Stats</h3>
                <div className="space-y-2 sm:space-y-3">
                  <div className="flex justify-between text-sm sm:text-base">
                    <span className="text-gray-400">All-Time Coins:</span>
                    <span className="font-mono font-bold">{formatNumber(allTimeCoins)}</span>
                  </div>
                  <div className="flex justify-between text-sm sm:text-base">
                    <span className="text-gray-400">Play Time:</span>
                    <span className="font-mono">{formatTime(playTime)}</span>
                  </div>
                  <div className="flex justify-between text-sm sm:text-base">
                    <span className="text-gray-400">Buildings Owned:</span>
                    <span className="font-mono">{buildingsOwned}</span>
                  </div>
                  <div className="flex justify-between text-sm sm:text-base">
                    <span className="text-gray-400">Upgrades Purchased:</span>
                    <span className="font-mono">{upgradesPurchased}</span>
                  </div>
                  <div className="flex justify-between text-sm sm:text-base">
                    <span className="text-gray-400">Achievements:</span>
                    <span className="font-mono">{achievements.length}</span>
                  </div>
                </div>
              </CardContent>
            </Card>
          </div>
        </div>
      </div>
      
      <SettingsModal open={showSettings} onClose={() => setShowSettings(false)} />
      <NotificationSystem />
    </div>
  );
}
