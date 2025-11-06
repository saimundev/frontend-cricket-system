'use client';

import { Card } from '@/components/ui/card';
import { Button } from '@/components/ui/button';
import { Edit2, Trash2, MapPin, Users, Leaf } from 'lucide-react';

interface Venue {
  id: string;
  name: string;
  city: string;
  country: string;
  capacity: number;
  pitchType: string;
  homeTeam?: string;
  matchesHosted: number;
  established: string;
}

interface VenueCardProps {
  venue: Venue;
  onEdit: (venue: Venue) => void;
  onDelete: (id: string) => void;
}

export function   VenueCard({ venue, onEdit, onDelete }: VenueCardProps) {
  return (
    <Card className="overflow-hidden border-card-border bg-card hover:shadow-lg transition-shadow">
      {/* Header with gradient */}
      <div className="h-32 bg-gradient-to-r from-primary/20 to-primary/10 relative overflow-hidden">
        <div className="absolute inset-0 opacity-10">
          <div className="absolute top-2 right-2 text-4xl">🏟️</div>
        </div>
      </div>

      {/* Content */}
      <div className="p-4">
        <h3 className="text-lg font-semibold text-foreground mb-1">
          {venue.name}
        </h3>

        <div className="space-y-2 mb-4">
          <div className="flex items-center gap-2 text-sm text-muted-foreground">
            <MapPin className="h-4 w-4 text-primary" />
            <span>
              {venue.city}, {venue.country}
            </span>
          </div>

          <div className="flex items-center gap-2 text-sm text-muted-foreground">
            <Users className="h-4 w-4 text-primary" />
            <span>Capacity: {venue.capacity.toLocaleString()}</span>
          </div>

          <div className="flex items-center gap-2 text-sm text-muted-foreground">
            <Leaf className="h-4 w-4 text-primary" />
            <span>Pitch: {venue.pitchType}</span>
          </div>
        </div>

        {/* Stats */}
        <div className="grid grid-cols-2 gap-2 mb-4 p-3 bg-background rounded-lg">
          <div>
            <div className="text-xs text-muted-foreground">Matches Hosted</div>
            <div className="text-lg font-semibold text-primary">
              {venue.matchesHosted}
            </div>
          </div>
          <div>
            <div className="text-xs text-muted-foreground">Established</div>
            <div className="text-lg font-semibold text-primary">
              {venue.established}
            </div>
          </div>
        </div>

        {venue.homeTeam && (
          <div className="mb-4 p-2 bg-primary/10 rounded-lg">
            <div className="text-xs text-muted-foreground">Home Team</div>
            <div className="text-sm font-medium text-foreground">
              {venue.homeTeam}
            </div>
          </div>
        )}

        {/* Actions */}
        <div className="flex gap-2">
          <Button
            variant="outline"
            size="sm"
            onClick={() => onEdit(venue)}
            className="flex-1 gap-2"
          >
            <Edit2 className="h-4 w-4" />
            Edit
          </Button>
          <Button
            variant="outline"
            size="sm"
            onClick={() => onDelete(venue.id)}
            className="flex-1 gap-2 text-destructive hover:text-destructive"
          >
            <Trash2 className="h-4 w-4" />
            Delete
          </Button>
        </div>
      </div>
    </Card>
  );
}
