import { useGameStore } from './gameState';

class GameEngine {
  private lastTime = 0;
  private isRunning = false;
  
  start() {
    if (this.isRunning) return;
    
    this.isRunning = true;
    this.lastTime = Date.now();
    this.gameLoop();
    
    // Start play time counter
    setInterval(() => {
      useGameStore.getState().incrementPlayTime();
    }, 1000);
    
    // Auto-save every 30 seconds
    setInterval(() => {
      const { settings, saveGame } = useGameStore.getState();
      if (settings.autoSaveEnabled) {
        saveGame();
      }
    }, 30000);
  }
  
  stop() {
    this.isRunning = false;
  }
  
  private gameLoop = () => {
    if (!this.isRunning) return;
    
    const currentTime = Date.now();
    const deltaTime = currentTime - this.lastTime;
    this.lastTime = currentTime;
    
    // Calculate passive income
    const store = useGameStore.getState();
    store.calculatePassiveIncome(deltaTime);
    
    // Check achievements periodically
    if (Math.random() < 0.1) { // 10% chance each frame
      store.checkAchievements();
    }
    
    requestAnimationFrame(this.gameLoop);
  };
}

export const gameEngine = new GameEngine();

// Utility functions for game calculations
export function formatNumber(num: number): string {
  if (num < 1000) return Math.floor(num).toString();
  if (num < 1000000) return (num / 1000).toFixed(1) + 'K';
  if (num < 1000000000) return (num / 1000000).toFixed(1) + 'M';
  if (num < 1000000000000) return (num / 1000000000).toFixed(1) + 'B';
  return (num / 1000000000000).toFixed(1) + 'T';
}

export function formatTime(seconds: number): string {
  const hours = Math.floor(seconds / 3600);
  const minutes = Math.floor((seconds % 3600) / 60);
  
  if (hours > 0) {
    return `${hours}h ${minutes}m`;
  }
  return `${minutes}m`;
}

export function createClickParticle(x: number, y: number, value: number): HTMLElement {
  const particle = document.createElement('div');
  particle.className = 'absolute text-yellow-400 font-bold pointer-events-none animate-bounce text-lg z-10';
  particle.style.left = (x - 10) + 'px';
  particle.style.top = (y - 10) + 'px';
  particle.style.transform = 'translateY(0)';
  particle.textContent = '+' + formatNumber(value);
  
  // Animate upward movement
  setTimeout(() => {
    particle.style.transform = 'translateY(-50px)';
    particle.style.opacity = '0';
    particle.style.transition = 'all 1s ease-out';
  }, 100);
  
  return particle;
}

export function playClickSound() {
  // Create a simple click sound using Web Audio API
  const audioContext = new (window.AudioContext || (window as any).webkitAudioContext)();
  const oscillator = audioContext.createOscillator();
  const gainNode = audioContext.createGain();
  
  oscillator.connect(gainNode);
  gainNode.connect(audioContext.destination);
  
  oscillator.frequency.value = 800;
  oscillator.type = 'square';
  
  gainNode.gain.setValueAtTime(0.1, audioContext.currentTime);
  gainNode.gain.exponentialRampToValueAtTime(0.01, audioContext.currentTime + 0.1);
  
  oscillator.start(audioContext.currentTime);
  oscillator.stop(audioContext.currentTime + 0.1);
}
