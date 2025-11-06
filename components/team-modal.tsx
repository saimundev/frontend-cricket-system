'use client';

import type React from 'react';
import type { Team } from '@/app/teams/page';
import { useState, useEffect } from 'react';
import {
  Dialog,
  DialogContent,
  DialogHeader,
  DialogTitle,
} from '@/components/ui/dialog';
import { Button } from '@/components/ui/button';
import { Input } from '@/components/ui/input';
import { Label } from '@/components/ui/label';

interface TeamModalProps {
  isOpen: boolean;
  onClose: () => void;
  onSave: (team: Team) => void;
  team: Team | null;
}

export function TeamModal({ isOpen, onClose, onSave, team }: TeamModalProps) {
  const [formData, setFormData] = useState<Partial<Team>>({
    name: '',
    coach: '',
    captain: '',
    homeCity: '',
    players: [],
    points: 0,
    matches: 0,
    wins: 0,
    losses: 0,
  });

  useEffect(() => {
    if (team) {
      setFormData(team);
    } else {
      setFormData({
        name: '',
        coach: '',
        captain: '',
        homeCity: '',
        players: [],
        points: 0,
        matches: 0,
        wins: 0,
        losses: 0,
      });
    }
  }, [team, isOpen]);

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    onSave(formData as Team);
  };

  return (
    <Dialog open={isOpen} onOpenChange={onClose}>
      <DialogContent className="max-h-[90vh] overflow-y-auto sm:max-w-[600px]">
        <DialogHeader>
          <DialogTitle>{team ? 'Edit Team' : 'Create New Team'}</DialogTitle>
        </DialogHeader>
        <form onSubmit={handleSubmit} className="space-y-6">
          <div className="space-y-2">
            <Label htmlFor="name">Team Name</Label>
            <Input
              id="name"
              value={formData.name}
              onChange={(e) =>
                setFormData({ ...formData, name: e.target.value })
              }
              placeholder="e.g., Comilla Victorians"
              required
            />
          </div>

          <div className="grid gap-4 sm:grid-cols-2">
            <div className="space-y-2">
              <Label htmlFor="captain">Captain</Label>
              <Input
                id="captain"
                value={formData.captain}
                onChange={(e) =>
                  setFormData({ ...formData, captain: e.target.value })
                }
                placeholder="Captain name"
                required
              />
            </div>
            <div className="space-y-2">
              <Label htmlFor="coach">Coach</Label>
              <Input
                id="coach"
                value={formData.coach}
                onChange={(e) =>
                  setFormData({ ...formData, coach: e.target.value })
                }
                placeholder="Coach name"
                required
              />
            </div>
          </div>

          <div className="space-y-2">
            <Label htmlFor="homeCity">Home City</Label>
            <Input
              id="homeCity"
              value={formData.homeCity}
              onChange={(e) =>
                setFormData({ ...formData, homeCity: e.target.value })
              }
              placeholder="e.g., Comilla"
              required
            />
          </div>

          <div className="grid gap-4 sm:grid-cols-3">
            <div className="space-y-2">
              <Label htmlFor="points">Points</Label>
              <Input
                id="points"
                type="number"
                min="0"
                value={formData.points}
                onChange={(e) =>
                  setFormData({
                    ...formData,
                    points: Number.parseInt(e.target.value),
                  })
                }
              />
            </div>
            <div className="space-y-2">
              <Label htmlFor="wins">Wins</Label>
              <Input
                id="wins"
                type="number"
                min="0"
                value={formData.wins}
                onChange={(e) =>
                  setFormData({
                    ...formData,
                    wins: Number.parseInt(e.target.value),
                  })
                }
              />
            </div>
            <div className="space-y-2">
              <Label htmlFor="losses">Losses</Label>
              <Input
                id="losses"
                type="number"
                min="0"
                value={formData.losses}
                onChange={(e) =>
                  setFormData({
                    ...formData,
                    losses: Number.parseInt(e.target.value),
                  })
                }
              />
            </div>
          </div>

          <div className="flex justify-end gap-3">
            <Button type="button" variant="outline" onClick={onClose}>
              Cancel
            </Button>
            <Button type="submit">
              {team ? 'Update Team' : 'Create Team'}
            </Button>
          </div>
        </form>
      </DialogContent>
    </Dialog>
  );
}
