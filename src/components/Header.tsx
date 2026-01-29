
'use client';

import Link from 'next/link';
import { Button } from '@/components/ui/button';
import { Avatar, AvatarFallback, AvatarImage } from '@/components/ui/avatar';
import { Coins, Gift } from 'lucide-react';
import { DailyBonusDialog } from './DailyBonusDialog';
import { useState } from 'react';

export function Header() {
  const [isBonusDialogOpen, setIsBonusDialogOpen] = useState(false);
  const [walletBalance, setWalletBalance] = useState(5000);

  const handleBonusClaim = (amount: number) => {
    setWalletBalance(prev => prev + amount);
  };

  return (
    <>
      <header className="sticky top-0 z-50 w-full border-b border-border/40 bg-background/95 backdrop-blur supports-[backdrop-filter]:bg-background/60">
        <div className="container flex h-16 max-w-screen-2xl items-center justify-between">
          <Link href="/" className="flex items-center gap-2 mr-4">
            <svg role="img" aria-label="SlotStars Logo" xmlns="http://www.w3.org/2000/svg" viewBox="0 0 24 24" fill="currentColor" className="h-7 w-7 text-primary">
              <path d="M12 1.25a3.75 3.75 0 0 0-3.75 3.75v.078A6.995 6.995 0 0 0 5.078 8.25v.078a3.75 3.75 0 0 0-3.828 3.672A3.75 3.75 0 0 0 5.078 15.672v.078a6.995 6.995 0 0 0 3.172 3.172h.078a3.75 3.75 0 0 0 7.344 0h.078a6.995 6.995 0 0 0 3.172-3.172v-.078a3.75 3.75 0 0 0 3.828-3.672A3.75 3.75 0 0 0 18.922 8.328v-.078a6.995 6.995 0 0 0-3.172-3.172h-.078A3.75 3.75 0 0 0 12 1.25zM9.5 7a2.5 2.5 0 1 1 0 5 2.5 2.5 0 0 1 0-5zm5 10a2.5 2.5 0 1 1 0-5 2.5 2.5 0 0 1 0 5z"/>
            </svg>
            <span className="hidden sm:inline-block text-xl font-bold font-headline">SlotStars</span>
          </Link>
          <div className="flex items-center gap-2 sm:gap-4">
            <Button variant="ghost" size="icon" onClick={() => setIsBonusDialogOpen(true)} aria-label="Open Daily Bonus">
              <Gift className="h-5 w-5 text-primary" />
            </Button>
            <div className="flex items-center gap-2 rounded-full bg-muted px-3 py-2">
              <Coins className="h-5 w-5 text-coin" />
              <span className="font-bold text-white text-sm">{walletBalance.toLocaleString()}</span>
            </div>
            <Avatar>
              <AvatarImage src="https://picsum.photos/seed/user/40/40" alt="User" />
              <AvatarFallback>U</AvatarFallback>
            </Avatar>
          </div>
        </div>
      </header>
      <DailyBonusDialog
        isOpen={isBonusDialogOpen}
        onOpenChange={setIsBonusDialogOpen}
        onClaim={handleBonusClaim}
      />
    </>
  );
}
