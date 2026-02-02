'use client';

import { useState, useEffect } from 'react';
import { Button } from "@/components/ui/button";
import { Dialog, DialogContent, DialogHeader, DialogTitle, DialogDescription, DialogFooter } from "@/components/ui/dialog";
import { Gift, PartyPopper, Tv } from 'lucide-react';
import { useToast } from '@/hooks/use-toast';

interface DailyBonusDialogProps {
  isOpen: boolean;
  onOpenChange: (isOpen: boolean) => void;
  onClaim: (amount: number) => void;
}

export function DailyBonusDialog({ isOpen, onOpenChange, onClaim }: DailyBonusDialogProps) {
  const [bonusAmount, setBonusAmount] = useState(0);
  const [isClaimed, setIsClaimed] = useState(false);
  const [isWatchingAd, setIsWatchingAd] = useState(false);
  const [adBonusClaimed, setAdBonusClaimed] = useState(false);
  const { toast } = useToast();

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
      toast({
          title: "Bonus Claimed!",
          description: `You received ${bonusAmount.toLocaleString()} coins.`,
      })
    }
  };

  const handleWatchAd = () => {
    // --- REAL INTEGRATION POINT ---
    // In a real app, this would trigger an ad SDK (like Google AdMob) to show a rewarded video ad.
    // The onClaim(500) call would be placed in the ad SDK's success callback.
    setIsWatchingAd(true);
    setTimeout(() => {
      const adBonus = 500;
      onClaim(adBonus);
      setIsWatchingAd(false);
      setAdBonusClaimed(true);
      toast({
        title: 'Ad Watched!',
        description: `You received an extra ${adBonus.toLocaleString()} coins!`,
        className: 'bg-primary text-primary-foreground border-accent',
      });
    }, 3000); // Simulating a 3-second ad
  };
  
  useEffect(() => {
    // Reset when dialog is closed so it can be used again the next day
    if (!isOpen) {
      setTimeout(() => {
        setIsClaimed(false);
        setBonusAmount(0);
        setIsWatchingAd(false);
        setAdBonusClaimed(false);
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
          <PartyPopper className="h-16 w-16 text-primary animate-bounce" />
          <p className="text-lg">You have received</p>
          <p className="text-5xl font-bold text-primary animate-pulse">{bonusAmount.toLocaleString()}</p>
          <p className="text-lg">coins!</p>
          
          {isClaimed && (
             <div className="w-full mt-6 pt-6 border-t border-border/50 space-y-4">
              {!adBonusClaimed ? (
                <>
                  <p className="font-semibold text-foreground">Want more coins?</p>
                  <Button
                    variant="outline"
                    className="w-full"
                    onClick={handleWatchAd}
                    disabled={isWatchingAd}
                  >
                    {isWatchingAd ? (
                      "Loading Ad..."
                    ) : (
                      <>
                        <Tv className="mr-2 h-5 w-5" />
                        Watch Ad for 500 Extra Coins
                      </>
                    )}
                  </Button>
                </>
              ) : (
                 <p className="font-semibold text-primary">You received an extra 500 coins!</p>
              )}
             </div>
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
