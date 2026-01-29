'use client';

import { Button } from '@/components/ui/button';
import { Card, CardContent, CardDescription, CardFooter, CardHeader, CardTitle } from '@/components/ui/card';
import { useToast } from '@/hooks/use-toast';
import { Coins, Gem } from 'lucide-react';

const coinPacks = [
  { coins: 10000, price: 0.99, popular: false, icon: <Coins className="h-8 w-8 text-coin" /> },
  { coins: 50000, price: 4.99, popular: true, icon: <Gem className="h-8 w-8 text-primary" /> },
  { coins: 150000, price: 9.99, popular: false, icon: <Coins className="h-8 w-8 text-coin" /> },
];

export default function StorePage() {
  const { toast } = useToast();

  const handlePurchase = (coins: number) => {
    toast({
      title: 'Coming Soon!',
      description: `The purchase flow for ${coins.toLocaleString()} coins is not yet implemented.`,
    });
  };

  return (
    <div className="container mx-auto px-4 py-8">
      <h1 className="text-4xl font-bold font-headline text-center mb-8">Coin Store</h1>
      <p className="text-center text-muted-foreground mb-12 max-w-2xl mx-auto">
        Need more coins to keep the fun going? Choose one of our secure packages below. All purchases are handled securely via the Google Play Store.
      </p>
      <div className="grid grid-cols-1 md:grid-cols-3 gap-8 max-w-4xl mx-auto">
        {coinPacks.map((pack) => (
          <Card key={pack.coins} className={pack.popular ? 'border-primary shadow-lg shadow-primary/20' : ''}>
            <CardHeader className="items-center text-center">
              {pack.icon}
              <CardTitle className="text-4xl font-bold">{pack.coins.toLocaleString()}</CardTitle>
              <CardDescription>Coins</CardDescription>
            </CardHeader>
            <CardContent>
              {/* Maybe add some bonus info here later */}
            </CardContent>
            <CardFooter>
              <Button className="w-full text-lg" variant={pack.popular ? 'default' : 'secondary'} onClick={() => handlePurchase(pack.coins)}>
                Buy for ${pack.price}
              </Button>
            </CardFooter>
          </Card>
        ))}
      </div>
    </div>
  );
}
