'use client';

import type React from 'react';
import type { Match } from '@/app/matches/page';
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

interface MatchModalProps {
  isOpen: boolean;
  onClose: () => void;
  onSave: (match: Match) => void;
  match: Match | null;
}

export function MatchModal({
  isOpen,
  onClose,
  onSave,
  match,
}: MatchModalProps) {
  const [formData, setFormData] = useState<Partial<Match>>({
    tournament: '',
    teamA: '',
    teamB: '',
    venue: '',
    date: '',
    time: '',
    umpire: '',
    oversLimit: 20,
    status: 'upcoming',
    scoreA: '',
    scoreB: '',
    result: '',
  });

  useEffect(() => {
    if (match) {
      setFormData(match);
    } else {
      setFormData({
        tournament: '',
        teamA: '',
        teamB: '',
        venue: '',
        date: '',
        time: '',
        umpire: '',
        oversLimit: 20,
        status: 'upcoming',
        scoreA: '',
        scoreB: '',
        result: '',
      });
    }
  }, [match, isOpen]);

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    onSave(formData as Match);
  };

  return (
    <Dialog open={isOpen} onOpenChange={onClose}>
      <DialogContent className="max-h-[90vh] overflow-y-auto sm:max-w-[700px]">
        <DialogHeader>
          <DialogTitle>{match ? 'Edit Match' : 'Create New Match'}</DialogTitle>
        </DialogHeader>
        <form onSubmit={handleSubmit} className="space-y-6">
          <div className="space-y-2">
            <Label htmlFor="tournament">Tournament</Label>
            <Input
              id="tournament"
              value={formData.tournament}
              onChange={(e) =>
                setFormData({ ...formData, tournament: e.target.value })
              }
              placeholder="e.g., Bangladesh Premier League 2025"
              required
            />
          </div>

          <div className="grid gap-4 sm:grid-cols-2">
            <div className="space-y-2">
              <Label htmlFor="teamA">Team A</Label>
              <Input
                id="teamA"
                value={formData.teamA}
                onChange={(e) =>
                  setFormData({ ...formData, teamA: e.target.value })
                }
                placeholder="e.g., Comilla Victorians"
                required
              />
            </div>
            <div className="space-y-2">
              <Label htmlFor="teamB">Team B</Label>
              <Input
                id="teamB"
                value={formData.teamB}
                onChange={(e) =>
                  setFormData({ ...formData, teamB: e.target.value })
                }
                placeholder="e.g., Dhaka Dynamites"
                required
              />
            </div>
          </div>

          <div className="space-y-2">
            <Label htmlFor="venue">Venue</Label>
            <Input
              id="venue"
              value={formData.venue}
              onChange={(e) =>
                setFormData({ ...formData, venue: e.target.value })
              }
              placeholder="e.g., Shere Bangla National Stadium"
              required
            />
          </div>

          <div className="grid gap-4 sm:grid-cols-3">
            <div className="space-y-2">
              <Label htmlFor="date">Match Date</Label>
              <Input
                id="date"
                type="date"
                value={formData.date}
                onChange={(e) =>
                  setFormData({ ...formData, date: e.target.value })
                }
                required
              />
            </div>
            <div className="space-y-2">
              <Label htmlFor="time">Match Time</Label>
              <Input
                id="time"
                type="time"
                value={formData.time}
                onChange={(e) =>
                  setFormData({ ...formData, time: e.target.value })
                }
                required
              />
            </div>
            <div className="space-y-2">
              <Label htmlFor="oversLimit">Overs Limit</Label>
              <Select
                value={formData.oversLimit?.toString()}
                onValueChange={(value) =>
                  setFormData({
                    ...formData,
                    oversLimit: Number.parseInt(value),
                  })
                }
              >
                <SelectTrigger>
                  <SelectValue />
                </SelectTrigger>
                <SelectContent>
                  <SelectItem value="20">20 Overs (T20)</SelectItem>
                  <SelectItem value="50">50 Overs (ODI)</SelectItem>
                </SelectContent>
              </Select>
            </div>
          </div>

          <div className="grid gap-4 sm:grid-cols-2">
            <div className="space-y-2">
              <Label htmlFor="umpire">Umpire</Label>
              <Input
                id="umpire"
                value={formData.umpire}
                onChange={(e) =>
                  setFormData({ ...formData, umpire: e.target.value })
                }
                placeholder="Umpire name"
                required
              />
            </div>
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
                  <SelectItem value="live">Live</SelectItem>
                  <SelectItem value="completed">Completed</SelectItem>
                </SelectContent>
              </Select>
            </div>
          </div>

          {(formData.status === 'live' || formData.status === 'completed') && (
            <div className="rounded-lg border border-border bg-muted/50 p-4">
              <h3 className="mb-4 text-sm font-semibold text-foreground">
                Score Details
              </h3>
              <div className="grid gap-4 sm:grid-cols-2">
                <div className="space-y-2">
                  <Label htmlFor="scoreA">Team A Score</Label>
                  <Input
                    id="scoreA"
                    value={formData.scoreA}
                    onChange={(e) =>
                      setFormData({ ...formData, scoreA: e.target.value })
                    }
                    placeholder="e.g., 165/7"
                  />
                </div>
                <div className="space-y-2">
                  <Label htmlFor="scoreB">Team B Score</Label>
                  <Input
                    id="scoreB"
                    value={formData.scoreB}
                    onChange={(e) =>
                      setFormData({ ...formData, scoreB: e.target.value })
                    }
                    placeholder="e.g., 168/5"
                  />
                </div>
              </div>
              {formData.status === 'completed' && (
                <div className="mt-4 space-y-2">
                  <Label htmlFor="result">Match Result</Label>
                  <Textarea
                    id="result"
                    value={formData.result}
                    onChange={(e) =>
                      setFormData({ ...formData, result: e.target.value })
                    }
                    placeholder="e.g., Dhaka Dynamites won by 5 wickets"
                    rows={2}
                  />
                </div>
              )}
            </div>
          )}

          <div className="flex justify-end gap-3">
            <Button type="button" variant="outline" onClick={onClose}>
              Cancel
            </Button>
            <Button type="submit">
              {match ? 'Update Match' : 'Create Match'}
            </Button>
          </div>
        </form>
      </DialogContent>
    </Dialog>
  );
}
