import { games, players } from '@/lib/data';
import type { Game } from '@/lib/types';
import { GameCard } from '@/components/GameCard';
import { Leaderboard } from '@/components/Leaderboard';
import { GameRecommender } from '@/components/GameRecommender';
import { Button } from '@/components/ui/button';
import { ArrowRight, Star } from 'lucide-react';
import Link from 'next/link';

export default function Home() {
  return (
    <div className="container mx-auto px-4 py-8">
      {/* Hero Section */}
      <section className="relative text-center bg-gradient-to-b from-primary/20 to-transparent rounded-xl p-8 md:p-16 mb-16 overflow-hidden">
        <div className="absolute inset-0 bg-grid-slate-100/[0.03] bg-[25px_25px] [mask-image:linear-gradient(180deg,white,rgba(255,255,255,0))]"></div>
        <h1 className="text-5xl md:text-7xl font-bold font-headline text-transparent bg-clip-text bg-gradient-to-r from-white to-primary/60 mb-4">
          Welcome to SlotStars
        </h1>
        <p className="text-lg md:text-xl text-muted-foreground max-w-2xl mx-auto mb-8">
          Experience the thrill of Vegas-style slots, completely for fun. No real money, just pure entertainment and dazzling wins!
        </p>
        <Button size="lg" className="bg-accent hover:bg-accent/90" asChild>
          <Link href="#games">
            Explore Games <ArrowRight className="ml-2 h-5 w-5" />
          </Link>
        </Button>
      </section>

      {/* Themed Slot Games Section */}
      <section id="games" className="mb-16 scroll-mt-20">
        <h2 className="text-3xl font-bold font-headline mb-8 text-center flex items-center justify-center gap-2">
          <Star className="text-primary" /> Themed Slot Games
        </h2>
        <div className="grid grid-cols-2 md:grid-cols-3 lg:grid-cols-4 xl:grid-cols-5 gap-4 md:gap-6">
          {games.map((game: Game) => (
            <GameCard key={game.id} game={game} />
          ))}
        </div>
      </section>
      
      <div className="grid grid-cols-1 lg:grid-cols-3 gap-16">
        {/* Leaderboard Section */}
        <section id="leaderboard" className="lg:col-span-2">
          <h2 className="text-3xl font-bold font-headline mb-8 text-center">Leaderboard</h2>
          <Leaderboard players={players} />
        </section>

        {/* AI Game Recommender Section */}
        <section id="recommender">
          <h2 className="text-3xl font-bold font-headline mb-8 text-center">Game Recommender</h2>
          <GameRecommender />
        </section>
      </div>
    </div>
  );
}
