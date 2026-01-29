'use client';

import { Button } from '@/components/ui/button';
import { Card, CardContent, CardDescription, CardFooter, CardHeader, CardTitle } from '@/components/ui/card';
import { useToast } from '@/hooks/use-toast';
import { Coins, Gem, Crown, Check } from 'lucide-react';
import { useUser, useFirestore, useDoc, updateDocumentNonBlocking, useMemoFirebase } from '@/firebase';
import { doc, DocumentData } from 'firebase/firestore';
import Link from 'next/link';
import { Separator } from '@/components/ui/separator';

const coinPacks = [
  { id: 'coins_10000', coins: 10000, price: 0.99, popular: false, icon: <Coins className="h-8 w-8 text-coin" /> },
  { id: 'coins_50000', coins: 50000, price: 4.99, popular: true, icon: <Gem className="h-8 w-8 text-primary" /> },
  { id: 'coins_150000', coins: 150000, price: 9.99, popular: false, icon: <Coins className="h-8 w-8 text-coin" /> },
];

const vipPass = {
  id: 'vip_monthly',
  price: 4.99,
  features: [
    "2x Daily Bonus Coins",
    "Ad-Free Experience",
    "Exclusive VIP Games",
    "Special VIP Badge on Profile",
    "Access to VIP-only Tournaments",
  ]
}

export default function StorePage() {
  const { toast } = useToast();
  const { user, isUserLoading } = useUser();
  const firestore = useFirestore();

  const userDocRef = useMemoFirebase(() => {
    if (!user) return null;
    return doc(firestore, 'user_accounts', user.uid);
  }, [firestore, user]);

  const { data: userAccount } = useDoc<DocumentData>(userDocRef);

  const handlePurchase = (pack: { id: string; coins: number; price: number }) => {
    if (!user || !userDocRef || userAccount === undefined || userAccount === null) {
      toast({
        variant: 'destructive',
        title: 'Please sign in',
        description: 'You need to be logged in to purchase coins.',
      });
      return;
    }
    
    // In a real app, this would trigger the Google Play Billing flow.
    // For now, we'll simulate a successful purchase and add the coins directly.
    
    const currentBalance = userAccount.balance || 0;
    updateDocumentNonBlocking(userDocRef, {
      balance: currentBalance + pack.coins,
    });
    
    toast({
      title: 'Purchase Successful!',
      description: `You have received ${pack.coins.toLocaleString()} coins.`,
      className: 'bg-primary text-primary-foreground border-accent',
    });
  };
  
  const handleVipPurchase = () => {
    if (!user) {
      toast({
        variant: 'destructive',
        title: 'Please sign in',
        description: 'You need to be logged in to purchase a VIP Pass.',
      });
      return;
    }

    // In a real app, this would trigger the Google Play Subscription flow.
    // For now, we'll just simulate a successful purchase.
    // We could add a 'isVip: true' field to the user's document in Firestore.
    
    toast({
      title: 'Welcome to the Club!',
      description: 'Your VIP Pass is now active!',
      className: 'bg-primary text-primary-foreground border-accent',
    });
  };


  if (isUserLoading) {
    return (
        <div className="container mx-auto px-4 py-8 text-center">
            <p>Loading Store...</p>
        </div>
    )
  }

  if (!user) {
    return (
        <div className="container mx-auto px-4 py-8 text-center flex flex-col items-center justify-center gap-4">
            <h1 className="text-2xl font-bold">Please Sign In</h1>
            <p className="text-muted-foreground">You need to be logged in to view the store.</p>
            <Button asChild>
                <Link href="/login">Sign In</Link>
            </Button>
        </div>
    )
  }

  return (
    <div className="container mx-auto px-4 py-8">
      <h1 className="text-4xl font-bold font-headline text-center mb-4">Store</h1>
      <p className="text-center text-muted-foreground mb-12 max-w-2xl mx-auto">
        Enhance your experience! Purchase coin packs to play more or subscribe to our VIP Pass for exclusive benefits. All purchases are securely handled.
      </p>

      {/* VIP Pass Section */}
      <section className="mb-16">
        <h2 className="text-3xl font-bold font-headline text-center mb-8">VIP Pass</h2>
        <div className="max-w-md mx-auto">
          <Card className="border-primary shadow-lg shadow-primary/20 bg-gradient-to-br from-card to-secondary/20">
            <CardHeader className="items-center text-center">
              <Crown className="h-12 w-12 text-primary animate-pulse" />
              <CardTitle className="text-4xl font-bold">VIP Pass</CardTitle>
              <CardDescription>Unlock Premium Benefits</CardDescription>
            </CardHeader>
            <CardContent className="space-y-3">
              <ul className="space-y-2 text-center text-foreground/90">
                {vipPass.features.map((feature, index) => (
                  <li key={index} className="flex items-center gap-3">
                    <Check className="h-5 w-5 text-primary" />
                    <span>{feature}</span>
                  </li>
                ))}
              </ul>
            </CardContent>
            <CardFooter>
              <Button className="w-full text-lg" variant={'default'} onClick={handleVipPurchase}>
                Subscribe for ${vipPass.price}/month
              </Button>
            </CardFooter>
          </Card>
        </div>
      </section>

      <Separator className="my-16" />

      {/* Coin Store Section */}
      <section>
        <h2 className="text-3xl font-bold font-headline text-center mb-8">Coin Packs</h2>
        <div className="grid grid-cols-1 md:grid-cols-3 gap-8 max-w-4xl mx-auto">
          {coinPacks.map((pack) => (
            <Card key={pack.id} className={pack.popular ? 'border-primary shadow-lg shadow-primary/20' : 'bg-card/70'}>
              <CardHeader className="items-center text-center">
                {pack.icon}
                <CardTitle className="text-4xl font-bold">{pack.coins.toLocaleString()}</CardTitle>
                <CardDescription>Coins</CardDescription>
              </CardHeader>
              <CardContent>
                {/* Maybe add some bonus info here later */}
              </CardContent>
              <CardFooter>
                <Button className="w-full text-lg" variant={pack.popular ? 'default' : 'secondary'} onClick={() => handlePurchase(pack)}>
                  Buy for ${pack.price}
                </Button>
              </CardFooter>
            </Card>
          ))}
        </div>
      </section>

      <div className="mt-16 text-center text-xs text-muted-foreground max-w-3xl mx-auto space-y-2">
        <p>VIP Subscription is for entertainment purposes. Coins and perks have no monetary value. Subscriptions and purchases are processed securely. All sales are final. Play-money coins cannot be exchanged for cash or transferred.</p>
        <p>By making a purchase, you agree to our terms of service.</p>
      </div>
    </div>
  );
}
