import { useEffect } from 'react';
import { useGameStore } from '@/lib/gameState';
import { Card, CardContent } from '@/components/ui/card';
import { Trophy, ShoppingCart, Crown, X } from 'lucide-react';
import { Button } from '@/components/ui/button';

export function NotificationSystem() {
  const { notifications, removeNotification, settings } = useGameStore();
  
  useEffect(() => {
    // Auto-remove notifications after 5 seconds
    notifications.forEach((notification) => {
      const timeElapsed = Date.now() - notification.timestamp;
      if (timeElapsed > 5000) {
        removeNotification(notification.id);
      }
    });
  }, [notifications, removeNotification]);
  
  if (!settings.notificationsEnabled || notifications.length === 0) {
    return null;
  }
  
  const getIcon = (type: string) => {
    switch (type) {
      case 'achievement':
        return Trophy;
      case 'upgrade':
        return ShoppingCart;
      case 'prestige':
        return Crown;
      default:
        return Trophy;
    }
  };
  
  const getColorClasses = (type: string) => {
    switch (type) {
      case 'achievement':
        return 'bg-green-600 border-green-500';
      case 'upgrade':
        return 'bg-blue-600 border-blue-500';
      case 'prestige':
        return 'bg-yellow-600 border-yellow-500';
      default:
        return 'bg-gray-600 border-gray-500';
    }
  };
  
  return (
    <div className="fixed top-20 right-4 z-50 space-y-2 max-w-sm">
      {notifications.map((notification) => {
        const Icon = getIcon(notification.type);
        const colorClasses = getColorClasses(notification.type);
        
        return (
          <Card
            key={notification.id}
            className={`${colorClasses} text-white shadow-lg transform transition-all duration-300 animate-in slide-in-from-right`}
          >
            <CardContent className="p-4">
              <div className="flex items-start justify-between">
                <div className="flex items-center space-x-3">
                  <Icon className="h-6 w-6 flex-shrink-0" />
                  <div>
                    <div className="font-bold text-sm">{notification.title}</div>
                    <div className="text-xs opacity-90">{notification.message}</div>
                  </div>
                </div>
                <Button
                  variant="ghost"
                  size="icon"
                  className="h-6 w-6 text-white/70 hover:text-white hover:bg-white/20"
                  onClick={() => removeNotification(notification.id)}
                >
                  <X className="h-3 w-3" />
                </Button>
              </div>
            </CardContent>
          </Card>
        );
      })}
    </div>
  );
}
