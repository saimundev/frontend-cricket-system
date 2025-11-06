'use client';

import type { Team } from '@/app/teams/page';
import { Button } from '@/components/ui/button';
import { Edit, Trash2, Eye } from 'lucide-react';
import { Avatar, AvatarFallback } from '@/components/ui/avatar';

interface TeamsTableProps {
  teams: Team[];
  onEdit: (team: Team) => void;
  onDelete: (id: string) => void;
}

export function TeamsTable({ teams, onEdit, onDelete }: TeamsTableProps) {
  return (
    <div className="rounded-xl border border-border bg-card">
      <div className="overflow-x-auto">
        <table className="w-full">
          <thead className="border-b border-border bg-muted/50">
            <tr>
              <th className="px-6 py-4 text-left text-sm font-semibold text-foreground">
                Team
              </th>
              <th className="px-6 py-4 text-left text-sm font-semibold text-foreground">
                Captain
              </th>
              <th className="px-6 py-4 text-left text-sm font-semibold text-foreground">
                Coach
              </th>
              <th className="px-6 py-4 text-left text-sm font-semibold text-foreground">
                Home City
              </th>
              <th className="px-6 py-4 text-center text-sm font-semibold text-foreground">
                Players
              </th>
              <th className="px-6 py-4 text-center text-sm font-semibold text-foreground">
                Points
              </th>
              <th className="px-6 py-4 text-center text-sm font-semibold text-foreground">
                W/L
              </th>
              <th className="px-6 py-4 text-right text-sm font-semibold text-foreground">
                Actions
              </th>
            </tr>
          </thead>
          <tbody className="divide-y divide-border">
            {teams.map((team) => (
              <tr key={team.id} className="transition-colors hover:bg-muted/50">
                <td className="px-6 py-4">
                  <div className="flex items-center gap-3">
                    <Avatar className="h-10 w-10">
                      <AvatarFallback className="bg-primary/10 text-primary font-semibold">
                        {team.name.substring(0, 2).toUpperCase()}
                      </AvatarFallback>
                    </Avatar>
                    <div>
                      <div className="font-medium text-foreground">
                        {team.name}
                      </div>
                      <div className="text-sm text-muted-foreground">
                        {team.matches} matches played
                      </div>
                    </div>
                  </div>
                </td>
                <td className="px-6 py-4 text-sm text-foreground">
                  {team.captain}
                </td>
                <td className="px-6 py-4 text-sm text-foreground">
                  {team.coach}
                </td>
                <td className="px-6 py-4 text-sm text-foreground">
                  {team.homeCity}
                </td>
                <td className="px-6 py-4 text-center text-sm text-foreground">
                  {team.players.length}
                </td>
                <td className="px-6 py-4 text-center">
                  <span className="inline-flex items-center rounded-full bg-primary/10 px-3 py-1 text-sm font-semibold text-primary">
                    {team.points}
                  </span>
                </td>
                <td className="px-6 py-4 text-center text-sm text-foreground">
                  {team.wins}/{team.losses}
                </td>
                <td className="px-6 py-4">
                  <div className="flex justify-end gap-2">
                    <Button variant="ghost" size="icon" className="h-8 w-8">
                      <Eye className="h-4 w-4" />
                    </Button>
                    <Button
                      variant="ghost"
                      size="icon"
                      className="h-8 w-8"
                      onClick={() => onEdit(team)}
                    >
                      <Edit className="h-4 w-4" />
                    </Button>
                    <Button
                      variant="ghost"
                      size="icon"
                      className="h-8 w-8 text-destructive hover:bg-destructive hover:text-destructive-foreground"
                      onClick={() => onDelete(team.id)}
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
