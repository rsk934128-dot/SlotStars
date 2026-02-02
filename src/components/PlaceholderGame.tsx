
'use client';

import { Card, CardContent, CardHeader, CardTitle, CardDescription } from "@/components/ui/card";
import { Hammer } from "lucide-react";
import type { Game } from "@/lib/types";

export function PlaceholderGame({ game }: { game: Game }) {
  return (
    <div className="max-w-3xl mx-auto">
      <Card className="border-accent shadow-lg shadow-accent/20 bg-gradient-to-br from-card to-secondary/20">
        <CardHeader className="items-center text-center">
          <Hammer className="h-12 w-12 text-accent animate-pulse" />
          <CardTitle className="text-4xl font-bold">Coming Soon!</CardTitle>
          <CardDescription>The "{game.name}" game is under construction.</CardDescription>
        </CardHeader>
        <CardContent className="text-center">
          <p>This game is not yet available. Check back later for more fun!</p>
          <p className="mt-4 text-xs text-muted-foreground">
            This is a placeholder for a new game type. The full game logic can be implemented here.
          </p>
        </CardContent>
      </Card>
    </div>
  );
}
