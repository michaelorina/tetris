'use client';

import { useState, useEffect, useCallback, useRef } from 'react';
import { GameState, TetrisPiece, Position, PIECES, PieceType, BOARD_WIDTH, BOARD_HEIGHT, DROP_TIME } from '@/types/tetris';

const createEmptyBoard = (): string[][] => {
  return Array(BOARD_HEIGHT).fill(null).map(() => Array(BOARD_WIDTH).fill(''));
};

const createRandomPiece = (): TetrisPiece => {
  const pieceTypes: PieceType[] = ['I', 'O', 'T', 'S', 'Z', 'J', 'L'];
  const randomType = pieceTypes[Math.floor(Math.random() * pieceTypes.length)];
  const piece = PIECES[randomType];
  
  return {
    shape: piece.shape,
    color: piece.color,
    position: { x: Math.floor(BOARD_WIDTH / 2) - Math.floor(piece.shape[0].length / 2), y: 0 },
    rotation: 0
  };
};

const rotatePiece = (piece: TetrisPiece): TetrisPiece => {
  const rotated = piece.shape[0].map((_, index) =>
    piece.shape.map(row => row[index]).reverse()
  );
  
  return {
    ...piece,
    shape: rotated,
    rotation: (piece.rotation + 1) % 4
  };
};

const isValidPosition = (piece: TetrisPiece, board: string[][], dx = 0, dy = 0): boolean => {
  const newX = piece.position.x + dx;
  const newY = piece.position.y + dy;
  
  for (let y = 0; y < piece.shape.length; y++) {
    for (let x = 0; x < piece.shape[y].length; x++) {
      if (piece.shape[y][x]) {
        const boardX = newX + x;
        const boardY = newY + y;
        
        if (
          boardX < 0 ||
          boardX >= BOARD_WIDTH ||
          boardY >= BOARD_HEIGHT ||
          (boardY >= 0 && board[boardY][boardX])
        ) {
          return false;
        }
      }
    }
  }
  
  return true;
};

const placePiece = (piece: TetrisPiece, board: string[][]): string[][] => {
  const newBoard = board.map(row => [...row]);
  
  for (let y = 0; y < piece.shape.length; y++) {
    for (let x = 0; x < piece.shape[y].length; x++) {
      if (piece.shape[y][x]) {
        const boardX = piece.position.x + x;
        const boardY = piece.position.y + y;
        if (boardY >= 0) {
          newBoard[boardY][boardX] = piece.color;
        }
      }
    }
  }
  
  return newBoard;
};

const clearLines = (board: string[][]): { newBoard: string[][]; linesCleared: number } => {
  const newBoard = board.filter(row => row.some(cell => cell === ''));
  const linesCleared = BOARD_HEIGHT - newBoard.length;
  
  // Add empty lines at the top
  while (newBoard.length < BOARD_HEIGHT) {
    newBoard.unshift(Array(BOARD_WIDTH).fill(''));
  }
  
  return { newBoard, linesCleared };
};

export const useTetris = () => {
  const [gameState, setGameState] = useState<GameState>({
    board: createEmptyBoard(),
    currentPiece: null,
    nextPiece: null,
    score: 0,
    level: 1,
    lines: 0,
    gameOver: false,
    paused: false,
    dropTime: DROP_TIME,
    lastTime: 0
  });

  const gameLoopRef = useRef<number>();
  const lastTimeRef = useRef<number>(0);

  const spawnNewPiece = useCallback(() => {
    const newPiece = gameState.nextPiece || createRandomPiece();
    const nextPiece = createRandomPiece();
    
    if (!isValidPosition(newPiece, gameState.board)) {
      setGameState(prev => ({ ...prev, gameOver: true }));
      return;
    }
    
    setGameState(prev => ({
      ...prev,
      currentPiece: newPiece,
      nextPiece
    }));
  }, [gameState.board, gameState.nextPiece]);

  const movePiece = useCallback((dx: number, dy: number) => {
    if (!gameState.currentPiece || gameState.gameOver || gameState.paused) return;
    
    const newPiece = {
      ...gameState.currentPiece,
      position: {
        x: gameState.currentPiece.position.x + dx,
        y: gameState.currentPiece.position.y + dy
      }
    };
    
    if (isValidPosition(newPiece, gameState.board)) {
      setGameState(prev => ({
        ...prev,
        currentPiece: newPiece
      }));
    } else if (dy > 0) {
      // Piece has landed
      const newBoard = placePiece(gameState.currentPiece, gameState.board);
      const { newBoard: clearedBoard, linesCleared } = clearLines(newBoard);
      
      const newScore = gameState.score + linesCleared * 100 * gameState.level;
      const newLines = gameState.lines + linesCleared;
      const newLevel = Math.floor(newLines / 10) + 1;
      const newDropTime = Math.max(50, DROP_TIME - (newLevel - 1) * 50);
      
      setGameState(prev => ({
        ...prev,
        board: clearedBoard,
        currentPiece: null,
        score: newScore,
        lines: newLines,
        level: newLevel,
        dropTime: newDropTime
      }));
    }
  }, [gameState]);

  const rotatePieceAction = useCallback(() => {
    if (!gameState.currentPiece || gameState.gameOver || gameState.paused) return;
    
    const rotatedPiece = rotatePiece(gameState.currentPiece);
    
    if (isValidPosition(rotatedPiece, gameState.board)) {
      setGameState(prev => ({
        ...prev,
        currentPiece: rotatedPiece
      }));
    }
  }, [gameState.currentPiece, gameState.board, gameState.gameOver, gameState.paused]);

  const dropPiece = useCallback(() => {
    if (!gameState.currentPiece || gameState.gameOver || gameState.paused) return;
    
    let newY = gameState.currentPiece.position.y;
    while (isValidPosition(gameState.currentPiece, gameState.board, 0, newY - gameState.currentPiece.position.y + 1)) {
      newY++;
    }
    
    const droppedPiece = {
      ...gameState.currentPiece,
      position: { ...gameState.currentPiece.position, y: newY }
    };
    
    setGameState(prev => ({
      ...prev,
      currentPiece: droppedPiece
    }));
  }, [gameState.currentPiece, gameState.board, gameState.gameOver, gameState.paused]);

  const pauseGame = useCallback(() => {
    setGameState(prev => ({ ...prev, paused: !prev.paused }));
  }, []);

  const resetGame = useCallback(() => {
    setGameState({
      board: createEmptyBoard(),
      currentPiece: null,
      nextPiece: createRandomPiece(),
      score: 0,
      level: 1,
      lines: 0,
      gameOver: false,
      paused: false,
      dropTime: DROP_TIME,
      lastTime: 0
    });
  }, []);

  // Game loop
  useEffect(() => {
    const gameLoop = (currentTime: number) => {
      if (gameState.gameOver || gameState.paused) {
        gameLoopRef.current = requestAnimationFrame(gameLoop);
        return;
      }
      
      if (currentTime - lastTimeRef.current > gameState.dropTime) {
        movePiece(0, 1);
        lastTimeRef.current = currentTime;
      }
      
      gameLoopRef.current = requestAnimationFrame(gameLoop);
    };
    
    gameLoopRef.current = requestAnimationFrame(gameLoop);
    
    return () => {
      if (gameLoopRef.current) {
        cancelAnimationFrame(gameLoopRef.current);
      }
    };
  }, [gameState.dropTime, gameState.gameOver, gameState.paused, movePiece]);

  // Spawn new piece when current piece is null
  useEffect(() => {
    if (!gameState.currentPiece && !gameState.gameOver) {
      spawnNewPiece();
    }
  }, [gameState.currentPiece, gameState.gameOver, spawnNewPiece]);

  // Keyboard controls
  useEffect(() => {
    const handleKeyPress = (e: KeyboardEvent) => {
      if (gameState.gameOver) return;
      
      switch (e.key) {
        case 'ArrowLeft':
          e.preventDefault();
          movePiece(-1, 0);
          break;
        case 'ArrowRight':
          e.preventDefault();
          movePiece(1, 0);
          break;
        case 'ArrowDown':
          e.preventDefault();
          movePiece(0, 1);
          break;
        case 'ArrowUp':
          e.preventDefault();
          rotatePieceAction();
          break;
        case ' ':
          e.preventDefault();
          dropPiece();
          break;
        case 'p':
        case 'P':
          e.preventDefault();
          pauseGame();
          break;
        case 'r':
        case 'R':
          e.preventDefault();
          resetGame();
          break;
      }
    };
    
    window.addEventListener('keydown', handleKeyPress);
    return () => window.removeEventListener('keydown', handleKeyPress);
  }, [movePiece, rotatePieceAction, dropPiece, pauseGame, resetGame, gameState.gameOver]);

  return {
    gameState,
    movePiece,
    rotatePieceAction,
    dropPiece,
    pauseGame,
    resetGame
  };
};
