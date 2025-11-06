'use client';

import type React from 'react';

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
import { Textarea } from '@/components/ui/textarea';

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
  rules?: string;
}

interface TournamentModalProps {
  isOpen: boolean;
  onClose: () => void;
  onSave: (tournament: Tournament) => void;
  tournament: Tournament | null;
}

export function TournamentModal({
  isOpen,
  onClose,
  onSave,
  tournament,
}: TournamentModalProps) {
  const [formData, setFormData] = useState<Partial<Tournament>>({
    name: '',
    season: new Date().getFullYear().toString(),
    startDate: '',
    endDate: '',
    teams: 8,
    format: 'T20',
    status: 'upcoming',
    prizeMoney: '',
    rules: '',
  });

  useEffect(() => {
    if (tournament) {
      setFormData(tournament);
    } else {
      setFormData({
        name: '',
        season: new Date().getFullYear().toString(),
        startDate: '',
        endDate: '',
        teams: 8,
        format: 'T20',
        status: 'upcoming',
        prizeMoney: '',
        rules: '',
      });
    }
  }, [tournament, isOpen]);

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    onSave(formData as Tournament);
  };

  return (
    <Dialog open={isOpen} onOpenChange={onClose}>
      <DialogContent className="max-h-[90vh] overflow-y-auto sm:max-w-[600px]">
        <DialogHeader>
          <DialogTitle>
            {tournament ? 'Edit Tournament' : 'Create New Tournament'}
          </DialogTitle>
        </DialogHeader>
        <form onSubmit={handleSubmit} className="space-y-6">
          <div className="grid gap-4 sm:grid-cols-2">
            <div className="space-y-2">
              <Label htmlFor="name">Tournament Name</Label>
              <Input
                id="name"
                value={formData.name}
                onChange={(e) =>
                  setFormData({ ...formData, name: e.target.value })
                }
                placeholder="e.g., Bangladesh Premier League"
                required
              />
            </div>
            <div className="space-y-2">
              <Label htmlFor="season">Season</Label>
              <Input
                id="season"
                value={formData.season}
                onChange={(e) =>
                  setFormData({ ...formData, season: e.target.value })
                }
                placeholder="e.g., 2025"
                required
              />
            </div>
          </div>

          <div className="grid gap-4 sm:grid-cols-2">
            <div className="space-y-2">
              <Label htmlFor="startDate">Start Date</Label>
              <Input
                id="startDate"
                type="date"
                value={formData.startDate}
                onChange={(e) =>
                  setFormData({ ...formData, startDate: e.target.value })
                }
                required
              />
            </div>
            <div className="space-y-2">
              <Label htmlFor="endDate">End Date</Label>
              <Input
                id="endDate"
                type="date"
                value={formData.endDate}
                onChange={(e) =>
                  setFormData({ ...formData, endDate: e.target.value })
                }
                required
              />
            </div>
          </div>

          <div className="grid gap-4 sm:grid-cols-2">
            <div className="space-y-2">
              <Label htmlFor="teams">Number of Teams</Label>
              <Input
                id="teams"
                type="number"
                min="2"
                value={formData.teams}
                onChange={(e) =>
                  setFormData({
                    ...formData,
                    teams: Number.parseInt(e.target.value),
                  })
                }
                required
              />
            </div>
            <div className="space-y-2">
              <Label htmlFor="format">Format</Label>
              <Select
                value={formData.format}
                onValueChange={(value) =>
                  setFormData({ ...formData, format: value })
                }
              >
                <SelectTrigger>
                  <SelectValue />
                </SelectTrigger>
                <SelectContent>
                  <SelectItem value="T20">T20</SelectItem>
                  <SelectItem value="ODI">ODI</SelectItem>
                  <SelectItem value="Test">Test</SelectItem>
                </SelectContent>
              </Select>
            </div>
          </div>

          <div className="grid gap-4 sm:grid-cols-2">
            <div className="space-y-2">
              <Label htmlFor="status">Status</Label>
              <Select
                value={formData.status}
                onValueChange={(value: any) =>
                  setFormData({ ...formData, status: value })
                }
              >
                <SelectTrigger>
                  <SelectValue />
                </SelectTrigger>
                <SelectContent>
                  <SelectItem value="upcoming">Upcoming</SelectItem>
                  <SelectItem value="ongoing">Ongoing</SelectItem>
                  <SelectItem value="completed">Completed</SelectItem>
                </SelectContent>
              </Select>
            </div>
            <div className="space-y-2">
              <Label htmlFor="prizeMoney">Prize Money</Label>
              <Input
                id="prizeMoney"
                value={formData.prizeMoney}
                onChange={(e) =>
                  setFormData({ ...formData, prizeMoney: e.target.value })
                }
                placeholder="e.g., $2,000,000"
              />
            </div>
          </div>

          <div className="space-y-2">
            <Label htmlFor="rules">Rules / Format Description</Label>
            <Textarea
              id="rules"
              value={formData.rules}
              onChange={(e) =>
                setFormData({ ...formData, rules: e.target.value })
              }
              placeholder="Describe tournament rules and format..."
              rows={4}
            />
          </div>

          <div className="flex justify-end gap-3">
            <Button type="button" variant="outline" onClick={onClose}>
              Cancel
            </Button>
            <Button type="submit">
              {tournament ? 'Update Tournament' : 'Create Tournament'}
            </Button>
          </div>
        </form>
      </DialogContent>
    </Dialog>
  );
}
