import { useGameStore } from '@/lib/gameState';
import { Button } from '@/components/ui/button';
import { Dialog, DialogContent, DialogHeader, DialogTitle } from '@/components/ui/dialog';
import { Switch } from '@/components/ui/switch';
import { AlertTriangle, X } from 'lucide-react';

interface SettingsModalProps {
  open: boolean;
  onClose: () => void;
}

export function SettingsModal({ open, onClose }: SettingsModalProps) {
  const { settings, updateSettings, resetGame } = useGameStore();
  
  const handleToggleSetting = (key: keyof typeof settings) => {
    updateSettings({ [key]: !settings[key] });
  };
  
  const handleResetGame = () => {
    if (confirm('Are you sure you want to reset ALL progress? This cannot be undone!')) {
      resetGame();
      onClose();
    }
  };
  
  return (
    <Dialog open={open} onOpenChange={onClose}>
      <DialogContent className="bg-slate-800 border-white/20 max-w-md">
        <DialogHeader>
          <DialogTitle className="text-2xl font-bold flex items-center justify-between">
            Game Settings
            <Button variant="ghost" size="icon" onClick={onClose}>
              <X className="h-4 w-4" />
            </Button>
          </DialogTitle>
        </DialogHeader>
        
        <div className="space-y-6">
          <div className="space-y-4">
            <div className="flex items-center justify-between">
              <div>
                <div className="font-medium">Sound Effects</div>
                <div className="text-sm text-gray-400">Click sounds</div>
              </div>
              <Switch
                checked={settings.soundEnabled}
                onCheckedChange={() => handleToggleSetting('soundEnabled')}
              />
            </div>
            
            <div className="flex items-center justify-between">
              <div>
                <div className="font-medium">Auto-Save</div>
                <div className="text-sm text-gray-400">Save every 30 seconds</div>
              </div>
              <Switch
                checked={settings.autoSaveEnabled}
                onCheckedChange={() => handleToggleSetting('autoSaveEnabled')}
              />
            </div>
            
            <div className="flex items-center justify-between">
              <div>
                <div className="font-medium">Notifications</div>
                <div className="text-sm text-gray-400">Achievement notifications</div>
              </div>
              <Switch
                checked={settings.notificationsEnabled}
                onCheckedChange={() => handleToggleSetting('notificationsEnabled')}
              />
            </div>
          </div>
          
          <div className="border-t border-white/10 pt-4">
            <Button
              onClick={handleResetGame}
              variant="destructive"
              className="w-full"
            >
              <AlertTriangle className="mr-2 h-4 w-4" />
              Reset All Progress
            </Button>
          </div>
        </div>
      </DialogContent>
    </Dialog>
  );
}
