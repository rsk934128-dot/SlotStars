
'use client';

import { useState, useCallback, useRef, useEffect } from 'react';
import { Button } from '@/components/ui/button';
import { Coins, Zap, Volume2, VolumeX } from 'lucide-react';
import { cn } from '@/lib/utils';
import { useToast } from '@/hooks/use-toast';
import type { Game } from '@/lib/types';

export function SlotMachine({ game }: { game: Game }) {
  const { symbols } = game;
  
  const tailwindColors = [
    'text-chart-1',
    'text-chart-2',
    'text-chart-3',
    'text-chart-4',
    'text-chart-5',
  ];

  const symbolColors = symbols.reduce((acc, symbol, index) => {
      acc[symbol] = tailwindColors[index % tailwindColors.length];
      return acc;
  }, {} as { [key: string]: string });


  const Reel = ({ finalSymbol, spinning }: { finalSymbol: string, spinning: boolean }) => (
    <div className="h-48 md:h-64 overflow-hidden bg-black/20 rounded-lg relative flex items-center justify-center text-6xl md:text-8xl border-2 border-transparent group-data-[win=true]:border-primary transition-all">
      <div className="absolute inset-0 bg-gradient-to-b from-transparent to-black/50" />
      <div
        className={cn(
          'absolute transition-all duration-500',
          spinning ? 'opacity-0 blur-sm' : 'opacity-100 blur-0'
        )}
      >
          <span className={cn(symbolColors[finalSymbol])}>{finalSymbol}</span>
      </div>
      {spinning && (
          <div className="animate-spin-reel-fast">
          {symbols.map((s, i) => (
              <div key={i} className={`py-2 ${symbolColors[s]}`}>{s}</div>
          ))}
          </div>
      )}
    </div>
  );

  const [reels, setReels] = useState<string[]>(() => [symbols[0], symbols[1], symbols[2]]);
  const [spinning, setSpinning] = useState(false);
  const [balance, setBalance] = useState(5000);
  const [betAmount, setBetAmount] = useState(100);
  const [win, setWin] = useState(false);
  const [isMuted, setIsMuted] = useState(false);
  const { toast } = useToast();

  const audio = useRef<{
    spin?: HTMLAudioElement;
    win?: HTMLAudioElement;
  }>({});

  useEffect(() => {
    audio.current.spin = new Audio('https://storage.googleapis.com/studioprompt-res/casino_slot_machine_spin_button_2_reels_002_89718.mp3');
    audio.current.win = new Audio('https://storage.googleapis.com/studioprompt-res/casino_slot_machine_jackpot_win_001.mp3');
    if(audio.current.spin) {
      audio.current.spin.loop = true;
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

  const spin = useCallback(() => {
    if (balance < betAmount) {
      toast({ title: "Not enough coins!", description: "Lower your bet or earn more coins.", variant: 'destructive'});
      return;
    }
    setSpinning(true);
    setWin(false);
    setBalance(prev => prev - betAmount);
    playSound('spin');

    setTimeout(() => {
      stopSound('spin');
      const newReels = reels.map(() => symbols[Math.floor(Math.random() * symbols.length)]);
      setReels(newReels);

      if (newReels.every(symbol => symbol === newReels[0])) {
        const winAmount = betAmount * 10;
        setBalance(prev => prev + winAmount);
        setWin(true);
        playSound('win');
        toast({ title: "JACKPOT!", description: `You won ${winAmount.toLocaleString()} coins!`, className: "bg-primary text-primary-foreground border-accent"});
      }

      setSpinning(false);
    }, 2000);
  }, [balance, betAmount, reels, toast, symbols, playSound, stopSound]);

  return (
    <div className="relative max-w-3xl mx-auto p-4 md:p-8 rounded-2xl bg-gradient-to-br from-card to-card/60 border border-border shadow-2xl shadow-primary/10" data-win={win}>
      <div className="absolute top-2 right-2 z-20">
        <Button variant="ghost" size="icon" onClick={() => setIsMuted(m => !m)}>
          {isMuted ? <VolumeX className="h-5 w-5" /> : <Volume2 className="h-5 w-5" />}
        </Button>
      </div>
      <div className="grid grid-cols-3 gap-2 md:gap-4 mb-8">
        {reels.map((symbol, i) => (
          <Reel key={i} finalSymbol={symbol} spinning={spinning} />
        ))}
      </div>

      <div className="flex flex-col md:flex-row items-center justify-between gap-4">
        <div className="flex items-center gap-2 sm:gap-4 p-2 bg-muted rounded-full">
          <Button size="sm" onClick={() => setBetAmount(p => Math.max(50, p - 50))} disabled={spinning}>-</Button>
          <div className="text-lg font-bold w-24 text-center">Bet: {betAmount}</div>
          <Button size="sm" onClick={() => setBetAmount(p => Math.min(1000, p + 50))} disabled={spinning}>+</Button>
        </div>

        <Button
          size="lg"
          className="w-full md:w-auto text-2xl font-bold py-8 bg-accent hover:bg-accent/90 disabled:bg-accent/50"
          onClick={spin}
          disabled={spinning}
        >
          {spinning ? 'Spinning...' : 'SPIN'}
          {!spinning && <Zap className="ml-2 h-6 w-6" />}
        </Button>

        <div className="flex items-center gap-2 rounded-full bg-muted px-4 py-2 text-lg">
          <Coins className="h-6 w-6 text-coin" />
          <span className="font-bold">{balance.toLocaleString()}</span>
        </div>
      </div>
      <style jsx>{`
        @keyframes spin-reel-fast {
          from { transform: translateY(-50%); }
          to { transform: translateY(50%); }
        }
        .animate-spin-reel-fast {
          animation: spin-reel-fast 0.1s linear infinite;
        }
      `}</style>
    </div>
  );
}
