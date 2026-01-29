
import { Avatar, AvatarFallback, AvatarImage } from "@/components/ui/avatar";
import { Table, TableBody, TableCell, TableHead, TableHeader, TableRow } from "@/components/ui/table";
import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card';
import type { Player } from "@/lib/types";
import { Trophy } from "lucide-react";

export function Leaderboard({ players }: { players: Player[] }) {
  return (
    <Card className="bg-card/50 h-full">
      <CardHeader>
        <CardTitle className="flex items-center gap-2">
          <Trophy className="text-primary" /> Top Players
        </CardTitle>
      </CardHeader>
      <CardContent>
        <Table>
          <TableHeader>
            <TableRow>
              <TableHead className="w-[50px] text-center">Rank</TableHead>
              <TableHead>Player</TableHead>
              <TableHead className="text-right">Score</TableHead>
            </TableRow>
          </TableHeader>
          <TableBody>
            {players.map((player, index) => (
              <TableRow key={player.id} className={index < 3 ? "bg-accent/10" : ""}>
                <TableCell className="font-bold text-center text-lg">{index + 1}</TableCell>
                <TableCell>
                  <div className="flex items-center gap-3">
                    <Avatar>
                      <AvatarImage src={player.avatar} alt={player.name} data-ai-hint="person face" />
                      <AvatarFallback>{player.name.charAt(0)}</AvatarFallback>
                    </Avatar>
                    <div className="flex items-center gap-2">
                      <span className="font-medium">{player.name}</span>
                      {index === 0 && <Trophy className="h-4 w-4 text-yellow-400" />}
                      {index === 1 && <Trophy className="h-4 w-4 text-slate-400" />}
                      {index === 2 && <Trophy className="h-4 w-4 text-amber-600" />}
                    </div>
                  </div>
                </TableCell>
                <TableCell className="text-right font-mono font-bold">{player.score.toLocaleString()}</TableCell>
              </TableRow>
            ))}
          </TableBody>
        </Table>
      </CardContent>
    </Card>
  );
}
