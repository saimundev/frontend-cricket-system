'use client';

import type { Player } from '@/app/players/page';
import { Button } from '@/components/ui/button';
import { Edit, Trash2 } from 'lucide-react';
import { Avatar, AvatarFallback } from '@/components/ui/avatar';
import { Badge } from '@/components/ui/badge';

interface PlayersTableProps {
  players: Player[];
  onEdit: (player: Player) => void;
  onDelete: (id: string) => void;
}

const roleColors = {
  Batsman: 'bg-blue-500/10 text-blue-500 border-blue-500/20',
  Bowler: 'bg-red-500/10 text-red-500 border-red-500/20',
  'All-rounder': 'bg-primary/10 text-primary border-primary/20',
  'Wicket-keeper': 'bg-yellow-500/10 text-yellow-500 border-yellow-500/20',
};

export function PlayersTable({ players, onEdit, onDelete }: PlayersTableProps) {
  return (
    <div className="rounded-xl border border-border bg-card">
      <div className="overflow-x-auto">
        <table className="w-full">
          <thead className="border-b border-border bg-muted/50">
            <tr>
              <th className="px-6 py-4 text-left text-sm font-semibold text-foreground">
                Player
              </th>
              <th className="px-6 py-4 text-left text-sm font-semibold text-foreground">
                Role
              </th>
              <th className="px-6 py-4 text-left text-sm font-semibold text-foreground">
                Country
              </th>
              <th className="px-6 py-4 text-left text-sm font-semibold text-foreground">
                Batting
              </th>
              <th className="px-6 py-4 text-left text-sm font-semibold text-foreground">
                Bowling
              </th>
              <th className="px-6 py-4 text-center text-sm font-semibold text-foreground">
                Matches
              </th>
              <th className="px-6 py-4 text-center text-sm font-semibold text-foreground">
                Runs
              </th>
              <th className="px-6 py-4 text-center text-sm font-semibold text-foreground">
                Wickets
              </th>
              <th className="px-6 py-4 text-right text-sm font-semibold text-foreground">
                Actions
              </th>
            </tr>
          </thead>
          <tbody className="divide-y divide-border">
            {players.map((player) => (
              <tr
                key={player.id}
                className="transition-colors hover:bg-muted/50"
              >
                <td className="px-6 py-4">
                  <div className="flex items-center gap-3">
                    <Avatar className="h-10 w-10">
                      <AvatarFallback className="bg-primary/10 text-primary font-semibold">
                        {player.name
                          .split(' ')
                          .map((n) => n[0])
                          .join('')
                          .toUpperCase()}
                      </AvatarFallback>
                    </Avatar>
                    <div>
                      <div className="font-medium text-foreground">
                        {player.name}
                      </div>
                      <div className="text-sm text-muted-foreground">
                        {player.team}
                      </div>
                    </div>
                  </div>
                </td>
                <td className="px-6 py-4">
                  <Badge className={`border ${roleColors[player.role]}`}>
                    {player.role}
                  </Badge>
                </td>
                <td className="px-6 py-4 text-sm text-foreground">
                  {player.country}
                </td>
                <td className="px-6 py-4 text-sm text-foreground">
                  {player.battingStyle}
                </td>
                <td className="px-6 py-4 text-sm text-foreground">
                  {player.bowlingStyle}
                </td>
                <td className="px-6 py-4 text-center text-sm text-foreground">
                  {player.matches}
                </td>
                <td className="px-6 py-4 text-center text-sm font-medium text-foreground">
                  {player.runs}
                </td>
                <td className="px-6 py-4 text-center text-sm font-medium text-foreground">
                  {player.wickets}
                </td>
                <td className="px-6 py-4">
                  <div className="flex justify-end gap-2">
                    <Button
                      variant="ghost"
                      size="icon"
                      className="h-8 w-8"
                      onClick={() => onEdit(player)}
                    >
                      <Edit className="h-4 w-4" />
                    </Button>
                    <Button
                      variant="ghost"
                      size="icon"
                      className="h-8 w-8 text-destructive hover:bg-destructive hover:text-destructive-foreground"
                      onClick={() => onDelete(player.id)}
                    >
                      <Trash2 className="h-4 w-4" />
                    </Button>
                  </div>
                </td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>
    </div>
  );
}
