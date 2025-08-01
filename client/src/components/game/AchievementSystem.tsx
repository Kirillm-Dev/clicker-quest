import { useGameStore } from '@/lib/gameState';
import { formatNumber } from '@/lib/gameLogic';
import { Card, CardContent } from '@/components/ui/card';
import { Trophy, Medal, Star } from 'lucide-react';

export function AchievementSystem() {
  const { totalClicks, allTimeCoins, achievements, upgrades } = useGameStore();
  
  const achievementData = [
    {
      id: 'click-master',
      name: 'Click Master',
      description: '1,000 clicks reached',
      icon: Trophy,
      requirement: 1000,
      progress: totalClicks,
      unlocked: achievements.includes('click-master')
    },
    {
      id: 'coin-collector',
      name: 'Coin Collector', 
      description: '100K coins earned',
      icon: Medal,
      requirement: 100000,
      progress: allTimeCoins,
      unlocked: achievements.includes('coin-collector')
    },
    {
      id: 'auto-pioneer',
      name: 'Auto Pioneer',
      description: 'First auto-clicker bought',
      icon: Star,
      requirement: 1,
      progress: Object.values(upgrades).reduce((sum, u) => sum + u.owned, 0),
      unlocked: achievements.includes('auto-pioneer')
    }
  ];
  
  return (
    <Card className="bg-gradient-to-br from-slate-800/50 to-slate-900/50 backdrop-blur-sm border-white/10">
      <CardContent className="p-6">
        <h3 className="text-xl font-bold mb-4">Achievements</h3>
        <div className="space-y-3">
          {achievementData.map((achievement) => {
            const progressPercent = Math.min((achievement.progress / achievement.requirement) * 100, 100);
            
            return (
              <Card 
                key={achievement.id}
                className={`transition-colors ${
                  achievement.unlocked 
                    ? 'bg-gradient-to-r from-green-500/20 to-emerald-500/20 border-green-500/30' 
                    : 'bg-slate-800/50 border-white/10'
                }`}
              >
                <CardContent className="p-3">
                  <div className="flex items-center justify-between">
                    <div className="flex items-center space-x-3">
                      <achievement.icon 
                        className={`h-8 w-8 ${
                          achievement.unlocked ? 'text-yellow-400' : 'text-gray-400'
                        }`} 
                      />
                      <div>
                        <div className="font-medium text-sm">{achievement.name}</div>
                        <div className="text-xs text-gray-400">{achievement.description}</div>
                        {!achievement.unlocked && (
                          <div className="text-xs text-gray-500">
                            {formatNumber(achievement.progress)} / {formatNumber(achievement.requirement)}
                          </div>
                        )}
                      </div>
                    </div>
                    {achievement.unlocked && (
                      <div className="text-green-400 text-sm font-bold">✓</div>
                    )}
                  </div>
                  
                  {!achievement.unlocked && (
                    <div className="mt-2">
                      <div className="w-full bg-gray-700 rounded-full h-2">
                        <div 
                          className="bg-gradient-to-r from-blue-500 to-purple-500 h-2 rounded-full transition-all duration-500"
                          style={{ width: `${progressPercent}%` }}
                        />
                      </div>
                    </div>
                  )}
                </CardContent>
              </Card>
            );
          })}
        </div>
      </CardContent>
    </Card>
  );
}
