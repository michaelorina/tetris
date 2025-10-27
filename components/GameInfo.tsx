'use client';

import { GameState } from '@/types/tetris';
import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card';

interface GameInfoProps {
  gameState: GameState;
}

export default function GameInfo({ gameState }: GameInfoProps) {
  return (
    <div className="space-y-4">
      <Card className="glass-dark border-tetris-line">
        <CardHeader className="pb-2">
          <CardTitle className="text-white text-lg font-bold">Score</CardTitle>
        </CardHeader>
        <CardContent>
          <div className="text-2xl font-mono text-tetris-i neon-glow">
            {gameState.score.toLocaleString()}
          </div>
        </CardContent>
      </Card>
      
      <Card className="glass-dark border-tetris-line">
        <CardHeader className="pb-2">
          <CardTitle className="text-white text-lg font-bold">Level</CardTitle>
        </CardHeader>
        <CardContent>
          <div className="text-2xl font-mono text-tetris-o neon-glow">
            {gameState.level}
          </div>
        </CardContent>
      </Card>
      
      <Card className="glass-dark border-tetris-line">
        <CardHeader className="pb-2">
          <CardTitle className="text-white text-lg font-bold">Lines</CardTitle>
        </CardHeader>
        <CardContent>
          <div className="text-2xl font-mono text-tetris-s neon-glow">
            {gameState.lines}
          </div>
        </CardContent>
      </Card>
    </div>
  );
}
