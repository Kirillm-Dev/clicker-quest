import { useGameStore } from '@/lib/gameState';
import { formatNumber } from '@/lib/gameLogic';
import { Button } from '@/components/ui/button';
import { Coins, Zap, Settings, Save } from 'lucide-react';

interface GameHeaderProps {
  onShowSettings: () => void;
}

export function GameHeader({ onShowSettings }: GameHeaderProps) {
  const { coins, energy, saveGame } = useGameStore();
  
  return (
    <header className="sticky top-0 z-50 bg-black/20 backdrop-blur-md border-b border-white/10">
      <div className="max-w-7xl mx-auto px-2 sm:px-4 py-2 sm:py-3">
        <div className="flex flex-col sm:flex-row items-center justify-between gap-3">
          <div className="flex flex-col sm:flex-row items-center space-y-2 sm:space-y-0 sm:space-x-4 lg:space-x-6 w-full sm:w-auto">
            <h1 className="text-lg sm:text-2xl font-bold bg-gradient-to-r from-blue-400 to-purple-400 bg-clip-text text-transparent">
              Idle Empire
            </h1>
            <div className="flex items-center space-x-2 sm:space-x-4">
              <div className="flex items-center bg-gradient-to-r from-yellow-500/20 to-amber-500/20 px-2 sm:px-4 py-1 sm:py-2 rounded-full border border-yellow-500/30">
                <Coins className="text-yellow-400 mr-1 sm:mr-2 h-4 sm:h-5 w-4 sm:w-5" />
                <span className="font-mono text-sm sm:text-xl font-bold">{formatNumber(coins)}</span>
                <span className="text-yellow-400 ml-1 text-xs sm:text-base">coins</span>
              </div>
              <div className="flex items-center bg-gradient-to-r from-emerald-500/20 to-green-500/20 px-2 sm:px-4 py-1 sm:py-2 rounded-full border border-emerald-500/30">
                <Zap className="text-emerald-400 mr-1 sm:mr-2 h-4 sm:h-5 w-4 sm:w-5" />
                <span className="font-mono text-sm sm:text-lg font-bold">{energy}</span>
                <span className="text-emerald-400 ml-1 text-xs sm:text-base">energy</span>
              </div>
            </div>
          </div>
          <div className="flex items-center space-x-2 sm:space-x-3">
            <Button 
              onClick={onShowSettings}
              size="sm"
              className="bg-blue-600 hover:bg-blue-700 text-xs sm:text-sm"
            >
              <Settings className="mr-1 sm:mr-2 h-3 sm:h-4 w-3 sm:w-4" />
              <span className="hidden sm:inline">Settings</span>
              <span className="sm:hidden">⚙</span>
            </Button>
            <Button 
              onClick={saveGame}
              size="sm"
              className="bg-green-600 hover:bg-green-700 text-xs sm:text-sm"
            >
              <Save className="mr-1 sm:mr-2 h-3 sm:h-4 w-3 sm:w-4" />
              <span className="hidden sm:inline">Save</span>
              <span className="sm:hidden">💾</span>
            </Button>
          </div>
        </div>
      </div>
    </header>
  );
}
