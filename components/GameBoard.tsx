'use client';

import { GameState, BOARD_WIDTH, BOARD_HEIGHT } from '@/types/tetris';

interface GameBoardProps {
  gameState: GameState;
}

export default function GameBoard({ gameState }: GameBoardProps) {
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

  const renderBoard = () => {
    const board = gameState.board.map(row => [...row]);
    
    // Place current piece on board for preview
    if (gameState.currentPiece) {
      const { shape, color, position } = gameState.currentPiece;
      
      for (let y = 0; y < shape.length; y++) {
        for (let x = 0; x < shape[y].length; x++) {
          if (shape[y][x]) {
            const boardX = position.x + x;
            const boardY = position.y + y;
            
            if (boardY >= 0 && boardY < BOARD_HEIGHT && boardX >= 0 && boardX < BOARD_WIDTH) {
              board[boardY][boardX] = color;
            }
          }
        }
      }
    }
    
    return board;
  };

  const board = renderBoard();

  return (
    <div className="relative glass-dark border-2 border-tetris-line rounded-lg p-2 shadow-2xl">
      <div className="tetris-grid absolute inset-2 rounded" />
      <div 
        className="grid gap-0 relative z-10"
        style={{
          gridTemplateColumns: `repeat(${BOARD_WIDTH}, 1fr)`,
          gridTemplateRows: `repeat(${BOARD_HEIGHT}, 1fr)`,
          width: `${BOARD_WIDTH * 20}px`,
          height: `${BOARD_HEIGHT * 20}px`
        }}
      >
        {board.map((row, y) =>
          row.map((cell, x) => (
            <div
              key={`${y}-${x}`}
              className={`
                w-5 h-5 border border-tetris-grid tetris-piece
                ${cell ? 'shadow-lg' : 'bg-transparent'}
              `}
              style={{
                backgroundColor: cell ? getPieceColor(cell) : 'transparent',
                boxShadow: cell ? `0 0 10px ${getPieceColor(cell)}40` : 'none'
              }}
            />
          ))
        )}
      </div>
    </div>
  );
}
