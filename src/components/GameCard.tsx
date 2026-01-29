
import Link from 'next/link';
import Image from 'next/image';
import type { Game } from '@/lib/types';
import { Card, CardContent } from '@/components/ui/card';
import { Button } from '@/components/ui/button';

export function GameCard({ game }: { game: Game }) {
  return (
    <Card className="overflow-hidden group border-border hover:border-primary transition-all duration-300 transform hover:-translate-y-1 hover:shadow-2xl hover:shadow-primary/20">
      <CardContent className="p-0">
        <div className="relative aspect-[3/4]">
          <Image
            src={game.image}
            alt={game.name}
            fill
            className="object-cover transition-transform duration-300 group-hover:scale-105"
            data-ai-hint={game.imageHint}
            sizes="(max-width: 768px) 50vw, (max-width: 1200px) 33vw, 20vw"
          />
          <div className="absolute inset-0 bg-gradient-to-t from-black/80 to-transparent" />
          <div className="absolute bottom-0 left-0 p-4 w-full flex flex-col items-start">
            <h3 className="text-lg font-bold text-white mb-2">{game.name}</h3>
            <Link href={`/slot/${game.slug}`} passHref className="w-full">
              <Button className="w-full bg-accent text-accent-foreground hover:bg-accent/80 transition-all">
                Play Now
              </Button>
            </Link>
          </div>
        </div>
      </CardContent>
    </Card>
  );
}
