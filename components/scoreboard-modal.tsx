'use client';

import type { LiveMatch } from '@/app/live-score/page';
import {
  Dialog,
  DialogContent,
  DialogHeader,
  DialogTitle,
} from '@/components/ui/dialog';
import { Tabs, TabsContent, TabsList, TabsTrigger } from '@/components/ui/tabs';
import { ScrollArea } from '@/components/ui/scroll-area';

interface ScoreboardModalProps {
  isOpen: boolean;
  onClose: () => void;
  match: LiveMatch;
}

const battingData = [
  {
    player: 'Shakib Al Hasan',
    runs: 45,
    balls: 32,
    fours: 4,
    sixes: 2,
    sr: 140.6,
    status: 'Not Out',
  },
  {
    player: 'Mahmudullah',
    runs: 28,
    balls: 21,
    fours: 3,
    sixes: 1,
    sr: 133.3,
    status: 'Not Out',
  },
  {
    player: 'Tamim Iqbal',
    runs: 32,
    balls: 28,
    fours: 4,
    sixes: 0,
    sr: 114.3,
    status: 'c Rahman b Mustafizur',
  },
  {
    player: 'Mushfiqur Rahim',
    runs: 18,
    balls: 15,
    fours: 2,
    sixes: 0,
    sr: 120.0,
    status: 'b Taskin',
  },
];

const bowlingData = [
  {
    bowler: 'Mustafizur Rahman',
    overs: 3.2,
    maidens: 0,
    runs: 28,
    wickets: 2,
    economy: 8.4,
  },
  {
    bowler: 'Taskin Ahmed',
    overs: 3.0,
    maidens: 0,
    runs: 24,
    wickets: 1,
    economy: 8.0,
  },
  {
    bowler: 'Mehidy Hasan',
    overs: 4.0,
    maidens: 0,
    runs: 32,
    wickets: 1,
    economy: 8.0,
  },
  {
    bowler: 'Shakib Al Hasan',
    overs: 3.0,
    maidens: 0,
    runs: 28,
    wickets: 0,
    economy: 9.3,
  },
];

const commentary = [
  {
    over: '15.2',
    text: 'FOUR! Shakib cuts it beautifully through point for a boundary',
    runs: 4,
  },
  {
    over: '15.1',
    text: 'Single taken to mid-wicket, good running between the wickets',
    runs: 1,
  },
  {
    over: '15.0',
    text: 'DOT BALL - Excellent yorker from Mustafizur, well defended',
    runs: 0,
  },
  {
    over: '14.6',
    text: 'SIX! Mahmudullah launches it over long-on for a maximum!',
    runs: 6,
  },
  { over: '14.5', text: 'Two runs taken, good placement in the gap', runs: 2 },
];

export function ScoreboardModal({
  isOpen,
  onClose,
  match,
}: ScoreboardModalProps) {
  return (
    <Dialog open={isOpen} onOpenChange={onClose}>
      <DialogContent className="max-h-[90vh] max-w-[900px] overflow-hidden">
        <DialogHeader>
          <DialogTitle className="flex items-center gap-2">
            <div className="h-2 w-2 animate-pulse rounded-full bg-primary" />
            {match.teamA} vs {match.teamB}
          </DialogTitle>
          <p className="text-sm text-muted-foreground">{match.venue}</p>
        </DialogHeader>

        <div className="mb-4 grid grid-cols-2 gap-4 rounded-lg border border-border bg-muted/50 p-4">
          <div>
            <div className="text-sm text-muted-foreground">{match.teamA}</div>
            <div className="text-2xl font-bold text-foreground">
              {match.scoreA}
            </div>
          </div>
          <div className="text-right">
            <div className="text-sm text-muted-foreground">{match.teamB}</div>
            <div className="text-2xl font-bold text-foreground">
              {match.scoreB}
            </div>
            <div className="text-xs text-muted-foreground">
              {match.overs} overs
            </div>
          </div>
        </div>

        <Tabs defaultValue="batting" className="w-full">
          <TabsList className="grid w-full grid-cols-3">
            <TabsTrigger value="batting">Batting</TabsTrigger>
            <TabsTrigger value="bowling">Bowling</TabsTrigger>
            <TabsTrigger value="commentary">Commentary</TabsTrigger>
          </TabsList>

          <TabsContent value="batting" className="mt-4">
            <ScrollArea className="h-[400px]">
              <div className="rounded-lg border border-border">
                <table className="w-full">
                  <thead className="border-b border-border bg-muted/50">
                    <tr>
                      <th className="px-4 py-3 text-left text-xs font-semibold text-foreground">
                        Batsman
                      </th>
                      <th className="px-4 py-3 text-center text-xs font-semibold text-foreground">
                        R
                      </th>
                      <th className="px-4 py-3 text-center text-xs font-semibold text-foreground">
                        B
                      </th>
                      <th className="px-4 py-3 text-center text-xs font-semibold text-foreground">
                        4s
                      </th>
                      <th className="px-4 py-3 text-center text-xs font-semibold text-foreground">
                        6s
                      </th>
                      <th className="px-4 py-3 text-center text-xs font-semibold text-foreground">
                        SR
                      </th>
                    </tr>
                  </thead>
                  <tbody className="divide-y divide-border">
                    {battingData.map((batsman, idx) => (
                      <tr key={idx} className="hover:bg-muted/50">
                        <td className="px-4 py-3">
                          <div className="text-sm font-medium text-foreground">
                            {batsman.player}
                          </div>
                          <div className="text-xs text-muted-foreground">
                            {batsman.status}
                          </div>
                        </td>
                        <td className="px-4 py-3 text-center text-sm font-semibold text-foreground">
                          {batsman.runs}
                        </td>
                        <td className="px-4 py-3 text-center text-sm text-foreground">
                          {batsman.balls}
                        </td>
                        <td className="px-4 py-3 text-center text-sm text-foreground">
                          {batsman.fours}
                        </td>
                        <td className="px-4 py-3 text-center text-sm text-foreground">
                          {batsman.sixes}
                        </td>
                        <td className="px-4 py-3 text-center text-sm text-foreground">
                          {batsman.sr}
                        </td>
                      </tr>
                    ))}
                  </tbody>
                </table>
              </div>
            </ScrollArea>
          </TabsContent>

          <TabsContent value="bowling" className="mt-4">
            <ScrollArea className="h-[400px]">
              <div className="rounded-lg border border-border">
                <table className="w-full">
                  <thead className="border-b border-border bg-muted/50">
                    <tr>
                      <th className="px-4 py-3 text-left text-xs font-semibold text-foreground">
                        Bowler
                      </th>
                      <th className="px-4 py-3 text-center text-xs font-semibold text-foreground">
                        O
                      </th>
                      <th className="px-4 py-3 text-center text-xs font-semibold text-foreground">
                        M
                      </th>
                      <th className="px-4 py-3 text-center text-xs font-semibold text-foreground">
                        R
                      </th>
                      <th className="px-4 py-3 text-center text-xs font-semibold text-foreground">
                        W
                      </th>
                      <th className="px-4 py-3 text-center text-xs font-semibold text-foreground">
                        Econ
                      </th>
                    </tr>
                  </thead>
                  <tbody className="divide-y divide-border">
                    {bowlingData.map((bowler, idx) => (
                      <tr key={idx} className="hover:bg-muted/50">
                        <td className="px-4 py-3 text-sm font-medium text-foreground">
                          {bowler.bowler}
                        </td>
                        <td className="px-4 py-3 text-center text-sm text-foreground">
                          {bowler.overs}
                        </td>
                        <td className="px-4 py-3 text-center text-sm text-foreground">
                          {bowler.maidens}
                        </td>
                        <td className="px-4 py-3 text-center text-sm text-foreground">
                          {bowler.runs}
                        </td>
                        <td className="px-4 py-3 text-center text-sm font-semibold text-foreground">
                          {bowler.wickets}
                        </td>
                        <td className="px-4 py-3 text-center text-sm text-foreground">
                          {bowler.economy}
                        </td>
                      </tr>
                    ))}
                  </tbody>
                </table>
              </div>
            </ScrollArea>
          </TabsContent>

          <TabsContent value="commentary" className="mt-4">
            <ScrollArea className="h-[400px]">
              <div className="space-y-3">
                {commentary.map((comment, idx) => (
                  <div
                    key={idx}
                    className="rounded-lg border border-border bg-card p-4"
                  >
                    <div className="mb-2 flex items-center justify-between">
                      <span className="text-xs font-semibold text-primary">
                        {comment.over} Overs
                      </span>
                      <span className="rounded-full bg-primary/10 px-2 py-0.5 text-xs font-semibold text-primary">
                        {comment.runs} {comment.runs === 1 ? 'run' : 'runs'}
                      </span>
                    </div>
                    <p className="text-sm text-foreground">{comment.text}</p>
                  </div>
                ))}
              </div>
            </ScrollArea>
          </TabsContent>
        </Tabs>
      </DialogContent>
    </Dialog>
  );
}
