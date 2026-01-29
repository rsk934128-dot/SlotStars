
'use client';

import { useState, useEffect, useCallback, useRef } from 'react';
import { Button } from '@/components/ui/button';
import { Coins, Plane, Zap, Volume2, VolumeX } from 'lucide-react';
import { cn } from '@/lib/utils';
import { useToast } from '@/hooks/use-toast';
import type { Game } from '@/lib/types';
import { Card, CardContent } from '@/components/ui/card';

type GameState = 'WAITING' | 'FLYING' | 'CRASHED' | 'CASHED_OUT';

export function CrashGame({ game }: { game: Game }) {
  const [balance, setBalance] = useState(5000);
  const [betAmount, setBetAmount] = useState(100);
  const [gameState, setGameState] = useState<GameState>('WAITING');
  const [multiplier, setMultiplier] = useState(1.0);
  const [crashPoint, setCrashPoint] = useState(1.0);
  const [isMuted, setIsMuted] = useState(false);
  
  const { toast } = useToast();
  const animationFrameId = useRef<number>();

  const audio = useRef<{
    start?: HTMLAudioElement;
    flying?: HTMLAudioElement;
    cashout?: HTMLAudioElement;
    crash?: HTMLAudioElement;
  }>({});

  useEffect(() => {
    audio.current.start = new Audio('https://firebasestudio-public.storage.googleapis.com/slot-sounds/start.mp3');
    audio.current.flying = new Audio('https://firebasestudio-public.storage.googleapis.com/slot-sounds/flying.mp3');
    audio.current.cashout = new Audio('https://firebasestudio-public.storage.googleapis.com/slot-sounds/cashout.mp3');
    audio.current.crash = new Audio('https://firebasestudio-public.storage.googleapis.com/slot-sounds/crash.mp3');
    if (audio.current.flying) {
      audio.current.flying.loop = true;
    }
  }, []);

  const playSound = useCallback((sound: keyof typeof audio.current) => {
    if (!isMuted && audio.current[sound]) {
      audio.current[sound]!.currentTime = 0;
      audio.current[sound]!.play().catch(e => console.error("Audio play failed", e));
    }
  }, [isMuted]);

  const stopSound = useCallback((sound: keyof typeof audio.current) => {
    if (audio.current[sound]) {
      audio.current[sound]!.pause();
      audio.current[sound]!.currentTime = 0;
    }
  }, []);


  const startRound = useCallback(() => {
    setGameState('FLYING');
    setMultiplier(1.0);

    playSound('flying');

    // Plane will crash at a random multiplier between 1.01x and 10x
    const randomCrashPoint = Math.random() * 9 + 1.01;
    setCrashPoint(randomCrashPoint);
    
    const startTime = Date.now();

    const animate = () => {
      const elapsedTime = (Date.now() - startTime) / 1000; // in seconds
      const currentMultiplier = Math.pow(1.05, elapsedTime).toFixed(2);
      const newMultiplier = parseFloat(currentMultiplier);
      
      if (newMultiplier >= randomCrashPoint) {
        setMultiplier(randomCrashPoint);
        setGameState('CRASHED');
        stopSound('flying');
        playSound('crash');
        if (animationFrameId.current) {
          cancelAnimationFrame(animationFrameId.current);
        }
      } else {
        setMultiplier(newMultiplier);
        animationFrameId.current = requestAnimationFrame(animate);
      }
    };

    animationFrameId.current = requestAnimationFrame(animate);
  }, [playSound, stopSound]);
  
  const handleBet = () => {
    if (balance < betAmount) {
      toast({ title: "Not enough coins!", description: "Lower your bet or earn more coins.", variant: 'destructive'});
      return;
    }
    setBalance(prev => prev - betAmount);
    playSound('start');
    startRound();
  };

  const handleCashOut = () => {
    if (gameState !== 'FLYING') return;

    stopSound('flying');
    playSound('cashout');

    const winAmount = betAmount * multiplier;
    setBalance(prev => prev + winAmount);
    setGameState('CASHED_OUT');
    toast({
      title: 'Cashed Out!',
      description: `You won ${winAmount.toLocaleString()} coins at ${multiplier.toFixed(2)}x!`,
      className: 'bg-primary text-primary-foreground border-accent',
    });
    if (animationFrameId.current) {
      cancelAnimationFrame(animationFrameId.current);
    }
  };
  
  useEffect(() => {
    return () => {
      stopSound('flying');
      if (animationFrameId.current) {
        cancelAnimationFrame(animationFrameId.current);
      }
    };
  }, [stopSound]);
  
  const isPlaying = gameState === 'FLYING' || gameState === 'CASHED_OUT';
  const planeRotation = -45 + Math.min((multiplier - 1) * 2, 15);
  const planeScale = 1 + Math.min((multiplier - 1) / 20, 0.5);

  return (
    <div className="relative max-w-3xl mx-auto p-4 md:p-8 rounded-2xl bg-gradient-to-br from-card to-card/60 border border-border shadow-2xl shadow-primary/10">
      <div className="absolute top-2 right-2 z-20">
        <Button variant="ghost" size="icon" onClick={() => setIsMuted(m => !m)}>
          {isMuted ? <VolumeX className="h-5 w-5" /> : <Volume2 className="h-5 w-5" />}
        </Button>
      </div>
      <Card 
        className={cn(
          "relative w-full h-80 mb-8 bg-black/50 overflow-hidden border-2 border-border transition-all",
          { "animate-screen-shake": gameState === 'CRASHED' }
        )}
        style={{
          backgroundImage: `
            linear-gradient(hsl(var(--primary) / 0.1) 1px, transparent 1px),
            linear-gradient(to right, hsl(var(--primary) / 0.1) 1px, transparent 1px)
          `,
          backgroundSize: '2rem 2rem',
          animation: gameState === 'FLYING' ? 'pan-grid 10s linear infinite' : 'none',
        }}
      >
        <CardContent className="p-4 h-full flex items-center justify-center">
          {gameState !== 'FLYING' && gameState !== 'CASHED_OUT' && (
            <div className="text-center z-10">
              {gameState === 'CRASHED' && (
                <>
                  <p className="text-5xl md:text-7xl font-bold text-destructive animate-pulse">
                    CRASHED @ {crashPoint.toFixed(2)}x
                  </p>
                  <p className="text-muted-foreground mt-2">Better luck next time!</p>
                </>
              )}
               {gameState === 'WAITING' && (
                <>
                  <p className="text-2xl text-muted-foreground">Place your bet to start</p>
                </>
              )}
            </div>
          )}

          {(gameState === 'FLYING' || gameState === 'CASHED_OUT') && (
            <div className="absolute w-full h-full">
              <Plane
                className="absolute text-white transition-all duration-100 ease-linear"
                style={{
                  left: `${Math.min(((multiplier - 1) / (crashPoint -1)) * 90, 90)}%`,
                  bottom: `${Math.pow(Math.min((multiplier - 1) / (crashPoint - 1), 1), 1.5) * 80}%`,
                  transform: `rotate(${planeRotation}deg) scale(${planeScale})`,
                  width: '50px',
                  height: '50px',
                  filter: 'drop-shadow(0 0 5px white)'
                }}
              />
               <p 
                className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 text-7xl font-bold text-white transition-all"
                style={{
                  transform: `translate(-50%, -50%) scale(${1 + (multiplier - 1) / 40})`,
                  filter: 'drop-shadow(0 0 15px hsl(var(--primary)))',
                  color: gameState === 'CASHED_OUT' ? 'hsl(var(--primary))' : 'white',
                }}
               >
                {multiplier.toFixed(2)}x
               </p>
            </div>
          )}
        </CardContent>
      </Card>
      
      <div className="flex flex-col md:flex-row items-center justify-between gap-4">
        <div className="flex items-center gap-2 sm:gap-4 p-2 bg-muted rounded-full w-full md:w-auto">
          <Button size="sm" onClick={() => setBetAmount(p => Math.max(50, p - 50))} disabled={isPlaying}>-</Button>
          <div className="text-lg font-bold w-full text-center">Bet: {betAmount}</div>
          <Button size="sm" onClick={() => setBetAmount(p => Math.min(1000, p + 50))} disabled={isPlaying}>+</Button>
        </div>

        {gameState === 'FLYING' ? (
          <Button
            size="lg"
            className="w-full md:w-auto text-2xl font-bold py-8 bg-green-500 hover:bg-green-600 shadow-lg shadow-green-500/20 animate-pulse"
            onClick={handleCashOut}
          >
            Cash Out @ {multiplier.toFixed(2)}x
          </Button>
        ) : (
          <Button
            size="lg"
            className="w-full md:w-auto text-2xl font-bold py-8 bg-accent hover:bg-accent/90 shadow-lg shadow-primary/20"
            onClick={handleBet}
            disabled={isPlaying}
          >
            {gameState === 'WAITING' ? 'BET' : 'PLAY AGAIN'}
            <Zap className="ml-2 h-6 w-6" />
          </Button>
        )}

        <div className="flex items-center gap-2 rounded-full bg-muted px-4 py-2 text-lg w-full md:w-auto justify-center">
          <Coins className="h-6 w-6 text-coin" />
          <span className="font-bold">{balance.toLocaleString()}</span>
        </div>
      </div>
      <style jsx>{`
        @keyframes pan-grid {
          0% { background-position: 0% 0%; }
          100% { background-position: 100% 100%; }
        }
        @keyframes screen-shake {
          0%, 100% { transform: translateX(0); }
          20%, 60% { transform: translateX(-5px); }
          40%, 80% { transform: translateX(5px); }
        }
        .animate-screen-shake {
          animation: screen-shake 0.3s ease-in-out;
        }
      `}</style>
    </div>
  );
}
