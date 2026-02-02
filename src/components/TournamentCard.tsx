'use client';

import { Card, CardContent, CardDescription, CardFooter, CardHeader, CardTitle } from '@/components/ui/card';
import { Button } from '@/components/ui/button';
import { Coins, Users, Timer, Zap, CheckCircle } from 'lucide-react';
import { cn } from '@/lib/utils';
import { useToast } from '@/hooks/use-toast';

type Tournament = {
  id: string;
  name: string;
  game: string;
  prizePool: number;
  entryFee: number;
  endsIn: string;
  participants: number;
  status: 'live' | 'upcoming' | 'finished';
};

interface TournamentCardProps {
  tournament: Tournament;
}

export function TournamentCard({ tournament }: TournamentCardProps) {
  const { toast } = useToast();

  const handleJoin = () => {
    // This would be replaced with actual logic to join a tournament.
    // 1. Check if user is logged in.
    // 2. Check if user has enough coins for the entry fee.
    // 3. Deduct coins and register user for the tournament.
    toast({
      title: 'Simulation: Joined Tournament!',
      description: `You have entered the "${tournament.name}". Good luck!`,
      className: 'bg-primary text-primary-foreground border-accent',
    });
  };

  const getStatusIndicator = () => {
    switch (tournament.status) {
      case 'live':
        return <div className="absolute top-4 right-4 flex items-center gap-2 text-red-400 animate-pulse"><Zap className="h-4 w-4" /> LIVE</div>;
      case 'upcoming':
        return <div className="absolute top-4 right-4 flex items-center gap-2 text-amber-400"><Timer className="h-4 w-4" /> UPCOMING</div>;
      case 'finished':
        return <div className="absolute top-4 right-4 flex items-center gap-2 text-muted-foreground"><CheckCircle className="h-4 w-4" /> FINISHED</div>;
    }
  };

  return (
    <Card className={cn(
      "flex flex-col justify-between transition-all duration-300 transform hover:-translate-y-1 hover:shadow-2xl",
      tournament.status === 'live' ? 'border-primary shadow-primary/20' : 'border-border',
      tournament.status === 'finished' ? 'opacity-60 bg-card/50' : 'bg-card'
    )}>
      <CardHeader>
        {getStatusIndicator()}
        <CardTitle className="text-2xl font-bold pr-20">{tournament.name}</CardTitle>
        <CardDescription>Game: {tournament.game}</CardDescription>
      </CardHeader>
      <CardContent className="flex-grow space-y-4">
        <div className="flex justify-between items-center bg-muted/50 p-3 rounded-lg">
          <span className="font-semibold text-muted-foreground">Prize Pool</span>
          <div className="flex items-center gap-2 text-lg font-bold text-coin">
            <Coins className="h-5 w-5" />
            <span>{tournament.prizePool.toLocaleString()}</span>
          </div>
        </div>
        <div className="flex justify-between items-center">
          <div className="flex items-center gap-2 text-sm text-muted-foreground">
            <Coins className="h-4 w-4 text-muted-foreground" />
            <strong>Entry:</strong> {tournament.entryFee.toLocaleString()}
          </div>
          <div className="flex items-center gap-2 text-sm text-muted-foreground">
            <Users className="h-4 w-4" />
            <strong>Players:</strong> {tournament.participants.toLocaleString()}
          </div>
        </div>
      </CardContent>
      <CardFooter className="flex flex-col items-stretch gap-2">
        <Button 
            onClick={handleJoin} 
            disabled={tournament.status !== 'upcoming'} 
            variant={tournament.status === 'live' ? 'default' : 'secondary'}
        >
          {tournament.status === 'live' ? 'View Details' : (tournament.status === 'upcoming' ? 'Join Now' : 'View Results')}
        </Button>
        <div className="text-center text-xs text-muted-foreground">
          {tournament.status === 'live' ? `Ends in: ${tournament.endsIn}` : 
           tournament.status === 'upcoming' ? tournament.endsIn : 
           `Ended`}
        </div>
      </CardFooter>
    </Card>
  );
}
