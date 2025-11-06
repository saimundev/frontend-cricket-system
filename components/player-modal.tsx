'use client';

import type React from 'react';
import type { Player } from '@/app/players/page';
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
import {
  Select,
  SelectContent,
  SelectItem,
  SelectTrigger,
  SelectValue,
} from '@/components/ui/select';

interface PlayerModalProps {
  isOpen: boolean;
  onClose: () => void;
  onSave: (player: Player) => void;
  player: Player | null;
}

export function PlayerModal({
  isOpen,
  onClose,
  onSave,
  player,
}: PlayerModalProps) {
  const [formData, setFormData] = useState<Partial<Player>>({
    name: '',
    age: 25,
    country: 'Bangladesh',
    role: 'Batsman',
    battingStyle: 'Right-hand',
    bowlingStyle: 'None',
    team: '',
    matches: 0,
    runs: 0,
    wickets: 0,
    average: 0,
    strikeRate: 0,
  });

  useEffect(() => {
    if (player) {
      setFormData(player);
    } else {
      setFormData({
        name: '',
        age: 25,
        country: 'Bangladesh',
        role: 'Batsman',
        battingStyle: 'Right-hand',
        bowlingStyle: 'None',
        team: '',
        matches: 0,
        runs: 0,
        wickets: 0,
        average: 0,
        strikeRate: 0,
      });
    }
  }, [player, isOpen]);

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    onSave(formData as Player);
  };

  return (
    <Dialog open={isOpen} onOpenChange={onClose}>
      <DialogContent className="max-h-[90vh] overflow-y-auto sm:max-w-[700px]">
        <DialogHeader>
          <DialogTitle>{player ? 'Edit Player' : 'Add New Player'}</DialogTitle>
        </DialogHeader>
        <form onSubmit={handleSubmit} className="space-y-6">
          <div className="grid gap-4 sm:grid-cols-2">
            <div className="space-y-2">
              <Label htmlFor="name">Player Name</Label>
              <Input
                id="name"
                value={formData.name}
                onChange={(e) =>
                  setFormData({ ...formData, name: e.target.value })
                }
                placeholder="e.g., Shakib Al Hasan"
                required
              />
            </div>
            <div className="space-y-2">
              <Label htmlFor="age">Age</Label>
              <Input
                id="age"
                type="number"
                min="15"
                max="50"
                value={formData.age}
                onChange={(e) =>
                  setFormData({
                    ...formData,
                    age: Number.parseInt(e.target.value),
                  })
                }
                required
              />
            </div>
          </div>

          <div className="grid gap-4 sm:grid-cols-2">
            <div className="space-y-2">
              <Label htmlFor="country">Country</Label>
              <Input
                id="country"
                value={formData.country}
                onChange={(e) =>
                  setFormData({ ...formData, country: e.target.value })
                }
                placeholder="e.g., Bangladesh"
                required
              />
            </div>
            <div className="space-y-2">
              <Label htmlFor="team">Team</Label>
              <Input
                id="team"
                value={formData.team}
                onChange={(e) =>
                  setFormData({ ...formData, team: e.target.value })
                }
                placeholder="e.g., Dhaka Dynamites"
                required
              />
            </div>
          </div>

          <div className="grid gap-4 sm:grid-cols-3">
            <div className="space-y-2">
              <Label htmlFor="role">Role</Label>
              <Select
                value={formData.role}
                onValueChange={(value: any) =>
                  setFormData({ ...formData, role: value })
                }
              >
                <SelectTrigger>
                  <SelectValue />
                </SelectTrigger>
                <SelectContent>
                  <SelectItem value="Batsman">Batsman</SelectItem>
                  <SelectItem value="Bowler">Bowler</SelectItem>
                  <SelectItem value="All-rounder">All-rounder</SelectItem>
                  <SelectItem value="Wicket-keeper">Wicket-keeper</SelectItem>
                </SelectContent>
              </Select>
            </div>
            <div className="space-y-2">
              <Label htmlFor="battingStyle">Batting Style</Label>
              <Select
                value={formData.battingStyle}
                onValueChange={(value: any) =>
                  setFormData({ ...formData, battingStyle: value })
                }
              >
                <SelectTrigger>
                  <SelectValue />
                </SelectTrigger>
                <SelectContent>
                  <SelectItem value="Right-hand">Right-hand</SelectItem>
                  <SelectItem value="Left-hand">Left-hand</SelectItem>
                </SelectContent>
              </Select>
            </div>
            <div className="space-y-2">
              <Label htmlFor="bowlingStyle">Bowling Style</Label>
              <Select
                value={formData.bowlingStyle}
                onValueChange={(value: any) =>
                  setFormData({ ...formData, bowlingStyle: value })
                }
              >
                <SelectTrigger>
                  <SelectValue />
                </SelectTrigger>
                <SelectContent>
                  <SelectItem value="Right-arm Fast">Right-arm Fast</SelectItem>
                  <SelectItem value="Left-arm Fast">Left-arm Fast</SelectItem>
                  <SelectItem value="Right-arm Spin">Right-arm Spin</SelectItem>
                  <SelectItem value="Left-arm Spin">Left-arm Spin</SelectItem>
                  <SelectItem value="None">None</SelectItem>
                </SelectContent>
              </Select>
            </div>
          </div>

          <div className="rounded-lg border border-border bg-muted/50 p-4">
            <h3 className="mb-4 text-sm font-semibold text-foreground">
              Statistics
            </h3>
            <div className="grid gap-4 sm:grid-cols-2 lg:grid-cols-5">
              <div className="space-y-2">
                <Label htmlFor="matches">Matches</Label>
                <Input
                  id="matches"
                  type="number"
                  min="0"
                  value={formData.matches}
                  onChange={(e) =>
                    setFormData({
                      ...formData,
                      matches: Number.parseInt(e.target.value),
                    })
                  }
                />
              </div>
              <div className="space-y-2">
                <Label htmlFor="runs">Runs</Label>
                <Input
                  id="runs"
                  type="number"
                  min="0"
                  value={formData.runs}
                  onChange={(e) =>
                    setFormData({
                      ...formData,
                      runs: Number.parseInt(e.target.value),
                    })
                  }
                />
              </div>
              <div className="space-y-2">
                <Label htmlFor="wickets">Wickets</Label>
                <Input
                  id="wickets"
                  type="number"
                  min="0"
                  value={formData.wickets}
                  onChange={(e) =>
                    setFormData({
                      ...formData,
                      wickets: Number.parseInt(e.target.value),
                    })
                  }
                />
              </div>
              <div className="space-y-2">
                <Label htmlFor="average">Average</Label>
                <Input
                  id="average"
                  type="number"
                  step="0.1"
                  min="0"
                  value={formData.average}
                  onChange={(e) =>
                    setFormData({
                      ...formData,
                      average: Number.parseFloat(e.target.value),
                    })
                  }
                />
              </div>
              <div className="space-y-2">
                <Label htmlFor="strikeRate">Strike Rate</Label>
                <Input
                  id="strikeRate"
                  type="number"
                  step="0.1"
                  min="0"
                  value={formData.strikeRate}
                  onChange={(e) =>
                    setFormData({
                      ...formData,
                      strikeRate: Number.parseFloat(e.target.value),
                    })
                  }
                />
              </div>
            </div>
          </div>

          <div className="flex justify-end gap-3">
            <Button type="button" variant="outline" onClick={onClose}>
              Cancel
            </Button>
            <Button type="submit">
              {player ? 'Update Player' : 'Add Player'}
            </Button>
          </div>
        </form>
      </DialogContent>
    </Dialog>
  );
}
