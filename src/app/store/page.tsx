'use client';

import { Button } from '@/components/ui/button';
import { Card, CardContent, CardDescription, CardFooter, CardHeader, CardTitle } from '@/components/ui/card';
import { useToast } from '@/hooks/use-toast';
import { Coins, Gem } from 'lucide-react';
import { useUser, useFirestore, useDoc, updateDocumentNonBlocking, useMemoFirebase } from '@/firebase';
import { doc, DocumentData } from 'firebase/firestore';
import Link from 'next/link';

const coinPacks = [
  { id: 'coins_10000', coins: 10000, price: 0.99, popular: false, icon: <Coins className="h-8 w-8 text-coin" /> },
  { id: 'coins_50000', coins: 50000, price: 4.99, popular: true, icon: <Gem className="h-8 w-8 text-primary" /> },
  { id: 'coins_150000', coins: 150000, price: 9.99, popular: false, icon: <Coins className="h-8 w-8 text-coin" /> },
];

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
            <p className="text-muted-foreground">You need to be logged in to view the coin store.</p>
            <Button asChild>
                <Link href="/login">Sign In</Link>
            </Button>
        </div>
    )
  }

  return (
    <div className="container mx-auto px-4 py-8">
      <h1 className="text-4xl font-bold font-headline text-center mb-8">Coin Store</h1>
      <p className="text-center text-muted-foreground mb-12 max-w-2xl mx-auto">
        Need more coins to keep the fun going? Choose one of our secure packages below. All purchases are handled securely via the Google Play Store.
      </p>
      <div className="grid grid-cols-1 md:grid-cols-3 gap-8 max-w-4xl mx-auto">
        {coinPacks.map((pack) => (
          <Card key={pack.id} className={pack.popular ? 'border-primary shadow-lg shadow-primary/20' : ''}>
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
      <div className="mt-12 text-center text-xs text-muted-foreground max-w-3xl mx-auto space-y-2">
        <p>Purchases are processed securely through the Google Play Store. All sales are final. Play-money coins have no real-world value and cannot be exchanged for cash or transferred.</p>
        <p>By making a purchase, you agree to our terms of service.</p>
      </div>
    </div>
  );
}
