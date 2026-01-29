
'use client';

import { useState, useEffect } from 'react';
import { Button } from "@/components/ui/button";
import { Dialog, DialogContent, DialogHeader, DialogTitle, DialogDescription, DialogFooter } from "@/components/ui/dialog";
import { Gift, PartyPopper } from 'lucide-react';

interface DailyBonusDialogProps {
  isOpen: boolean;
  onOpenChange: (isOpen: boolean) => void;
  onClaim: (amount: number) => void;
}

export function DailyBonusDialog({ isOpen, onOpenChange, onClaim }: DailyBonusDialogProps) {
  const [bonusAmount, setBonusAmount] = useState(0);
  const [isClaimed, setIsClaimed] = useState(false);

  useEffect(() => {
    if (isOpen && !isClaimed) {
      // Generate random bonus between 500 and 2500, only once per dialog open
      const randomBonus = Math.floor(Math.random() * 2001) + 500;
      setBonusAmount(randomBonus);
    }
  }, [isOpen, isClaimed]);

  const handleClaim = () => {
    if (bonusAmount > 0) {
      onClaim(bonusAmount);
      setIsClaimed(true);
    }
  };
  
  useEffect(() => {
    // Reset when dialog is closed so it can be used again the next day
    if (!isOpen) {
      setTimeout(() => {
        setIsClaimed(false);
        setBonusAmount(0);
      }, 300); // Reset after closing animation
    }
  }, [isOpen]);

  return (
    <Dialog open={isOpen} onOpenChange={onOpenChange}>
      <DialogContent className="sm:max-w-[425px] bg-background border-primary shadow-lg shadow-primary/20">
        <DialogHeader>
          <DialogTitle className="text-2xl text-center font-headline flex items-center justify-center gap-2">
            <Gift className="h-6 w-6 text-primary" /> Daily Bonus!
          </DialogTitle>
          <DialogDescription className="text-center">
            Your daily reward is here. Claim it now!
          </DialogDescription>
        </DialogHeader>
        <div className="py-8 text-center flex flex-col items-center justify-center gap-4">
          {isClaimed ? (
            <>
              <p className="text-lg">Come back tomorrow for another bonus!</p>
            </>
          ) : (
            <>
              <PartyPopper className="h-16 w-16 text-primary animate-bounce" />
              <p className="text-lg">You have received</p>
              <p className="text-5xl font-bold text-primary animate-pulse">{bonusAmount.toLocaleString()}</p>
              <p className="text-lg">coins!</p>
            </>
          )}
        </div>
        <DialogFooter>
          <Button
            type="button"
            className="w-full bg-accent hover:bg-accent/90 text-accent-foreground"
            onClick={handleClaim}
            disabled={isClaimed || bonusAmount === 0}
          >
            {isClaimed ? "Claimed!" : "Claim Now!"}
          </Button>
        </DialogFooter>
      </DialogContent>
    </Dialog>
  );
}
