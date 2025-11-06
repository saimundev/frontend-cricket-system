'use client';

import type React from 'react';
import { Button } from '@/components/ui/button';
import { Input } from '@/components/ui/input';
import { Label } from '@/components/ui/label';
import LoadingButton from '../common/button/LoadingButton';

interface VenueModalProps {
  onClose: () => void;
}

export function VenueForm({ onClose }: VenueModalProps) {
  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
  };

  return (
    <form onSubmit={handleSubmit} className="space-y-4">
      <div className="grid grid-cols-2 gap-4">
        <div className="col-span-2">
          <Label htmlFor="name">Venue Name</Label>
          <Input
            id="name"
            name="name"
            placeholder="e.g., Sher-e-Bangla National Stadium"
            required
          />
        </div>

        <div>
          <Label htmlFor="city">City</Label>
          <Input id="city" name="city" placeholder="e.g., Dhaka" required />
        </div>

        <div>
          <Label htmlFor="country">Country</Label>
          <Input id="country" name="country" placeholder="e.g., Bangladesh" />
        </div>

        <div>
          <Label htmlFor="capacity">Capacity</Label>
          <Input
            id="capacity"
            name="capacity"
            type="number"
            placeholder="e.g., 54000"
          />
        </div>

        <div>
          <Label htmlFor="pitchType">Pitch Type</Label>
          <select
            id="pitchType"
            name="pitchType"
            className="w-full px-3 py-2 border border-input rounded-md bg-background text-foreground"
          >
            <option value="Grass">Grass</option>
            <option value="Artificial">Artificial</option>
            <option value="Concrete">Concrete</option>
            <option value="Hybrid">Hybrid</option>
          </select>
        </div>

        <div>
          <Label htmlFor="established">Established Year</Label>
          <Input
            id="established"
            name="established"
            type="number"
            placeholder="e.g., 2007"
            required
          />
        </div>

        <div className="col-span-2">
          <Label htmlFor="homeTeam">Home Team (Optional)</Label>
          <Input
            id="homeTeam"
            name="homeTeam"
            placeholder="e.g., Dhaka Dynamites"
          />
        </div>

        <div className="col-span-2">
          <Label htmlFor="matchesHosted">Matches Hosted</Label>
          <Input
            id="matchesHosted"
            name="matchesHosted"
            type="number"
            placeholder="e.g., 156"
          />
        </div>
      </div>

      <div>
        <Button type="button" variant="outline" onClick={onClose}>
          Cancel
        </Button>
        <LoadingButton type='submit' loading={false}>Create Venue</LoadingButton>
      </div>
    </form>
  );
}
