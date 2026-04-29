import { useState, useEffect } from 'react';
import { motion, AnimatePresence } from 'motion/react';
import { Sparkles, Star, Trophy, RefreshCcw, Home, HelpCircle } from 'lucide-react';
import { Level, DISNEY_LEVELS } from './levels';

type GameState = 'MENU' | 'GAME' | 'RESULTS';

export default function App() {
  const [gameState, setGameState] = useState<GameState>('MENU');
  const [currentLevelIndex, setCurrentLevelIndex] = useState(0);
  const [score, setScore] = useState(0);
  const [showHint, setShowHint] = useState(false);
  const [selectedOption, setSelectedOption] = useState<string | null>(null);
  const [isCorrect, setIsCorrect] = useState<boolean | null>(null);
  const [sparkles, setSparkles] = useState<{ id: number, x: number, y: number, size: number, delay: number }[]>([]);

  useEffect(() => {
    // Generate random sparkles relative to the viewport
    const newSparkles = Array.from({ length: 30 }).map((_, i) => ({
      id: i,
      x: Math.random() * 100,
      y: Math.random() * 100,
      size: Math.random() * 4 + 2,
      delay: Math.random() * 5
    }));
    setSparkles(newSparkles);
  }, []);

  const playSound = (freq: number, type: OscillatorType = 'sine', duration: number = 0.1) => {
    try {
      const audioCtx = new (window.AudioContext || (window as any).webkitAudioContext)();
      if (audioCtx.state === 'suspended') {
        audioCtx.resume();
      }
      const oscillator = audioCtx.createOscillator();
      const gainNode = audioCtx.createGain();

      oscillator.type = type;
      oscillator.frequency.setValueAtTime(freq, audioCtx.currentTime);
      
      gainNode.gain.setValueAtTime(0.1, audioCtx.currentTime);
      gainNode.gain.exponentialRampToValueAtTime(0.01, audioCtx.currentTime + duration);

      oscillator.connect(gainNode);
      gainNode.connect(audioCtx.destination);

      oscillator.start();
      oscillator.stop(audioCtx.currentTime + duration);
    } catch (e) {
      console.log('Audio not supported', e);
    }
  };

  const startGame = () => {
    playSound(440, 'triangle', 0.2);
    setGameState('GAME');
    setCurrentLevelIndex(0);
    setScore(0);
    resetLevelState();
  };

  const resetLevelState = () => {
    setShowHint(false);
    setSelectedOption(null);
    setIsCorrect(null);
  };

  const handleOptionSelect = (option: string) => {
    if (selectedOption !== null) return;
    
    setSelectedOption(option);
    const correct = option === DISNEY_LEVELS[currentLevelIndex].character;
    setIsCorrect(correct);
    
    if (correct) {
      setScore(prev => prev + 1);
      playSound(880, 'sine', 0.2);
      setTimeout(() => playSound(1100, 'sine', 0.3), 100);
    } else {
      playSound(220, 'square', 0.2);
    }

    setTimeout(() => {
      if (currentLevelIndex < DISNEY_LEVELS.length - 1) {
        setCurrentLevelIndex(prev => prev + 1);
        resetLevelState();
      } else {
        setGameState('RESULTS');
      }
    }, 1500);
  };

  return (
    <div className="relative min-h-screen overflow-hidden font-sans text-white">
      {/* Mesh Background */}
      <div className="mesh-bg" />

      {/* Background Sparkles */}
      <div className="fixed inset-0 pointer-events-none">
        {sparkles.map(s => (
          <div
            key={s.id}
            className="sparkle absolute"
            style={{
              left: `${s.x}%`,
              top: `${s.y}%`,
              width: `${s.size}px`,
              height: `${s.size}px`,
              animationDelay: `${s.delay}s`
            }}
          />
        ))}
      </div>

      <AnimatePresence mode="wait">
        {gameState === 'MENU' && (
          <motion.div
            key="menu"
            initial={{ opacity: 0, scale: 0.9 }}
            animate={{ opacity: 1, scale: 1 }}
            exit={{ opacity: 0, scale: 1.1 }}
            className="flex flex-col items-center justify-center min-h-screen p-6 text-center"
          >
            <motion.div
              animate={{ rotate: [0, 5, -5, 0], scale: [1, 1.05, 1] }}
              transition={{ duration: 4, repeat: Infinity }}
              className="mb-8 p-6 bg-white/10 rounded-full border border-white/20 backdrop-blur-sm"
            >
              <Sparkles className="w-24 h-24 text-magic-gold" />
            </motion.div>
            
            <h1 className="text-5xl md:text-7xl font-serif font-bold mb-4 text-magic-gold drop-shadow-lg italic">
              Disney Sketch
            </h1>
            <p className="text-xl md:text-2xl mb-12 text-blue-100 max-w-md">
              Вгадай персонажа за його чарівним ескізом!
            </p>
            
            <button
              onClick={startGame}
              className="magic-button text-2xl px-12 py-5"
              id="start-game-btn"
            >
              Грати
            </button>
          </motion.div>
        )}

        {gameState === 'GAME' && (
          <motion.div
            key="game"
            initial={{ x: 300, opacity: 0 }}
            animate={{ x: 0, opacity: 1 }}
            exit={{ x: -300, opacity: 0 }}
            className="flex flex-col items-center min-h-screen p-4 py-8"
          >
            <div className="w-full max-w-md flex justify-between items-center mb-6 px-2">
              <div className="score-pill flex items-center gap-2">
                <Trophy className="w-4 h-4 text-magic-gold" />
                <span>{score} 🏆</span>
              </div>
              <div className="flex gap-2">
                {Array.from({ length: 3 }).map((_, i) => (
                  <span key={i} className="text-red-500 text-lg">❤️</span>
                ))}
              </div>
              <div className="score-pill">
                Рівень {currentLevelIndex + 1}
              </div>
            </div>

            <div className="w-full max-w-md bg-white/5 backdrop-blur-md border border-white/10 rounded-[32px] p-2 relative overflow-hidden mb-8 aspect-square flex flex-col items-center justify-center">
              <div className="absolute top-4 right-4 z-10">
                <button 
                  onClick={() => setGameState('MENU')}
                  className="p-2 bg-white/10 hover:bg-white/20 rounded-full transition-colors backdrop-blur-md"
                  id="quit-btn"
                >
                  <Home className="w-5 h-5" />
                </button>
              </div>
              <img
                src={`https://picsum.photos/seed/${DISNEY_LEVELS[currentLevelIndex].imageSeed}/800/800?grayscale&blur=2`}
                alt="Magic Sketch"
                className={`w-full h-full object-cover transition-all duration-700 ${isCorrect === true ? 'blur-0 scale-110 grayscale-0' : 'blur-sm grayscale brightness-75'}`}
                referrerPolicy="no-referrer"
                id="level-image"
              />
              
              <div className="absolute inset-0 bg-gradient-to-t from-magic-blue/60 to-transparent pointer-events-none" />
              
              <AnimatePresence>
                {isCorrect !== null && (
                  <motion.div
                    initial={{ scale: 0, opacity: 0 }}
                    animate={{ scale: 1, opacity: 1 }}
                    className="absolute inset-0 flex items-center justify-center pointer-events-none"
                  >
                    {isCorrect ? (
                      <div className="bg-green-500/80 p-6 rounded-full shadow-lg">
                        <Star className="w-20 h-20 text-white fill-white animate-bounce" />
                      </div>
                    ) : (
                      <div className="bg-red-500/80 p-8 rounded-full shadow-lg">
                        <span className="text-6xl font-black">?</span>
                      </div>
                    )}
                  </motion.div>
                )}
              </AnimatePresence>
            </div>

            <div className="grid grid-cols-2 gap-3 w-full max-w-md mb-6">
              {DISNEY_LEVELS[currentLevelIndex].options.map((option, idx) => (
                <button
                  key={idx}
                  onClick={() => handleOptionSelect(option)}
                  disabled={selectedOption !== null}
                  id={`option-${idx}`}
                  className={`option-btn text-sm h-16 flex items-center justify-center ${
                    selectedOption === option
                      ? option === DISNEY_LEVELS[currentLevelIndex].character
                        ? 'bg-green-500/50 border-green-400 scale-105'
                        : 'bg-red-500/50 border-red-400'
                      : selectedOption !== null && option === DISNEY_LEVELS[currentLevelIndex].character
                        ? 'bg-green-500/30 border-green-400'
                        : ''
                  }`}
                >
                  {option}
                </button>
              ))}
            </div>

            <div className="w-full max-w-md">
              <AnimatePresence mode="wait">
                {showHint ? (
                  <motion.div
                    key="hint"
                    initial={{ opacity: 0, y: 10 }}
                    animate={{ opacity: 1, y: 0 }}
                    className="italic text-white/90 bg-white/10 backdrop-blur-md p-4 rounded-2xl border border-white/20 text-center"
                  >
                    Підказка: {DISNEY_LEVELS[currentLevelIndex].hint}
                  </motion.div>
                ) : (
                  <button
                    onClick={() => setShowHint(true)}
                    className="magic-button w-full flex items-center justify-center gap-2"
                    id="hint-btn"
                  >
                    Використати підказку ✨
                  </button>
                )}
              </AnimatePresence>
            </div>

            <div className="flex gap-2 justify-center mt-8">
              {DISNEY_LEVELS.map((_, i) => (
                <div 
                  key={i} 
                  className={`w-2 h-2 rounded-full transition-all duration-300 ${i === currentLevelIndex ? 'bg-magic-gold scale-125 shadow-[0_0_10px_#eab308]' : 'bg-white/20'}`}
                />
              ))}
            </div>
          </motion.div>
        )}

        {gameState === 'RESULTS' && (
          <motion.div
            key="results"
            initial={{ scale: 0.8, opacity: 0 }}
            animate={{ scale: 1, opacity: 1 }}
            className="flex flex-col items-center justify-center min-h-screen p-6 text-center"
          >
            <div className="magic-card w-full max-w-sm py-12 px-8">
              <Trophy className="w-24 h-24 text-magic-gold mx-auto mb-6" />
              <h2 className="text-4xl font-serif font-bold mb-2">Чудово!</h2>
              <p className="text-xl text-blue-200 mb-8">Магія повернулася!</p>
              
              <div className="text-6xl font-black text-magic-gold mb-12">
                {score} / {DISNEY_LEVELS.length}
              </div>
              
              <div className="flex flex-col gap-4">
                <button
                  onClick={startGame}
                  className="magic-button flex items-center justify-center gap-2 text-xl"
                  id="play-again-btn"
                >
                  <RefreshCcw className="w-6 h-6" />
                  Ще раз
                </button>
                <button
                  onClick={() => setGameState('MENU')}
                  className="bg-white/10 hover:bg-white/20 py-4 rounded-full font-bold transition-all"
                  id="menu-btn"
                >
                  В меню
                </button>
              </div>
            </div>
          </motion.div>
        )}
      </AnimatePresence>
      
      {/* Decorative Border */}
      <div className="fixed inset-0 border-[12px] border-white/5 pointer-events-none rounded-[40px] m-4" />
    </div>
  );
}
