
'use client';

import { useState, useEffect, useCallback, useRef } from 'react';
import { Button } from '@/components/ui/button';
import { Coins, Plane, Zap, Volume2, VolumeX, Timer } from 'lucide-react';
import { cn } from '@/lib/utils';
import { useToast } from '@/hooks/use-toast';
import type { Game } from '@/lib/types';
import { Card, CardContent } from '@/components/ui/card';
import { useUser, useFirestore, useDoc, updateDocumentNonBlocking, useMemoFirebase } from '@/firebase';
import { doc, DocumentData } from 'firebase/firestore';
import Link from 'next/link';

// Global game state simulation
type GameState = 'WAITING' | 'FLYING' | 'CRASHED';

const WAITING_TIME = 5000; // 5 seconds
const CRASHED_TIME = 3000; // 3 seconds

export function CrashGame({ game }: { game: Game }) {
  // Player-specific state
  const [betAmount, setBetAmount] = useState(100);
  const [playerBet, setPlayerBet] = useState<number | null>(null);
  const [hasCashedOut, setHasCashedOut] = useState(false);
  
  // "Global" game state (simulated on client)
  const [gameState, setGameState] = useState<GameState>('WAITING');
  const [multiplier, setMultiplier] = useState(1.0);
  const [crashPoint, setCrashPoint] = useState(1.0);
  const [countdown, setCountdown] = useState(WAITING_TIME / 1000);

  const [isMuted, setIsMuted] = useState(false);
  
  const { toast } = useToast();
  const animationFrameId = useRef<number>();
  const gameLoopTimeout = useRef<NodeJS.Timeout>();
  const countdownInterval = useRef<NodeJS.Timeout>();

  const { user } = useUser();
  const firestore = useFirestore();
  const userDocRef = useMemoFirebase(() => {
    if (!user) return null;
    return doc(firestore, 'user_accounts', user.uid);
  }, [firestore, user]);
  const { data: userAccount } = useDoc<DocumentData>(userDocRef);
  const balance = userAccount?.balance ?? 0;

  const audio = useRef<{
    start?: HTMLAudioElement;
    flying?: HTMLAudioElement;
    cashout?: HTMLAudioElement;
    crash?: HTMLAudioElement;
    tick?: HTMLAudioElement;
  }>({});

  useEffect(() => {
    // Using URLs that are more likely to be stable
    audio.current.start = new Audio('https://storage.googleapis.com/studioprompt-res/zapsplat_multimedia_game_sound_digital_bright_warm_plink_001_43294.mp3');
    audio.current.flying = new Audio('https://storage.googleapis.com/studioprompt-res/aircraft_prop_jet_cessna_fly_by_pass_001.mp3');
    audio.current.cashout = new Audio('https://storage.googleapis.com/studioprompt-res/zapsplat_multimedia_game_sound_positive_action_tone_001_51079.mp3');
    audio.current.crash = new Audio('https://storage.googleapis.com/studioprompt-res/zapsplat_explosions_short_tail_report_001_28014.mp3');
    audio.current.tick = new Audio('https://storage.googleapis.com/studioprompt-res/zapsplat_multimedia_game_sound_soft_tick_tock_001_51090.mp3');
    if (audio.current.flying) {
      audio.current.flying.loop = true;
    }
    // Cleanup function to clear all timeouts and intervals
    return () => {
        if (gameLoopTimeout.current) clearTimeout(gameLoopTimeout.current);
        if (countdownInterval.current) clearInterval(countdownInterval.current);
        if (animationFrameId.current) cancelAnimationFrame(animationFrameId.current);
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

  const startFlying = useCallback(() => {
    setGameState('FLYING');
    setMultiplier(1.0);
    setHasCashedOut(false);
    
    stopSound('tick');
    playSound('flying');

    const randomCrashPoint = Math.random() * 9 + 1.01;
    setCrashPoint(randomCrashPoint);
    
    const startTime = Date.now();

    const animate = () => {
      const elapsedTime = (Date.now() - startTime) / 1000;
      const newMultiplier = Math.pow(1.05, elapsedTime);
      
      if (newMultiplier >= randomCrashPoint) {
        setMultiplier(randomCrashPoint);
        setGameState('CRASHED');
      } else {
        setMultiplier(newMultiplier);
        animationFrameId.current = requestAnimationFrame(animate);
      }
    };
    animationFrameId.current = requestAnimationFrame(animate);
  }, [playSound, stopSound]);

  // Main Game Loop
  useEffect(() => {
    if (gameState === 'CRASHED') {
      if (animationFrameId.current) {
        cancelAnimationFrame(animationFrameId.current);
      }
      stopSound('flying');
      playSound('crash');

      if (playerBet && !hasCashedOut) {
        toast({
            title: "You Crashed!",
            description: `You lost ${playerBet.toLocaleString()} coins.`,
            variant: "destructive",
        })
      }

      setPlayerBet(null); // Reset bet for the next round
      gameLoopTimeout.current = setTimeout(() => setGameState('WAITING'), CRASHED_TIME);

    } else if (gameState === 'WAITING') {
      setCountdown(WAITING_TIME / 1000);
      playSound('tick');
      countdownInterval.current = setInterval(() => {
        setCountdown(prev => {
          if (prev <= 1) {
            if(countdownInterval.current) clearInterval(countdownInterval.current);
            return 0;
          }
          return prev - 1;
        });
      }, 1000);
      
      gameLoopTimeout.current = setTimeout(startFlying, WAITING_TIME);

    }
    
    return () => {
        if(gameLoopTimeout.current) clearTimeout(gameLoopTimeout.current);
        if(countdownInterval.current) clearInterval(countdownInterval.current);
    }
  }, [gameState, startFlying, playerBet, hasCashedOut, playSound, stopSound, toast]);
  
  const handleBet = () => {
    if (!user || !userDocRef) {
      toast({ title: "Please sign in to play!", variant: 'destructive'});
      return;
    }
    if (balance < betAmount) {
      toast({ title: "Not enough coins!", description: "Lower your bet or claim your daily bonus.", variant: 'destructive'});
      return;
    }
    if (gameState === 'WAITING' && !playerBet) {
        updateDocumentNonBlocking(userDocRef, { balance: balance - betAmount });
        setPlayerBet(betAmount);
        playSound('start');
        toast({
            title: "Bet Placed!",
            description: `Your bet of ${betAmount.toLocaleString()} is set for the next round.`,
        });
    }
  };

  const handleCashOut = () => {
    if (gameState !== 'FLYING' || !playerBet || hasCashedOut || !userDocRef) return;

    stopSound('flying');
    playSound('cashout');

    const winAmount = playerBet * multiplier;
    updateDocumentNonBlocking(userDocRef, { balance: balance + winAmount });
    setHasCashedOut(true);
    toast({
      title: 'Cashed Out!',
      description: `You won ${winAmount.toLocaleString()} coins at ${multiplier.toFixed(2)}x!`,
      className: 'bg-primary text-primary-foreground border-accent',
    });
  };
  
  useEffect(() => {
    return () => {
      stopSound('flying');
      if (animationFrameId.current) {
        cancelAnimationFrame(animationFrameId.current);
      }
    };
  }, [stopSound]);

  if (!user && typeof window !== 'undefined') {
    return (
      <div className="flex flex-col items-center justify-center text-center py-16">
        <p className="text-xl mb-4">Please sign in to play this game.</p>
        <Button asChild>
          <Link href="/login">Sign In</Link>
        </Button>
      </div>
    )
  }

  const canBet = gameState === 'WAITING' && playerBet === null;
  const canCashOut = gameState === 'FLYING' && playerBet !== null && !hasCashedOut;
  
  const planeRotation = -45 + Math.min((multiplier - 1) * 2, 15);
  const planeScale = 1 + Math.min((multiplier - 1) / 20, 0.5);

  const getDisplayMessage = () => {
      switch(gameState) {
          case 'WAITING':
            return (
                <div className="text-center z-10">
                     <p className="text-2xl md:text-4xl font-bold flex items-center justify-center gap-2">
                        <Timer className="animate-spin" /> Next round in {countdown}s...
                     </p>
                    {playerBet ? (
                        <p className="text-muted-foreground mt-2">Your bet of {playerBet.toLocaleString()} is locked in!</p>
                    ) : (
                        <p className="text-muted-foreground mt-2">Place your bet for the next round!</p>
                    )}
                </div>
            );
          case 'CRASHED':
             return (
                <div className="text-center z-10">
                    <p className="text-5xl md:text-7xl font-bold text-destructive animate-pulse">
                        CRASHED @ {crashPoint.toFixed(2)}x
                    </p>
                </div>
             );
          case 'FLYING':
             if (playerBet && hasCashedOut) {
                 return (
                    <p className="absolute top-10 left-1/2 -translate-x-1/2 text-2xl font-bold text-primary z-20">
                        You cashed out!
                    </p>
                 )
             }
             return null; // The multiplier is shown instead
          default:
            return null;
      }
  }

  return (
    <div className="relative max-w-3xl mx-auto p-4 md:p-8 rounded-2xl bg-gradient-to-br from-card to-card/60 border border-border shadow-2xl shadow-primary/10">
      <div className="absolute top-2 right-2 z-20">
        <Button variant="ghost" size="icon" onClick={() => setIsMuted(m => !m)}>
          {isMuted ? <VolumeX className="h-5 w-5" /> : <Volume2 className="h-5 w-5" />}
        </Button>
      </div>
      <Card 
        className={cn(
          "relative w-full h-80 mb-8 bg-gradient-to-b from-background to-secondary/40 overflow-hidden border-2 border-border transition-all",
          { "animate-screen-shake": gameState === 'CRASHED' }
        )}
      >
        <div className="absolute inset-0 pointer-events-none">
            {/* Stars */}
            <div className="absolute w-1 h-1 bg-white/80 rounded-full top-[10%] left-[15%] animate-pulse" style={{animationDelay: '0.1s'}} />
            <div className="absolute w-px h-px bg-white/60 rounded-full top-[20%] left-[80%] animate-pulse" style={{animationDelay: '0.3s'}} />
            <div className="absolute w-1 h-1 bg-white/80 rounded-full top-[40%] left-[40%] animate-pulse" style={{animationDelay: '0.5s'}} />
            <div className="absolute w-px h-px bg-white/60 rounded-full top-[65%] left-[10%] animate-pulse" style={{animationDelay: '0.7s'}} />
            <div className="absolute w-1 h-1 bg-white/80 rounded-full top-[75%] left-[90%] animate-pulse" style={{animationDelay: '0.9s'}} />
            <div className="absolute w-px h-px bg-white/60 rounded-full top-[90%] left-[50%] animate-pulse" style={{animationDelay: '1.1s'}} />
        </div>
        <CardContent className="p-4 h-full flex items-center justify-center">
            {getDisplayMessage()}
          
          {gameState === 'FLYING' && (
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
                className={cn(
                    "absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 text-7xl font-bold text-white transition-all",
                    { 'text-primary': hasCashedOut }
                )}
                style={{
                  transform: `translate(-50%, -50%) scale(${1 + (multiplier - 1) / 40})`,
                  filter: 'drop-shadow(0 0 15px hsl(var(--primary)))',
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
          <Button size="sm" onClick={() => setBetAmount(p => Math.max(50, p - 50))} disabled={!canBet}>-</Button>
          <div className="text-lg font-bold w-full text-center">Bet: {betAmount}</div>
          <Button size="sm" onClick={() => setBetAmount(p => Math.min(1000, p + 50))} disabled={!canBet}>+</Button>
        </div>

        {canCashOut ? (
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
            disabled={!canBet}
          >
            {playerBet ? 'WAITING...' : 'BET'}
            {!playerBet && <Zap className="ml-2 h-6 w-6" />}
          </Button>
        )}

        <div className="flex items-center gap-2 rounded-full bg-muted px-4 py-2 text-lg w-full md:w-auto justify-center">
          <Coins className="h-6 w-6 text-coin" />
          <span className="font-bold">{balance.toLocaleString()}</span>
        </div>
      </div>
      <style jsx>{`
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
