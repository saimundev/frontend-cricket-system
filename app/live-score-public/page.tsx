'use client';

import { useState, useEffect } from 'react';
import { Card } from '@/components/ui/card';
import { Badge } from '@/components/ui/badge';
import { Button } from '@/components/ui/button';
import { Separator } from '@/components/ui/separator';
import { Share2, ExternalLink, RefreshCw } from 'lucide-react';
import {
  BarChart,
  Bar,
  XAxis,
  YAxis,
  CartesianGrid,
  Tooltip,
  ResponsiveContainer,
} from 'recharts';

const runRateData = [
  { over: '1-5', runs: 42 },
  { over: '6-10', runs: 48 },
  { over: '11-15', runs: 38 },
  { over: '16-20', runs: 37 },
];

export default function LiveScorePublicPage() {
  const [lastUpdate, setLastUpdate] = useState(new Date());

  // Simulate auto-refresh
  useEffect(() => {
    const interval = setInterval(() => {
      setLastUpdate(new Date());
    }, 30000); // Refresh every 30 seconds

    return () => clearInterval(interval);
  }, []);

  const handleShare = () => {
    if (navigator.share) {
      navigator.share({
        title: 'Live Cricket Match',
        text: 'Comilla Victorians vs Dhaka Dynamites - Live Score',
        url: window.location.href,
      });
    } else {
      navigator.clipboard.writeText(window.location.href);
      alert('Link copied to clipboard!');
    }
  };

  return (
    <div className="min-h-screen bg-background">
      {/* Header */}
      <header className="sticky top-0 z-50 border-b border-border bg-background/95 backdrop-blur supports-[backdrop-filter]:bg-background/60">
        <div className="container mx-auto flex h-16 items-center justify-between px-4">
          <div className="flex items-center gap-3">
            <div className="flex h-10 w-10 items-center justify-center rounded-lg bg-primary">
              <svg
                className="h-6 w-6 text-primary-foreground"
                fill="none"
                viewBox="0 0 24 24"
                stroke="currentColor"
              >
                <path
                  strokeLinecap="round"
                  strokeLinejoin="round"
                  strokeWidth={2}
                  d="M13 10V3L4 14h7v7l9-11h-7z"
                />
              </svg>
            </div>
            <div>
              <h1 className="text-lg font-bold text-foreground">
                Cricket Live Scoreewrewrwex
              </h1>
              <p className="text-xs text-muted-foreground">BPL 2024</p>
            </div>
          </div>
          <div className="flex items-center gap-2">
            <Button variant="outline" size="sm" onClick={handleShare}>
              <Share2 className="mr-2 h-4 w-4" />
              Share
            </Button>
            <Button variant="ghost" size="sm">
              <RefreshCw className="h-4 w-4" />
            </Button>
          </div>
        </div>
      </header>

      <main className="container mx-auto px-4 py-8">
        {/* Match Header */}
        <Card className="mb-6 border-card-border bg-card p-6">
          <div className="mb-4 flex items-center justify-between">
            <div>
              <h2 className="text-2xl font-bold text-foreground">
                Comilla Victorians vs Dhaka Dynamites
              </h2>
              <p className="text-sm text-muted-foreground">
                BPL 2024 - Match 15 • Shere Bangla Stadium, Dhaka
              </p>
            </div>
            <Badge className="bg-green-500/20 text-green-400">
              <span className="mr-1 inline-block h-2 w-2 animate-pulse rounded-full bg-green-400"></span>
              Live
            </Badge>
          </div>

          <div className="text-sm text-muted-foreground">
            Jan 15, 2024 • 7:00 PM • 2nd Innings
          </div>
        </Card>

        <div className="grid gap-6 lg:grid-cols-3">
          {/* Main Score Section */}
          <div className="space-y-6 lg:col-span-2">
            {/* Scorecard */}
            <Card className="border-card-border bg-card p-6">
              <h3 className="mb-4 text-lg font-semibold text-card-foreground">
                Scorecard
              </h3>

              <div className="space-y-4">
                {/* Team 1 Score */}
                <div className="rounded-lg bg-muted/30 p-4">
                  <div className="mb-2 flex items-center justify-between">
                    <div className="flex items-center gap-3">
                      <div className="flex h-10 w-10 items-center justify-center rounded-full bg-primary/20 text-sm font-bold text-primary">
                        CV
                      </div>
                      <div>
                        <div className="font-semibold text-foreground">
                          Comilla Victorians
                        </div>
                        <div className="text-xs text-muted-foreground">
                          1st Innings
                        </div>
                      </div>
                    </div>
                    <div className="text-right">
                      <div className="text-3xl font-bold text-foreground">
                        165/7
                      </div>
                      <div className="text-sm text-muted-foreground">
                        (20 overs)
                      </div>
                    </div>
                  </div>
                </div>

                {/* Team 2 Score - Current */}
                <div className="rounded-lg border-2 border-primary/50 bg-primary/10 p-4 shadow-lg shadow-primary/20">
                  <div className="mb-2 flex items-center justify-between">
                    <div className="flex items-center gap-3">
                      <div className="flex h-10 w-10 items-center justify-center rounded-full bg-primary text-sm font-bold text-primary-foreground">
                        DD
                      </div>
                      <div>
                        <div className="font-semibold text-foreground">
                          Dhaka Dynamites
                        </div>
                        <div className="text-xs text-muted-foreground">
                          2nd Innings • Batting
                        </div>
                      </div>
                    </div>
                    <div className="text-right">
                      <div className="text-3xl font-bold text-foreground">
                        132/4
                      </div>
                      <div className="text-sm text-muted-foreground">
                        (15.2 overs)
                      </div>
                    </div>
                  </div>

                  {/* Progress Bar */}
                  <div className="mt-3">
                    <div className="mb-1 flex justify-between text-xs text-muted-foreground">
                      <span>Overs Progress</span>
                      <span>15.2 / 20</span>
                    </div>
                    <div className="h-2 overflow-hidden rounded-full bg-muted">
                      <div
                        className="h-full rounded-full bg-gradient-to-r from-primary to-green-500 transition-all"
                        style={{ width: `${(15.2 / 20) * 100}%` }}
                      />
                    </div>
                  </div>
                </div>

                {/* Match Status */}
                <div className="rounded-lg bg-accent/50 p-4 text-center">
                  <p className="text-lg font-semibold text-foreground">
                    Dhaka Dynamites need{' '}
                    <span className="text-primary">34 runs</span> from{' '}
                    <span className="text-primary">28 balls</span>
                  </p>
                  <p className="mt-1 text-sm text-muted-foreground">
                    Required Run Rate: 7.29 • Current Run Rate: 8.61
                  </p>
                </div>
              </div>
            </Card>

            {/* Current Players */}
            <Card className="border-card-border bg-card p-6">
              <h3 className="mb-4 text-lg font-semibold text-card-foreground">
                Current Partnership
              </h3>

              <div className="space-y-3">
                {/* Striker */}
                <div className="rounded-lg border-2 border-primary/50 bg-primary/5 p-4">
                  <div className="mb-2 flex items-center justify-between">
                    <div className="flex items-center gap-3">
                      <div className="flex h-12 w-12 items-center justify-center rounded-full bg-primary/20">
                        <span className="text-lg font-bold text-primary">
                          TI
                        </span>
                      </div>
                      <div>
                        <div className="flex items-center gap-2">
                          <span className="font-semibold text-foreground">
                            Tamim Iqbal
                          </span>
                          <Badge variant="outline" className="text-xs">
                            On Strike
                          </Badge>
                        </div>
                        <div className="text-xs text-muted-foreground">
                          Left-hand Batsman
                        </div>
                      </div>
                    </div>
                    <div className="text-right">
                      <div className="text-2xl font-bold text-foreground">
                        48
                      </div>
                      <div className="text-xs text-muted-foreground">
                        (32 balls)
                      </div>
                    </div>
                  </div>
                  <div className="flex gap-4 text-sm">
                    <span className="text-muted-foreground">
                      4s:{' '}
                      <span className="font-semibold text-foreground">6</span>
                    </span>
                    <span className="text-muted-foreground">
                      6s:{' '}
                      <span className="font-semibold text-foreground">2</span>
                    </span>
                    <span className="text-muted-foreground">
                      SR:{' '}
                      <span className="font-semibold text-primary">150.00</span>
                    </span>
                  </div>
                </div>

                {/* Non-Striker */}
                <div className="rounded-lg bg-muted/30 p-4">
                  <div className="mb-2 flex items-center justify-between">
                    <div className="flex items-center gap-3">
                      <div className="flex h-12 w-12 items-center justify-center rounded-full bg-muted">
                        <span className="text-lg font-bold text-foreground">
                          MR
                        </span>
                      </div>
                      <div>
                        <div className="font-semibold text-foreground">
                          Mushfiqur Rahim
                        </div>
                        <div className="text-xs text-muted-foreground">
                          Right-hand Batsman
                        </div>
                      </div>
                    </div>
                    <div className="text-right">
                      <div className="text-2xl font-bold text-foreground">
                        28
                      </div>
                      <div className="text-xs text-muted-foreground">
                        (19 balls)
                      </div>
                    </div>
                  </div>
                  <div className="flex gap-4 text-sm">
                    <span className="text-muted-foreground">
                      4s:{' '}
                      <span className="font-semibold text-foreground">3</span>
                    </span>
                    <span className="text-muted-foreground">
                      6s:{' '}
                      <span className="font-semibold text-foreground">1</span>
                    </span>
                    <span className="text-muted-foreground">
                      SR:{' '}
                      <span className="font-semibold text-foreground">
                        147.37
                      </span>
                    </span>
                  </div>
                </div>

                {/* Partnership Info */}
                <div className="rounded-lg bg-accent/30 p-3 text-center text-sm">
                  <span className="font-semibold text-foreground">
                    Partnership: 76 runs
                  </span>
                  <span className="text-muted-foreground"> (51 balls)</span>
                </div>
              </div>
            </Card>

            {/* Current Bowler */}
            <Card className="border-card-border bg-card p-6">
              <h3 className="mb-4 text-lg font-semibold text-card-foreground">
                Current Bowler
              </h3>

              <div className="rounded-lg bg-muted/30 p-4">
                <div className="mb-3 flex items-center justify-between">
                  <div className="flex items-center gap-3">
                    <div className="flex h-12 w-12 items-center justify-center rounded-full bg-red-500/20">
                      <span className="text-lg font-bold text-red-400">MR</span>
                    </div>
                    <div>
                      <div className="font-semibold text-foreground">
                        Mustafizur Rahman
                      </div>
                      <div className="text-xs text-muted-foreground">
                        Left-arm Fast Medium
                      </div>
                    </div>
                  </div>
                  <Badge className="bg-red-500/20 text-red-400">Bowling</Badge>
                </div>

                <div className="grid grid-cols-5 gap-4 text-center text-sm">
                  <div>
                    <div className="text-xs text-muted-foreground">Overs</div>
                    <div className="font-semibold text-foreground">3.2</div>
                  </div>
                  <div>
                    <div className="text-xs text-muted-foreground">Maidens</div>
                    <div className="font-semibold text-foreground">0</div>
                  </div>
                  <div>
                    <div className="text-xs text-muted-foreground">Runs</div>
                    <div className="font-semibold text-foreground">28</div>
                  </div>
                  <div>
                    <div className="text-xs text-muted-foreground">Wickets</div>
                    <div className="font-semibold text-primary">2</div>
                  </div>
                  <div>
                    <div className="text-xs text-muted-foreground">Economy</div>
                    <div className="font-semibold text-foreground">8.40</div>
                  </div>
                </div>
              </div>
            </Card>

            {/* Run Rate Chart */}
            <Card className="border-card-border bg-card p-6">
              <h3 className="mb-4 text-lg font-semibold text-card-foreground">
                Over-by-Over Runs
              </h3>
              <ResponsiveContainer width="100%" height={200}>
                <BarChart data={runRateData}>
                  <CartesianGrid
                    strokeDasharray="3 3"
                    stroke="hsl(var(--border))"
                  />
                  <XAxis dataKey="over" stroke="hsl(var(--muted-foreground))" />
                  <YAxis stroke="hsl(var(--muted-foreground))" />
                  <Tooltip
                    contentStyle={{
                      backgroundColor: 'hsl(var(--card))',
                      border: '1px solid hsl(var(--border))',
                      borderRadius: '8px',
                    }}
                  />
                  <Bar
                    dataKey="runs"
                    fill="hsl(var(--primary))"
                    radius={[8, 8, 0, 0]}
                  />
                </BarChart>
              </ResponsiveContainer>
            </Card>
          </div>

          {/* Sidebar - Commentary */}
          <div className="space-y-6">
            <Card className="border-card-border bg-card p-6">
              <h3 className="mb-4 text-lg font-semibold text-card-foreground">
                Live Commentary
              </h3>

              <div className="max-h-[800px] space-y-3 overflow-y-auto">
                {[
                  {
                    over: '15.2',
                    text: 'FOUR! Tamim pulls it away through midwicket for a boundary!',
                    type: '4',
                    time: 'Just now',
                  },
                  {
                    over: '15.1',
                    text: 'Good length delivery, defended back to the bowler',
                    type: 'dot',
                    time: '30s ago',
                  },
                  {
                    over: '14.6',
                    text: 'SIX! Mushfiqur launches it over long-on for a maximum!',
                    type: '6',
                    time: '1m ago',
                  },
                  {
                    over: '14.5',
                    text: 'Single taken to deep square leg',
                    type: '1',
                    time: '1m ago',
                  },
                  {
                    over: '14.4',
                    text: 'WICKET! Caught at long-off! Shakib departs for 23',
                    type: 'wicket',
                    time: '2m ago',
                  },
                  {
                    over: '14.3',
                    text: 'Two runs taken, good running between the wickets',
                    type: '2',
                    time: '2m ago',
                  },
                  {
                    over: '14.2',
                    text: 'Dot ball, beaten outside off stump',
                    type: 'dot',
                    time: '3m ago',
                  },
                  {
                    over: '14.1',
                    text: 'FOUR! Driven beautifully through extra cover!',
                    type: '4',
                    time: '3m ago',
                  },
                  {
                    over: '13.6',
                    text: 'Wide down the leg side',
                    type: 'wide',
                    time: '4m ago',
                  },
                  {
                    over: '13.5',
                    text: 'Single to third man',
                    type: '1',
                    time: '4m ago',
                  },
                ].map((entry, index) => (
                  <div
                    key={index}
                    className="rounded-lg border border-border bg-muted/30 p-3 transition-all hover:bg-muted/50"
                  >
                    <div className="mb-2 flex items-center justify-between">
                      <div className="flex items-center gap-2">
                        <Badge variant="outline" className="text-xs font-mono">
                          {entry.over}
                        </Badge>
                        {entry.type === 'wicket' && (
                          <Badge className="bg-red-500/20 text-red-400 text-xs">
                            WICKET
                          </Badge>
                        )}
                        {entry.type === '4' && (
                          <Badge className="bg-green-500/20 text-green-400 text-xs">
                            FOUR
                          </Badge>
                        )}
                        {entry.type === '6' && (
                          <Badge className="bg-purple-500/20 text-purple-400 text-xs">
                            SIX
                          </Badge>
                        )}
                        {entry.type === 'wide' && (
                          <Badge className="bg-yellow-500/20 text-yellow-400 text-xs">
                            WIDE
                          </Badge>
                        )}
                      </div>
                      <span className="text-xs text-muted-foreground">
                        {entry.time}
                      </span>
                    </div>
                    <p className="text-sm leading-relaxed text-foreground">
                      {entry.text}
                    </p>
                  </div>
                ))}
              </div>
            </Card>

            {/* Share Section */}
            <Card className="border-card-border bg-card p-6">
              <h3 className="mb-4 text-lg font-semibold text-card-foreground">
                Share Match
              </h3>
              <div className="space-y-3">
                <Button
                  onClick={handleShare}
                  className="w-full bg-transparent"
                  variant="outline"
                >
                  <Share2 className="mr-2 h-4 w-4" />
                  Share This Match
                </Button>
                <Button className="w-full bg-transparent" variant="outline">
                  <ExternalLink className="mr-2 h-4 w-4" />
                  View Full Scoreboard
                </Button>
              </div>

              <Separator className="my-4" />

              <div className="text-center text-xs text-muted-foreground">
                Last updated: {lastUpdate.toLocaleTimeString()}
                <br />
                Auto-refreshing every 30 seconds
              </div>
            </Card>
          </div>
        </div>
      </main>
    </div>
  );
}
