'use client';

import { GameState } from '@/types/tetris';
import { Button } from '@/components/ui/button';
import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card';

interface GameOverModalProps {
  gameState: GameState;
  onReset: () => void;
}

export default function GameOverModal({ gameState, onReset }: GameOverModalProps) {
  if (!gameState.gameOver) return null;

  return (
    <div className="fixed inset-0 bg-black/75 backdrop-blur-sm flex items-center justify-center z-50 p-4">
      <Card className="glass-dark border-tetris-line max-w-md w-full text-center animate-float">
        <CardHeader>
          <CardTitle className="text-4xl font-bold text-white animate-pulse-slow">
            Game Over
          </CardTitle>
        </CardHeader>
        
        <CardContent className="space-y-4">
          <div className="space-y-3">
            <div className="text-xl text-tetris-i neon-glow">
              Final Score: <span className="font-mono">{gameState.score.toLocaleString()}</span>
            </div>
            <div className="text-lg text-tetris-o neon-glow">
              Level: <span className="font-mono">{gameState.level}</span>
            </div>
            <div className="text-lg text-tetris-s neon-glow">
              Lines: <span className="font-mono">{gameState.lines}</span>
            </div>
          </div>
          
          <Button
            onClick={onReset}
            variant="neon"
            size="lg"
            className="w-full mt-6 animate-glow"
          >
            Play Again
          </Button>
        </CardContent>
      </Card>
    </div>
  );
}
