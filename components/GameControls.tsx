'use client';

import { Button } from '@/components/ui/button';
import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card';

interface GameControlsProps {
  onPause: () => void;
  onReset: () => void;
  paused: boolean;
  gameOver: boolean;
}

export default function GameControls({ onPause, onReset, paused, gameOver }: GameControlsProps) {
  return (
    <div className="space-y-4">
      <Card className="glass-dark border-tetris-line">
        <CardHeader className="pb-2">
          <CardTitle className="text-white text-lg font-bold">Controls</CardTitle>
        </CardHeader>
        <CardContent>
          <div className="space-y-2 text-sm text-gray-300">
            <div className="flex justify-between">
              <span>Move Left/Right:</span>
              <span className="text-tetris-i font-mono">← →</span>
            </div>
            <div className="flex justify-between">
              <span>Move Down:</span>
              <span className="text-tetris-i font-mono">↓</span>
            </div>
            <div className="flex justify-between">
              <span>Rotate:</span>
              <span className="text-tetris-i font-mono">↑</span>
            </div>
            <div className="flex justify-between">
              <span>Drop:</span>
              <span className="text-tetris-i font-mono">Space</span>
            </div>
            <div className="flex justify-between">
              <span>Pause:</span>
              <span className="text-tetris-i font-mono">P</span>
            </div>
            <div className="flex justify-between">
              <span>Reset:</span>
              <span className="text-tetris-i font-mono">R</span>
            </div>
          </div>
        </CardContent>
      </Card>
      
      <div className="space-y-2">
        <Button
          onClick={onPause}
          disabled={gameOver}
          variant="glass"
          className="w-full"
        >
          {paused ? 'Resume' : 'Pause'}
        </Button>
        
        <Button
          onClick={onReset}
          variant="neon"
          className="w-full"
        >
          Reset Game
        </Button>
      </div>
    </div>
  );
}
