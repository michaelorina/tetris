'use client';

import { Button } from '@/components/ui/button';

interface MobileControlsProps {
  onMoveLeft: () => void;
  onMoveRight: () => void;
  onMoveDown: () => void;
  onRotate: () => void;
  onDrop: () => void;
  onPause: () => void;
  onReset: () => void;
  onBackToHome: () => void;
  paused: boolean;
  gameOver: boolean;
}

export default function MobileControls({
  onMoveLeft,
  onMoveRight,
  onMoveDown,
  onRotate,
  onDrop,
  onPause,
  onReset,
  onBackToHome,
  paused,
  gameOver
}: MobileControlsProps) {
  return (
    <div className="fixed bottom-0 left-0 right-0 z-50 p-4 bg-black/50 backdrop-blur-sm">
      <div className="max-w-md mx-auto">
        {/* Control Buttons */}
        <div className="grid grid-cols-3 gap-3 mb-4">
          {/* Left */}
          <div className="col-start-1 row-start-2">
            <Button
              onTouchStart={onMoveLeft}
              onMouseDown={onMoveLeft}
              variant="glass"
              size="lg"
              className="w-full h-16 text-2xl font-bold"
            >
              ←
            </Button>
          </div>
          
          {/* Rotate */}
          <div className="col-start-2 row-start-1">
            <Button
              onTouchStart={onRotate}
              onMouseDown={onRotate}
              variant="neon"
              size="lg"
              className="w-full h-16 text-2xl font-bold"
            >
              ↻
            </Button>
          </div>
          
          {/* Right */}
          <div className="col-start-3 row-start-2">
            <Button
              onTouchStart={onMoveRight}
              onMouseDown={onMoveRight}
              variant="glass"
              size="lg"
              className="w-full h-16 text-2xl font-bold"
            >
              →
            </Button>
          </div>
          
          {/* Down */}
          <div className="col-start-2 row-start-3">
            <Button
              onTouchStart={onMoveDown}
              onMouseDown={onMoveDown}
              variant="glass"
              size="lg"
              className="w-full h-16 text-2xl font-bold"
            >
              ↓
            </Button>
          </div>
        </div>
        
        {/* Action Buttons */}
        <div className="grid grid-cols-2 gap-2 mb-2">
          <Button
            onTouchStart={onDrop}
            onMouseDown={onDrop}
            variant="neon"
            size="sm"
            className="text-sm"
          >
            Drop
          </Button>
          
          <Button
            onTouchStart={onPause}
            onMouseDown={onPause}
            variant="glass"
            size="sm"
            disabled={gameOver}
            className="text-sm"
          >
            {paused ? 'Resume' : 'Pause'}
          </Button>
        </div>
        
        <div className="grid grid-cols-2 gap-2">
          <Button
            onTouchStart={onReset}
            onMouseDown={onReset}
            variant="glass"
            size="sm"
            className="text-sm"
          >
            Reset
          </Button>
          
          <Button
            onTouchStart={onBackToHome}
            onMouseDown={onBackToHome}
            variant="glass"
            size="sm"
            className="text-sm flex items-center gap-1"
          >
            <svg className="w-3 h-3" fill="none" stroke="currentColor" viewBox="0 0 24 24">
              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M10 19l-7-7m0 0l7-7m-7 7h18" />
            </svg>
            Home
          </Button>
        </div>
      </div>
    </div>
  );
}
