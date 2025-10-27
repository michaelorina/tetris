'use client';

import { TetrisPiece } from '@/types/tetris';

interface NextPieceProps {
  piece: TetrisPiece | null;
}

export default function NextPiece({ piece }: NextPieceProps) {
  if (!piece) return null;

  const getPieceColor = (colorClass: string): string => {
    const colorMap: Record<string, string> = {
      'tetris-i': '#00f5ff',
      'tetris-o': '#ffff00',
      'tetris-t': '#a000f0',
      'tetris-s': '#00f000',
      'tetris-z': '#f00000',
      'tetris-j': '#0000f0',
      'tetris-l': '#ff7f00',
    };
    return colorMap[colorClass] || '#ffffff';
  };

  return (
    <div className="glass-dark rounded-lg p-4">
      <h3 className="text-white text-sm font-bold mb-3 text-center">Next</h3>
      <div 
        className="grid gap-0 mx-auto"
        style={{
          gridTemplateColumns: `repeat(${piece.shape[0].length}, 1fr)`,
          gridTemplateRows: `repeat(${piece.shape.length}, 1fr)`,
          width: `${piece.shape[0].length * 16}px`,
          height: `${piece.shape.length * 16}px`
        }}
      >
        {piece.shape.map((row, y) =>
          row.map((cell, x) => (
            <div
              key={`${y}-${x}`}
              className={`
                w-4 h-4 border border-tetris-grid
                ${cell ? 'shadow-md' : 'bg-transparent'}
              `}
              style={{
                backgroundColor: cell ? getPieceColor(piece.color) : 'transparent',
                boxShadow: cell ? `0 0 8px ${getPieceColor(piece.color)}40` : 'none'
              }}
            />
          ))
        )}
      </div>
    </div>
  );
}
