

import { games } from '@/lib/data';
import { SlotMachine } from '@/components/SlotMachine';
import { CrashGame } from '@/components/CrashGame';
import { PlaceholderGame } from '@/components/PlaceholderGame';
import { notFound } from 'next/navigation';
import Link from 'next/link';
import { Button } from '@/components/ui/button';
import { ArrowLeft } from 'lucide-react';
import type { Game } from '@/lib/types';

export async function generateStaticParams() {
  return games.map((game) => ({
    slug: game.slug,
  }));
}

export default function SlotPage({ params }: { params: { slug: string } }) {
  const game = games.find((g) => g.slug === params.slug);

  if (!game) {
    notFound();
  }

  const renderGame = () => {
    switch (game.slug) {
      case 'aviator-crash':
        return <CrashGame game={game} />;
      case 'texas-holdem-poker':
      case 'classic-blackjack':
      case 'european-roulette':
        return <PlaceholderGame game={game} />;
      default:
        return <SlotMachine game={game} />;
    }
  };

  return (
    <div className="container mx-auto px-4 py-8">
      <div className="mb-8">
        <Button asChild variant="outline">
          <Link href="/#games">
            <ArrowLeft className="mr-2 h-4 w-4" /> Back to Games
          </Link>
        </Button>
      </div>
      <h1 className="text-4xl font-bold font-headline text-center mb-2">{game.name}</h1>
      <p className="text-muted-foreground text-center mb-8">
        {game.slug === 'aviator-crash' ? 'Cash out before the crash!' : 'Good luck, have fun!'}
      </p>
      
      {renderGame()}

      <div className="mt-8 text-center text-xs text-muted-foreground">
        <p>This game is for entertainment only. No real money is involved.</p>
      </div>
    </div>
  );
}
