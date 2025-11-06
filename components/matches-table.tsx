'use client';

import type { Match } from '@/app/matches/page';
import { Button } from '@/components/ui/button';
import { Badge } from '@/components/ui/badge';
import { Edit, Trash2, BarChart3 } from 'lucide-react';
import { cn } from '@/lib/utils';

interface MatchesTableProps {
  matches: Match[];
  onEdit: (match: Match) => void;
  onDelete: (id: string) => void;
}

const statusColors = {
  upcoming: 'bg-blue-500/10 text-blue-500 border-blue-500/20',
  live: 'bg-primary/10 text-primary border-primary/20',
  completed: 'bg-muted text-muted-foreground border-border',
};

export function MatchesTable({ matches, onEdit, onDelete }: MatchesTableProps) {
  return (
    <div className="rounded-xl border border-border bg-card">
      <div className="overflow-x-auto">
        <table className="w-full">
          <thead className="border-b border-border bg-muted/50">
            <tr>
              <th className="px-6 py-4 text-left text-sm font-semibold text-foreground">
                Match
              </th>
              <th className="px-6 py-4 text-left text-sm font-semibold text-foreground">
                Tournament
              </th>
              <th className="px-6 py-4 text-left text-sm font-semibold text-foreground">
                Venue
              </th>
              <th className="px-6 py-4 text-left text-sm font-semibold text-foreground">
                Date & Time
              </th>
              <th className="px-6 py-4 text-left text-sm font-semibold text-foreground">
                Umpire
              </th>
              <th className="px-6 py-4 text-center text-sm font-semibold text-foreground">
                Status
              </th>
              <th className="px-6 py-4 text-right text-sm font-semibold text-foreground">
                Actions
              </th>
            </tr>
          </thead>
          <tbody className="divide-y divide-border">
            {matches.map((match) => (
              <tr
                key={match.id}
                className="transition-colors hover:bg-muted/50"
              >
                <td className="px-6 py-4">
                  <div className="space-y-1">
                    <div className="font-medium text-foreground">
                      {match.teamA} vs {match.teamB}
                    </div>
                    {match.status === 'live' && match.scoreA && (
                      <div className="text-sm text-primary font-medium">
                        {match.teamA}: {match.scoreA} | {match.teamB}:{' '}
                        {match.scoreB || 'Yet to bat'}
                      </div>
                    )}
                    {match.status === 'completed' && match.result && (
                      <div className="text-sm text-muted-foreground">
                        {match.result}
                      </div>
                    )}
                  </div>
                </td>
                <td className="px-6 py-4 text-sm text-foreground">
                  {match.tournament}
                </td>
                <td className="px-6 py-4 text-sm text-foreground">
                  {match.venue}
                </td>
                <td className="px-6 py-4">
                  <div className="text-sm text-foreground">
                    {new Date(match.date).toLocaleDateString()}
                  </div>
                  <div className="text-xs text-muted-foreground">
                    {match.time}
                  </div>
                </td>
                <td className="px-6 py-4 text-sm text-foreground">
                  {match.umpire}
                </td>
                <td className="px-6 py-4 text-center">
                  <Badge className={cn('border', statusColors[match.status])}>
                    {match.status === 'live' && (
                      <span className="mr-1.5 inline-block h-2 w-2 animate-pulse rounded-full bg-primary" />
                    )}
                    {match.status}
                  </Badge>
                </td>
                <td className="px-6 py-4">
                  <div className="flex justify-end gap-2">
                    {match.status === 'live' && (
                      <Button
                        variant="ghost"
                        size="icon"
                        className="h-8 w-8 text-primary"
                      >
                        <BarChart3 className="h-4 w-4" />
                      </Button>
                    )}
                    <Button
                      variant="ghost"
                      size="icon"
                      className="h-8 w-8"
                      onClick={() => onEdit(match)}
                    >
                      <Edit className="h-4 w-4" />
                    </Button>
                    <Button
                      variant="ghost"
                      size="icon"
                      className="h-8 w-8 text-destructive hover:bg-destructive hover:text-destructive-foreground"
                      onClick={() => onDelete(match.id)}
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
