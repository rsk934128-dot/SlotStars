'use client';

import Link from 'next/link';
import { Button } from '@/components/ui/button';
import { Avatar, AvatarFallback, AvatarImage } from '@/components/ui/avatar';
import { Coins, Gift, LogOut, Crown, Trophy } from 'lucide-react';
import { DailyBonusDialog } from './DailyBonusDialog';
import { useState } from 'react';
import { useUser, useAuth, useFirestore, useDoc, useMemoFirebase, updateDocumentNonBlocking } from '@/firebase';
import { doc, DocumentData } from 'firebase/firestore';
import {
  DropdownMenu,
  DropdownMenuContent,
  DropdownMenuItem,
  DropdownMenuLabel,
  DropdownMenuSeparator,
  DropdownMenuTrigger,
} from "@/components/ui/dropdown-menu"
import { Skeleton } from './ui/skeleton';

export function Header() {
  const [isBonusDialogOpen, setIsBonusDialogOpen] = useState(false);
  const { user, isUserLoading } = useUser();
  const auth = useAuth();
  const firestore = useFirestore();

  const userDocRef = useMemoFirebase(() => {
    if (!user) return null;
    return doc(firestore, 'user_accounts', user.uid);
  }, [firestore, user]);

  const { data: userAccount, isLoading: isUserAccountLoading } = useDoc<DocumentData>(userDocRef);
  
  const handleBonusClaim = (amount: number) => {
    if (userDocRef && userAccount) {
      updateDocumentNonBlocking(userDocRef, {
        balance: userAccount.balance + amount
      });
    }
  };

  const handleSignOut = () => {
    auth.signOut();
  };

  const walletBalance = userAccount?.balance ?? 0;

  return (
    <>
      <header className="sticky top-0 z-50 w-full border-b border-border/40 bg-background/95 backdrop-blur supports-[backdrop-filter]:bg-background/60">
        <div className="container flex h-16 max-w-screen-2xl items-center justify-between">
          <div className="flex items-center gap-4">
            <Link href="/" className="flex items-center gap-2 mr-4">
              <svg role="img" aria-label="SlotStars Logo" xmlns="http://www.w3.org/2000/svg" viewBox="0 0 24 24" fill="currentColor" className="h-7 w-7 text-primary">
                <path d="M12 1.25a3.75 3.75 0 0 0-3.75 3.75v.078A6.995 6.995 0 0 0 5.078 8.25v.078a3.75 3.75 0 0 0-3.828 3.672A3.75 3.75 0 0 0 5.078 15.672v.078a6.995 6.995 0 0 0 3.172 3.172h.078a3.75 3.75 0 0 0 7.344 0h.078a6.995 6.995 0 0 0 3.172-3.172v-.078a3.75 3.75 0 0 0 3.828-3.672A3.75 3.75 0 0 0 18.922 8.328v-.078a6.995 6.995 0 0 0-3.172-3.172h-.078A3.75 3.75 0 0 0 12 1.25zM9.5 7a2.5 2.5 0 1 1 0 5 2.5 2.5 0 0 1 0-5zm5 10a2.5 2.5 0 1 1 0-5 2.5 2.5 0 0 1 0 5z"/>
              </svg>
              <span className="hidden sm:inline-block text-xl font-bold font-headline">SlotStars</span>
            </Link>
            <nav className="hidden md:flex items-center gap-4 text-sm font-medium">
              <Link href="/#games" className="text-muted-foreground hover:text-foreground transition-colors">Games</Link>
              <Link href="/tournaments" className="text-muted-foreground hover:text-foreground transition-colors">Tournaments</Link>
              <Link href="/#leaderboard" className="text-muted-foreground hover:text-foreground transition-colors">Leaderboard</Link>
            </nav>
          </div>
          <div className="flex items-center gap-2 sm:gap-4">
            {isUserLoading ? (
              <div className="flex items-center gap-2">
                <Skeleton className="h-9 w-24 rounded-full" />
                <Skeleton className="h-9 w-24 rounded-md" />
                <Skeleton className="h-10 w-10 rounded-full" />
              </div>
            ) : user ? (
              <>
                <Button variant="ghost" size="icon" onClick={() => setIsBonusDialogOpen(true)} aria-label="Open Daily Bonus">
                  <Gift className="h-5 w-5 text-primary" />
                </Button>
                
                {isUserAccountLoading ? (
                  <div className="flex items-center gap-2">
                      <Skeleton className="h-9 w-24 rounded-full" />
                      <Skeleton className="h-9 w-24 rounded-md" />
                  </div>
                ) : (
                  <div className="flex items-center gap-2">
                      <div className="flex items-center gap-2 rounded-full bg-muted px-3 py-2">
                        <Coins className="h-5 w-5 text-coin" />
                        <span className="font-bold text-white text-sm">{walletBalance.toLocaleString()}</span>
                      </div>
                      <Button asChild size="sm" className="bg-coin/90 hover:bg-coin text-primary-foreground font-bold">
                        <Link href="/store">Get Coins</Link>
                      </Button>
                  </div>
                )}

                <DropdownMenu>
                  <DropdownMenuTrigger asChild>
                    <Button variant="ghost" className="relative h-10 w-10 rounded-full">
                       {userAccount?.isVip && <Crown className="absolute -top-1 -right-1 h-5 w-5 text-primary animate-pulse" />}
                      <Avatar>
                        <AvatarImage src={user.photoURL || `https://i.pravatar.cc/150?u=${user.uid}`} alt={user.displayName || "User"} />
                        <AvatarFallback>{user.email?.charAt(0).toUpperCase() || 'U'}</AvatarFallback>
                      </Avatar>
                    </Button>
                  </DropdownMenuTrigger>
                  <DropdownMenuContent className="w-56" align="end" forceMount>
                    <DropdownMenuLabel className="font-normal">
                      <div className="flex flex-col space-y-1">
                        <p className="text-sm font-medium leading-none">{user.displayName || user.email}</p>
                        {user.displayName && <p className="text-xs leading-none text-muted-foreground">
                          {user.email}
                        </p>}
                      </div>
                    </DropdownMenuLabel>
                    <DropdownMenuSeparator />
                    <DropdownMenuItem onClick={handleSignOut}>
                      <LogOut className="mr-2 h-4 w-4" />
                      <span>Log out</span>
                    </DropdownMenuItem>
                  </DropdownMenuContent>
                </DropdownMenu>
              </>
            ) : (
              <Button asChild>
                <Link href="/login">Sign In</Link>
              </Button>
            )}
          </div>
        </div>
      </header>
      {user && (
        <DailyBonusDialog
          isOpen={isBonusDialogOpen}
          onOpenChange={setIsBonusDialogOpen}
          onClaim={handleBonusClaim}
        />
      )}
    </>
  );
}
