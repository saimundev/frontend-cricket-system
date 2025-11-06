'use client';

import type { LiveMatch } from '@/app/live-score/page';
import { Button } from '@/components/ui/button';
import { Badge } from '@/components/ui/badge';
import { BarChart3 } from 'lucide-react';

interface LiveMatchCardProps {
  match: LiveMatch;
  onOpenScoreboard: (match: LiveMatch) => void;
}

export function LiveMatchCard({ match, onOpenScoreboard }: LiveMatchCardProps) {
  return (
    <div className="overflow-hidden rounded-xl border border-primary/20 bg-card shadow-lg">
      <div className="border-b border-border bg-primary/5 px-6 py-3">
        <div className="flex items-center justify-between">
          <div className="flex items-center gap-2">
            <div className="h-2 w-2 animate-pulse rounded-full bg-primary" />
            <span className="text-sm font-medium text-primary">
              {match.status}
            </span>
          </div>
          <Badge variant="outline" className="border-primary/20 text-xs">
            {match.venue}
          </Badge>
        </div>
      </div>

      <div className="p-6">
        <div className="space-y-4">
          {/* Team A */}
          <div className="flex items-center justify-between">
            <div className="flex items-center gap-3">
              <div className="flex h-10 w-10 items-center justify-center rounded-full bg-primary/10 text-sm font-semibold text-primary">
                {match.teamA.substring(0, 2).toUpperCase()}
              </div>
              <div>
                <div className="font-semibold text-foreground">
                  {match.teamA}
                </div>
                {match.status === '1st Innings' && (
                  <div className="text-xs text-muted-foreground">Batting</div>
                )}
              </div>
            </div>
            <div className="text-right">
              <div className="text-2xl font-bold text-foreground">
                {match.scoreA}
              </div>
              {match.status === '1st Innings' && (
                <div className="text-xs text-muted-foreground">
                  {match.overs} overs
                </div>
              )}
            </div>
          </div>

          {/* Team B */}
          <div className="flex items-center justify-between">
            <div className="flex items-center gap-3">
              <div className="flex h-10 w-10 items-center justify-center rounded-full bg-muted text-sm font-semibold text-foreground">
                {match.teamB.substring(0, 2).toUpperCase()}
              </div>
              <div>
                <div className="font-semibold text-foreground">
                  {match.teamB}
                </div>
                {match.status === '2nd Innings' && (
                  <div className="text-xs text-muted-foreground">Batting</div>
                )}
              </div>
            </div>
            <div className="text-right">
              <div className="text-2xl font-bold text-foreground">
                {match.scoreB}
              </div>
              {match.status === '2nd Innings' && (
                <div className="text-xs text-muted-foreground">
                  {match.overs} overs
                </div>
              )}
            </div>
          </div>

          {match.target && (
            <div className="rounded-lg bg-primary/5 p-3 text-center">
              <p className="text-sm text-muted-foreground">
                {match.teamB} need{' '}
                <span className="font-semibold text-primary">
                  {match.target - Number.parseInt(match.scoreB.split('/')[0])}
                </span>{' '}
                runs from{' '}
                <span className="font-semibold text-primary">
                  {(20 - Number.parseFloat(match.overs)).toFixed(1)}
                </span>{' '}
                overs
              </p>
            </div>
          )}

          {/* Current Players */}
          {match.currentBatsmen.length > 0 && (
            <div className="space-y-2 border-t border-border pt-4">
              <div className="text-xs font-semibold text-muted-foreground">
                Current Batsmen
              </div>
              {match.currentBatsmen.map((batsman, idx) => (
                <div
                  key={idx}
                  className="flex items-center justify-between text-sm"
                >
                  <span className="text-foreground">{batsman.name}</span>
                  <span className="font-medium text-foreground">
                    {batsman.runs} ({batsman.balls})
                  </span>
                </div>
              ))}
            </div>
          )}

          {match.currentBowler.name && (
            <div className="space-y-2 border-t border-border pt-4">
              <div className="text-xs font-semibold text-muted-foreground">
                Current Bowler
              </div>
              <div className="flex items-center justify-between text-sm">
                <span className="text-foreground">
                  {match.currentBowler.name}
                </span>
                <span className="font-medium text-foreground">
                  {match.currentBowler.overs}-{match.currentBowler.runs}-
                  {match.currentBowler.wickets}
                </span>
              </div>
            </div>
          )}

          {/* Run Rates */}
          <div className="flex gap-4 border-t border-border pt-4 text-sm">
            <div className="flex-1">
              <div className="text-xs text-muted-foreground">Run Rate</div>
              <div className="font-semibold text-foreground">
                {match.runRate.toFixed(2)}
              </div>
            </div>
            {match.requiredRunRate && (
              <div className="flex-1">
                <div className="text-xs text-muted-foreground">Required RR</div>
                <div className="font-semibold text-primary">
                  {match.requiredRunRate.toFixed(2)}
                </div>
              </div>
            )}
          </div>
        </div>

        <Button
          onClick={() => onOpenScoreboard(match)}
          className="mt-6 w-full gap-2"
        >
          <BarChart3 className="h-4 w-4" />
          Open Full Scoreboard
        </Button>
      </div>
    </div>
  );
}
