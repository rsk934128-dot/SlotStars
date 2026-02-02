'use client';

import { TournamentCard } from '@/components/TournamentCard';
import { Trophy } from 'lucide-react';

const tournaments = [
  {
    id: 'weekly-slots-brawl',
    name: 'Weekly Slots Brawl',
    game: 'Lucky Spin 777',
    prizePool: 1000000,
    entryFee: 500,
    endsIn: '3d 4h',
    participants: 128,
    status: 'live' as const,
  },
  {
    id: 'aviator-high-flyer',
    name: 'Aviator High-Flyer Challenge',
    game: 'Aviator Crash',
    prizePool: 500000,
    entryFee: 250,
    endsIn: '1d 12h',
    participants: 74,
    status: 'live' as const,
  },
  {
    id: 'weekend-warrior',
    name: 'Weekend Warrior',
    game: 'Viking\'s Fury',
    prizePool: 750000,
    entryFee: 300,
    endsIn: 'Starts in 2d',
    participants: 0,
    status: 'upcoming' as const,
  },
  {
    id: 'pharaohs-fortune-finished',
    name: 'Pharaoh\'s Fortune',
    game: 'Pharaoh Gems',
    prizePool: 250000,
    entryFee: 100,
    endsIn: 'Finished',
    participants: 256,
    status: 'finished' as const,
  }
];

export default function TournamentsPage() {
  const liveTournaments = tournaments.filter(t => t.status === 'live');
  const upcomingTournaments = tournaments.filter(t => t.status === 'upcoming');
  const finishedTournaments = tournaments.filter(t => t.status === 'finished');

  return (
    <div className="container mx-auto px-4 py-8">
      <div className="text-center mb-12">
        <h1 className="text-5xl md:text-6xl font-bold font-headline text-transparent bg-clip-text bg-gradient-to-r from-primary to-white mb-4 flex items-center justify-center gap-4">
          <Trophy className="h-12 w-12 text-primary" />
          Tournaments
        </h1>
        <p className="text-lg md:text-xl text-muted-foreground max-w-2xl mx-auto">
          Compete against other players, prove your skills, and win huge coin prizes!
        </p>
      </div>
      
      <section className="mb-16">
        <h2 className="text-3xl font-bold font-headline mb-8">Live Tournaments</h2>
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
          {liveTournaments.length > 0 ? (
            liveTournaments.map(t => <TournamentCard key={t.id} tournament={t} />)
          ) : (
            <p className="text-muted-foreground md:col-span-3">No live tournaments right now. Check back soon!</p>
          )}
        </div>
      </section>

      <section className="mb-16">
        <h2 className="text-3xl font-bold font-headline mb-8">Upcoming</h2>
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
          {upcomingTournaments.length > 0 ? (
            upcomingTournaments.map(t => <TournamentCard key={t.id} tournament={t} />)
          ) : (
            <p className="text-muted-foreground md:col-span-3">No upcoming tournaments scheduled. Stay tuned!</p>
          )}
        </div>
      </section>

      <section>
        <h2 className="text-3xl font-bold font-headline mb-8">Finished</h2>
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
          {finishedTournaments.map(t => <TournamentCard key={t.id} tournament={t} />)}
        </div>
      </section>

       <div className="mt-16 text-center text-xs text-muted-foreground max-w-3xl mx-auto space-y-2">
        <p>Tournaments are for entertainment purposes only. Entry fees and prizes are in "Coins" which have no real-world value. By participating, you agree to our terms of service.</p>
      </div>
    </div>
  );
}
