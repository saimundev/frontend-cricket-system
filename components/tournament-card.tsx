'use client';

import { Badge } from '@/components/ui/badge';
import { Button } from '@/components/ui/button';
import { Calendar, Users, Trophy, Edit, Trash2 } from 'lucide-react';
import { cn } from '@/lib/utils';

interface Tournament {
  id: string;
  name: string;
  season: string;
  startDate: string;
  endDate: string;
  teams: number;
  format: string;
  status: 'upcoming' | 'ongoing' | 'completed';
  logo?: string;
  prizeMoney?: string;
}

interface TournamentCardProps {
  tournament: Tournament;
  onEdit: (tournament: Tournament) => void;
  onDelete: (id: string) => void;
}

export function TournamentCard({
  tournament,
  onEdit,
  onDelete,
}: TournamentCardProps) {
  const statusColors = {
    upcoming: 'bg-blue-500/10 text-blue-500 border-blue-500/20',
    ongoing: 'bg-primary/10 text-primary border-primary/20',
    completed: 'bg-muted text-muted-foreground border-border',
  };

  return (
    <div className="group relative overflow-hidden rounded-xl border border-border bg-card transition-all hover:shadow-lg">
      <div className="p-6">
        <div className="mb-4 flex items-start justify-between">
          <div className="flex h-12 w-12 items-center justify-center rounded-lg bg-primary/10">
            <Trophy className="h-6 w-6 text-primary" />
          </div>
          <Badge className={cn('border', statusColors[tournament.status])}>
            {tournament.status}
          </Badge>
        </div>

        <h3 className="mb-2 text-lg font-semibold text-foreground">
          {tournament.name}
        </h3>
        <p className="mb-4 text-sm text-muted-foreground">
          Season {tournament.season}
        </p>

        <div className="space-y-2 text-sm">
          <div className="flex items-center gap-2 text-muted-foreground">
            <Calendar className="h-4 w-4" />
            <span>
              {new Date(tournament.startDate).toLocaleDateString()} -{' '}
              {new Date(tournament.endDate).toLocaleDateString()}
            </span>
          </div>
          <div className="flex items-center gap-2 text-muted-foreground">
            <Users className="h-4 w-4" />
            <span>{tournament.teams} Teams</span>
          </div>
          <div className="flex items-center gap-2 text-muted-foreground">
            <Trophy className="h-4 w-4" />
            <span>{tournament.format} Format</span>
          </div>
        </div>

        {tournament.prizeMoney && (
          <div className="mt-4 rounded-lg bg-primary/5 p-3">
            <p className="text-xs text-muted-foreground">Prize Money</p>
            <p className="text-lg font-semibold text-primary">
              {tournament.prizeMoney}
            </p>
          </div>
        )}
      </div>

      <div className="flex gap-2 border-t border-border bg-muted/50 p-4">
        <Button
          variant="outline"
          size="sm"
          className="flex-1 gap-2 bg-transparent"
          onClick={() => onEdit(tournament)}
        >
          <Edit className="h-4 w-4" />
          Edit
        </Button>
        <Button
          variant="outline"
          size="sm"
          className="gap-2 text-destructive hover:bg-destructive hover:text-destructive-foreground bg-transparent"
          onClick={() => onDelete(tournament.id)}
        >
          <Trash2 className="h-4 w-4" />
          Delete
        </Button>
      </div>
    </div>
  );
}
