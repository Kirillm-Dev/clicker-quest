import { useRef } from 'react';
import { useGameStore } from '@/lib/gameState';
import { formatNumber, createClickParticle, playClickSound } from '@/lib/gameLogic';
import { Progress } from '@/components/ui/progress';
import { Card, CardContent } from '@/components/ui/card';
import { Gem } from 'lucide-react';

export function MainClickArea() {
  const clickButtonRef = useRef<HTMLButtonElement>(null);
  const particlesRef = useRef<HTMLDivElement>(null);
  
  const {
    totalClicks,
    coinsPerSecond,
    multiplier,
    prestige,
    clickPower,
    performClick,
    settings,
    achievements
  } = useGameStore();
  
  const handleMainClick = (e: React.MouseEvent<HTMLButtonElement>) => {
    performClick();
    
    if (settings.soundEnabled) {
      playClickSound();
    }
    
    // Add visual feedback
    const button = e.currentTarget;
    button.classList.add('animate-pulse');
    setTimeout(() => {
      button.classList.remove('animate-pulse');
    }, 200);
    
    // Create particle effect
    if (particlesRef.current) {
      const rect = button.getBoundingClientRect();
      const x = e.clientX - rect.left;
      const y = e.clientY - rect.top;
      const value = clickPower * multiplier;
      
      const particle = createClickParticle(x, y, value);
      particlesRef.current.appendChild(particle);
      
      setTimeout(() => {
        if (particlesRef.current?.contains(particle)) {
          particlesRef.current.removeChild(particle);
        }
      }, 1100);
    }
  };
  
  const nextUnlockProgress = Math.min((totalClicks / 50000) * 100, 100);
  const prestigeProgress = Math.min((totalClicks / 1000000) * 100, 100);
  
  return (
    <div className="space-y-3 sm:space-y-6">
      {/* Main Clicking Area */}
      <Card className="bg-gradient-to-br from-slate-800/50 to-slate-900/50 backdrop-blur-sm border-white/10">
        <CardContent className="p-4 sm:p-8">
          <div className="text-center">
            <h2 className="text-xl sm:text-3xl font-bold mb-2">Click the Crystal!</h2>
            <p className="text-gray-400 mb-4 sm:mb-8 text-sm sm:text-base">
              Each click generates <span className="text-yellow-400 font-bold">{formatNumber(clickPower * multiplier)}</span> coins
            </p>
            
            {/* Main Click Button */}
            <div className="relative flex justify-center mb-4 sm:mb-8">
              <button
                ref={clickButtonRef}
                onClick={handleMainClick}
                className="relative w-32 h-32 sm:w-48 sm:h-48 bg-gradient-to-br from-blue-500 to-purple-600 rounded-full shadow-2xl hover:shadow-blue-500/25 transform hover:scale-105 active:scale-95 transition-all duration-200 group touch-manipulation"
              >
                <div className="absolute inset-2 sm:inset-4 bg-gradient-to-br from-blue-400 to-purple-500 rounded-full animate-pulse"></div>
                <div className="absolute inset-4 sm:inset-8 bg-gradient-to-br from-blue-300 to-purple-400 rounded-full"></div>
                <Gem className="h-8 w-8 sm:h-16 sm:w-16 text-white relative z-10 group-active:scale-90 transition-transform mx-auto" />
                
                {/* Particles container */}
                <div ref={particlesRef} className="absolute inset-0 pointer-events-none" />
              </button>
            </div>
            
            {/* Click Stats */}
            <div className="grid grid-cols-2 lg:grid-cols-4 gap-2 sm:gap-4">
              <Card className="bg-slate-800/50 border-white/10">
                <CardContent className="p-2 sm:p-4">
                  <div className="text-lg sm:text-2xl font-mono font-bold text-blue-400">{formatNumber(totalClicks)}</div>
                  <div className="text-xs sm:text-sm text-gray-400">Total Clicks</div>
                </CardContent>
              </Card>
              
              <Card className="bg-slate-800/50 border-white/10">
                <CardContent className="p-2 sm:p-4">
                  <div className="text-lg sm:text-2xl font-mono font-bold text-green-400">{formatNumber(coinsPerSecond)}</div>
                  <div className="text-xs sm:text-sm text-gray-400">Per Second</div>
                </CardContent>
              </Card>
              
              <Card className="bg-slate-800/50 border-white/10">
                <CardContent className="p-2 sm:p-4">
                  <div className="text-lg sm:text-2xl font-mono font-bold text-purple-400">x{multiplier.toFixed(1)}</div>
                  <div className="text-xs sm:text-sm text-gray-400">Multiplier</div>
                </CardContent>
              </Card>
              
              <Card className="bg-slate-800/50 border-white/10">
                <CardContent className="p-2 sm:p-4">
                  <div className="text-lg sm:text-2xl font-mono font-bold text-yellow-400">{prestige}</div>
                  <div className="text-xs sm:text-sm text-gray-400">Prestige</div>
                </CardContent>
              </Card>
            </div>
          </div>
        </CardContent>
      </Card>
      
      {/* Progress and Achievements */}
      <Card className="bg-gradient-to-br from-slate-800/50 to-slate-900/50 backdrop-blur-sm border-white/10">
        <CardContent className="p-3 sm:p-6">
          <div className="flex flex-col sm:flex-row sm:items-center sm:justify-between mb-4 sm:mb-6 gap-2">
            <h3 className="text-lg sm:text-2xl font-bold">Progress & Achievements</h3>
            <span className="text-xs sm:text-sm text-gray-400">{achievements.length}/25 Achievements</span>
          </div>
          
          {/* Progress Bars */}
          <div className="space-y-3 sm:space-y-4 mb-4 sm:mb-6">
            <div>
              <div className="flex justify-between items-center mb-2">
                <span className="text-xs sm:text-sm font-medium">Next Upgrade Unlock</span>
                <span className="text-xs sm:text-sm text-gray-400">{formatNumber(totalClicks)} / 50,000</span>
              </div>
              <Progress value={nextUnlockProgress} className="h-2 sm:h-3" />
            </div>
            
            <div>
              <div className="flex justify-between items-center mb-2">
                <span className="text-xs sm:text-sm font-medium">Prestige Progress</span>
                <span className="text-xs sm:text-sm text-gray-400">{prestigeProgress.toFixed(0)}%</span>
              </div>
              <Progress value={prestigeProgress} className="h-2 sm:h-3" />
            </div>
          </div>
          
          {/* Recent Achievements */}
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-2 sm:gap-3">
            {achievements.slice(-3).map((achievementId) => (
              <div key={achievementId} className="bg-gradient-to-r from-green-500/20 to-emerald-500/20 rounded-lg p-2 sm:p-3 border border-green-500/30">
                <div className="flex items-center">
                  <div className="text-yellow-400 mr-2 sm:mr-3 text-sm sm:text-base">🏆</div>
                  <div>
                    <div className="font-medium text-xs sm:text-sm">Achievement</div>
                    <div className="text-xs text-gray-400 truncate">{achievementId}</div>
                  </div>
                </div>
              </div>
            ))}
          </div>
        </CardContent>
      </Card>
    </div>
  );
}
