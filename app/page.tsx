'use client';

import { useState } from 'react';
import { motion } from 'framer-motion';
import { useTetris } from '@/hooks/useTetris';
import { Button } from '@/components/ui/button';
import GameBoard from '@/components/GameBoard';
import NextPiece from '@/components/NextPiece';
import GameInfo from '@/components/GameInfo';
import GameControls from '@/components/GameControls';
import GameOverModal from '@/components/GameOverModal';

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

export default function Home() {
  const [showIntro, setShowIntro] = useState(true);
  const { gameState, movePiece, rotatePieceAction, dropPiece, pauseGame, resetGame } = useTetris();

  const handleStartGame = () => {
    setShowIntro(false);
    resetGame();
  };

  if (showIntro) {
    return (
      <div className="min-h-screen bg-gradient-to-br from-tetris-bg via-gray-900 to-tetris-bg relative">
        {/* Floating Tetris Pieces Background */}
        <div className="fixed inset-0 pointer-events-none z-0">
          {[...Array(12)].map((_, i) => (
            <motion.div
              key={i}
              className="absolute opacity-5"
              style={{
                left: `${Math.random() * 100}%`,
                top: `${Math.random() * 100}%`,
              }}
              animate={{
                y: [0, -20, 0],
                rotate: [0, 180, 360],
              }}
              transition={{
                duration: 4 + Math.random() * 4,
                repeat: Infinity,
                delay: Math.random() * 2,
              }}
            >
              <div 
                className="w-6 h-6 rounded"
                style={{ backgroundColor: getPieceColor(['tetris-i', 'tetris-o', 'tetris-t', 'tetris-s', 'tetris-z', 'tetris-j', 'tetris-l'][i % 7]) }}
              />
            </motion.div>
          ))}
        </div>

        {/* Main Content - Scrollable Layout */}
        <div className="relative z-10">
          {/* Hero Section */}
          <section className="min-h-screen flex items-center justify-between px-4 sm:px-8 lg:px-12 py-8">
            <div className="flex-1 max-w-2xl">
              <motion.h1
                initial={{ opacity: 0, x: -100 }}
                animate={{ opacity: 1, x: 0 }}
                transition={{ duration: 1, delay: 0.2 }}
                className="text-6xl sm:text-7xl lg:text-9xl font-black text-transparent bg-clip-text bg-gradient-to-r from-tetris-i via-tetris-o to-tetris-s animate-glow leading-none"
              >
                TETRIS
              </motion.h1>
              
              <motion.div
                initial={{ opacity: 0, y: 50 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.8, delay: 0.6 }}
                className="mt-6 space-y-4"
              >
                <h2 className="text-2xl sm:text-3xl lg:text-4xl font-bold text-white">
                  A Journey Through Time
                </h2>
                <p className="text-lg sm:text-xl text-gray-300 leading-relaxed">
                  From childhood wonder to timeless classic, experience the magic that captivated millions.
                </p>
              </motion.div>
            </div>

            <motion.div
              initial={{ opacity: 0, scale: 0.8 }}
              animate={{ opacity: 1, scale: 1 }}
              transition={{ duration: 0.8, delay: 0.8 }}
              className="hidden lg:block ml-12"
            >
              <div className="glass-dark rounded-2xl p-8 w-80">
                <h3 className="text-xl font-bold text-tetris-i mb-4">Quick Start</h3>
                <div className="space-y-3 text-sm text-gray-300">
                  <div className="flex justify-between">
                    <span>Move:</span>
                    <span className="text-tetris-o font-mono">← → ↓</span>
                  </div>
                  <div className="flex justify-between">
                    <span>Rotate:</span>
                    <span className="text-tetris-o font-mono">↑</span>
                  </div>
                  <div className="flex justify-between">
                    <span>Drop:</span>
                    <span className="text-tetris-o font-mono">Space</span>
                  </div>
                  <div className="flex justify-between">
                    <span>Pause:</span>
                    <span className="text-tetris-o font-mono">P</span>
                  </div>
                </div>
                <Button
                  onClick={handleStartGame}
                  variant="neon"
                  size="lg"
                  className="w-full mt-6 animate-bounce-slow"
                >
                  Start Playing
                </Button>
              </div>
            </motion.div>
          </section>

          {/* Story Section 1 */}
          <section className="px-4 sm:px-8 lg:px-12 py-16">
            <div className="max-w-6xl mx-auto">
              <div className="grid grid-cols-1 lg:grid-cols-2 gap-8 lg:gap-12 items-center">
                <motion.div
                  initial={{ opacity: 0, x: -50 }}
                  animate={{ opacity: 1, x: 0 }}
                  transition={{ duration: 0.8, delay: 1 }}
                  className="glass-dark rounded-2xl p-6 sm:p-8"
                >
                  <h3 className="text-2xl sm:text-3xl font-bold text-tetris-i mb-4">
                    The Digital Puzzle
                  </h3>
                  <p className="text-base sm:text-lg text-gray-300 leading-relaxed">
                    Growing up, Tetris was more than just a game to me—it was a digital puzzle that taught me 
                    the beauty of organization, the satisfaction of completing lines, and the zen-like focus 
                    that comes from fitting pieces together perfectly. Each falling block was a lesson in 
                    patience and strategy.
                  </p>
                </motion.div>

                <motion.div
                  initial={{ opacity: 0, x: 50 }}
                  animate={{ opacity: 1, x: 0 }}
                  transition={{ duration: 0.8, delay: 1.2 }}
                  className="flex justify-center"
                >
                  <div className="grid grid-cols-4 gap-2">
                    {['tetris-i', 'tetris-o', 'tetris-t', 'tetris-s'].map((color, i) => (
                      <motion.div
                        key={color}
                        className="w-12 h-12 rounded"
                        style={{ backgroundColor: getPieceColor(color) }}
                        animate={{
                          y: [0, -10, 0],
                          rotate: [0, 5, -5, 0],
                        }}
                        transition={{
                          duration: 2,
                          repeat: Infinity,
                          delay: i * 0.2,
                        }}
                      />
                    ))}
                  </div>
                </motion.div>
              </div>
            </div>
          </section>

          {/* Story Section 2 */}
          <section className="px-4 sm:px-8 lg:px-12 py-16">
            <div className="max-w-6xl mx-auto">
              <div className="grid grid-cols-1 lg:grid-cols-2 gap-8 lg:gap-12 items-center">
                <motion.div
                  initial={{ opacity: 0, x: 50 }}
                  animate={{ opacity: 1, x: 0 }}
                  transition={{ duration: 0.8, delay: 1.4 }}
                  className="flex justify-center order-2 lg:order-1"
                >
                  <div className="glass-dark rounded-2xl p-6 w-64 h-64 flex items-center justify-center">
                    <div className="text-6xl font-bold text-tetris-o animate-pulse-slow">
                      ∞
                    </div>
                  </div>
                </motion.div>

                <motion.div
                  initial={{ opacity: 0, x: -50 }}
                  animate={{ opacity: 1, x: 0 }}
                  transition={{ duration: 0.8, delay: 1.6 }}
                  className="glass-dark rounded-2xl p-6 sm:p-8 order-1 lg:order-2"
                >
                  <h3 className="text-2xl sm:text-3xl font-bold text-tetris-s mb-4">
                    The Meditative Experience
                  </h3>
                  <p className="text-base sm:text-lg text-gray-300 leading-relaxed">
                    The game's simple yet profound mechanics created a meditative experience where time seemed 
                    to stand still. The satisfaction of watching completed lines disappear, the increasing 
                    speed that challenged my reflexes, and the endless pursuit of a higher score became 
                    metaphors for life itself—sometimes you need to let things fall into place naturally.
                  </p>
                </motion.div>
              </div>
            </div>
          </section>

          {/* Technical Features Section */}
          <section className="px-4 sm:px-8 lg:px-12 py-16">
            <div className="max-w-6xl mx-auto">
              <motion.div
                initial={{ opacity: 0, y: 50 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.8, delay: 1.8 }}
                className="text-center mb-12"
              >
                <h2 className="text-3xl sm:text-4xl lg:text-5xl font-bold text-white mb-4">
                  Built with Modern Technology
                </h2>
                <p className="text-lg sm:text-xl text-gray-300 max-w-3xl mx-auto">
                  This project showcases the power of combining classic game design with cutting-edge web technologies.
                </p>
              </motion.div>

              <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
                {[
                  { title: "Next.js 14", desc: "React framework with App Router", color: "tetris-i" },
                  { title: "TypeScript", desc: "Type safety and better DX", color: "tetris-o" },
                  { title: "Tailwind CSS", desc: "Utility-first styling", color: "tetris-s" },
                  { title: "Framer Motion", desc: "Smooth animations", color: "tetris-t" },
                  { title: "Shadcn/UI", desc: "Beautiful components", color: "tetris-z" },
                  { title: "Custom Hooks", desc: "Clean game logic", color: "tetris-j" }
                ].map((tech, i) => (
                  <motion.div
                    key={tech.title}
                    initial={{ opacity: 0, y: 30 }}
                    animate={{ opacity: 1, y: 0 }}
                    transition={{ duration: 0.6, delay: 2 + i * 0.1 }}
                    className="glass-dark rounded-xl p-6 text-center"
                  >
                    <h3 className={`text-xl font-bold text-${tech.color} mb-2`}>
                      {tech.title}
                    </h3>
                    <p className="text-sm text-gray-300">
                      {tech.desc}
                    </p>
                  </motion.div>
                ))}
              </div>
            </div>
          </section>

          {/* Call to Action Section */}
          <section className="px-4 sm:px-8 lg:px-12 py-16">
            <div className="max-w-6xl mx-auto">
              <motion.div
                initial={{ opacity: 0, y: 50 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.8, delay: 2.4 }}
                className="glass-dark rounded-2xl p-8 sm:p-12 text-center border-tetris-i"
              >
                <h3 className="text-3xl sm:text-4xl lg:text-5xl font-bold text-tetris-i mb-6">
                  Experience the Magic
                </h3>
                <p className="text-lg sm:text-xl text-gray-300 mb-8 max-w-4xl mx-auto leading-relaxed">
                  Now, experience the magic of Tetris on a grand scale. Use the entire screen, feel the 
                  rhythm of the falling pieces, and discover why this timeless game continues to captivate 
                  millions around the world.
                </p>
                
                <div className="flex flex-col sm:flex-row gap-4 justify-center items-center">
                  <Button
                    onClick={handleStartGame}
                    variant="neon"
                    size="lg"
                    className="text-xl px-12 py-6 animate-glow"
                  >
                    Start Playing
                  </Button>
                  
                  <div className="text-sm text-gray-400 glass-dark rounded-lg p-3">
                    Use arrow keys to move, space to drop, P to pause, R to reset
                  </div>
                </div>
              </motion.div>
            </div>
          </section>

          {/* Mobile Quick Start Panel */}
          <motion.div
            initial={{ opacity: 0, y: 50 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8, delay: 2.6 }}
            className="lg:hidden px-4 pb-8"
          >
            <div className="glass-dark rounded-2xl p-6">
              <h3 className="text-xl font-bold text-tetris-i mb-4 text-center">Quick Start</h3>
              <div className="grid grid-cols-2 gap-4 text-sm text-gray-300 mb-6">
                <div className="flex justify-between">
                  <span>Move:</span>
                  <span className="text-tetris-o font-mono">← → ↓</span>
                </div>
                <div className="flex justify-between">
                  <span>Rotate:</span>
                  <span className="text-tetris-o font-mono">↑</span>
                </div>
                <div className="flex justify-between">
                  <span>Drop:</span>
                  <span className="text-tetris-o font-mono">Space</span>
                </div>
                <div className="flex justify-between">
                  <span>Pause:</span>
                  <span className="text-tetris-o font-mono">P</span>
                </div>
              </div>
              <Button
                onClick={handleStartGame}
                variant="neon"
                size="lg"
                className="w-full animate-bounce-slow"
              >
                Start Playing
              </Button>
            </div>
          </motion.div>
        </div>
      </div>
    );
  }

  return (
    <div className="min-h-screen bg-gradient-to-br from-tetris-bg via-gray-900 to-tetris-bg flex items-center justify-center p-2 sm:p-4">
      <div className="w-full max-w-7xl mobile-grid gap-4 lg:gap-6">
        {/* Game Board - Takes up most of the space */}
        <div className="flex justify-center order-1 lg:order-1">
          <motion.div
            initial={{ scale: 0.8, opacity: 0 }}
            animate={{ scale: 1, opacity: 1 }}
            transition={{ duration: 0.5 }}
            className="w-full max-w-md lg:max-w-none"
          >
            <div className="glass-dark rounded-lg p-2 sm:p-4">
              <GameBoard gameState={gameState} />
            </div>
          </motion.div>
        </div>
        
        {/* Side Panel */}
        <div className="space-y-4 lg:space-y-6 order-2 lg:order-2">
          <motion.div
            initial={{ x: 50, opacity: 0 }}
            animate={{ x: 0, opacity: 1 }}
            transition={{ delay: 0.2, duration: 0.5 }}
          >
            <GameInfo gameState={gameState} />
          </motion.div>
          
          <motion.div
            initial={{ x: 50, opacity: 0 }}
            animate={{ x: 0, opacity: 1 }}
            transition={{ delay: 0.4, duration: 0.5 }}
          >
            <NextPiece piece={gameState.nextPiece} />
          </motion.div>
          
          <motion.div
            initial={{ x: 50, opacity: 0 }}
            animate={{ x: 0, opacity: 1 }}
            transition={{ delay: 0.6, duration: 0.5 }}
          >
            <GameControls
              onPause={pauseGame}
              onReset={resetGame}
              paused={gameState.paused}
              gameOver={gameState.gameOver}
            />
          </motion.div>
        </div>
      </div>
      
      <GameOverModal gameState={gameState} onReset={resetGame} />
      
      {/* Pause Overlay */}
      {gameState.paused && !gameState.gameOver && (
        <div className="fixed inset-0 bg-black/50 backdrop-blur-sm flex items-center justify-center z-40 p-4">
          <motion.div
            initial={{ scale: 0.5, opacity: 0 }}
            animate={{ scale: 1, opacity: 1 }}
            className="glass-dark border-tetris-line rounded-lg p-6 sm:p-8 text-center max-w-sm w-full"
          >
            <h2 className="text-3xl sm:text-4xl font-bold text-white mb-4">PAUSED</h2>
            <p className="text-gray-300 mb-4">Press P to resume</p>
            <Button
              onClick={pauseGame}
              variant="neon"
              className="w-full"
            >
              Resume
            </Button>
          </motion.div>
        </div>
      )}
    </div>
  );
}
