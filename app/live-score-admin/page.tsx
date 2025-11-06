'use client';

import { useState } from 'react';
import { Navbar } from '@/components/navbar';
import { Button } from '@/components/ui/button';
import { Card } from '@/components/ui/card';
import { Label } from '@/components/ui/label';
import { Input } from '@/components/ui/input';
import {
  Select,
  SelectContent,
  SelectItem,
  SelectTrigger,
  SelectValue,
} from '@/components/ui/select';
import { Separator } from '@/components/ui/separator';
import { Badge } from '@/components/ui/badge';
import { Checkbox } from '@/components/ui/checkbox';
import { Play, Square, RotateCcw, Send, RefreshCw, Upload } from 'lucide-react';
import { BallTracker } from '@/components/ball-tracker';
import { RunRateChart } from '@/components/run-rate-chart';
import { ConfirmDialog } from '@/components/confirm-dialog';

export default function LiveScoreAdminPage() {
  const [selectedMatch, setSelectedMatch] = useState('');
  const [inning, setInning] = useState('1');
  const [battingTeam, setBattingTeam] = useState('');
  const [bowlingTeam, setBowlingTeam] = useState('');
  const [isPowerplay, setIsPowerplay] = useState(false);

  // Score state
  const [runs, setRuns] = useState('0');
  const [wickets, setWickets] = useState('0');
  const [overs, setOvers] = useState('0.0');
  const [target, setTarget] = useState(166);
  const [firstInningScore, setFirstInningScore] = useState(165);

  // Batsmen state
  const [striker, setStriker] = useState('');
  const [strikerRuns, setStrikerRuns] = useState('0');
  const [strikerBalls, setStrikerBalls] = useState('0');
  const [strikerFours, setStrikerFours] = useState('0');
  const [strikerSixes, setStrikerSixes] = useState('0');

  const [nonStriker, setNonStriker] = useState('');
  const [nonStrikerRuns, setNonStrikerRuns] = useState('0');
  const [nonStrikerBalls, setNonStrikerBalls] = useState('0');
  const [nonStrikerFours, setNonStrikerFours] = useState('0');
  const [nonStrikerSixes, setNonStrikerSixes] = useState('0');

  // Bowler state
  const [bowler, setBowler] = useState('');
  const [bowlerOvers, setBowlerOvers] = useState('0.0');
  const [bowlerMaidens, setBowlerMaidens] = useState('0');
  const [bowlerRuns, setBowlerRuns] = useState('0');
  const [bowlerWickets, setBowlerWickets] = useState('0');

  // Ball result
  const [ballResult, setBallResult] = useState('');
  const [commentary, setCommentary] = useState('');

  const [currentOverBalls, setCurrentOverBalls] = useState<string[]>([
    '1',
    '4',
    '0',
    '6',
    'W',
    '2',
  ]);

  const [runRateData, setRunRateData] = useState([
    { over: '5', runs: 42 },
    { over: '10', runs: 38 },
    { over: '15', runs: 51 },
    { over: '20', runs: 34 },
  ]);

  // Commentary log
  const [commentaryLog, setCommentaryLog] = useState([
    { over: '15.2', text: 'Pulled for four through midwicket!', type: '4' },
    { over: '15.1', text: 'Good length delivery, defended', type: 'dot' },
    { over: '14.6', text: 'WICKET! Caught at long-on', type: 'wicket' },
  ]);

  const [confirmDialog, setConfirmDialog] = useState<{
    open: boolean;
    title: string;
    description: string;
    onConfirm: () => void;
  }>({
    open: false,
    title: '',
    description: '',
    onConfirm: () => {},
  });

  const calculateRR = (runs: string, overs: string) => {
    const r = Number.parseInt(runs) || 0;
    const o = Number.parseFloat(overs) || 0;
    return o > 0 ? (r / o).toFixed(2) : '0.00';
  };

  const calculateRequiredRR = () => {
    const r = Number.parseInt(runs) || 0;
    const o = Number.parseFloat(overs) || 0;
    const remainingRuns = target - r;
    const remainingOvers = 20 - o;
    return remainingOvers > 0
      ? (remainingRuns / remainingOvers).toFixed(2)
      : '0.00';
  };

  const calculateSR = (runs: string, balls: string) => {
    const r = Number.parseInt(runs) || 0;
    const b = Number.parseInt(balls) || 0;
    return b > 0 ? ((r / b) * 100).toFixed(2) : '0.00';
  };

  const calculateEconomy = (runs: string, overs: string) => {
    const r = Number.parseInt(runs) || 0;
    const o = Number.parseFloat(overs) || 0;
    return o > 0 ? (r / o).toFixed(2) : '0.00';
  };

  const handleUpdateScore = () => {
    if (ballResult && commentary) {
      setCommentaryLog([
        { over: overs, text: commentary, type: ballResult },
        ...commentaryLog,
      ]);

      // Add ball to current over tracker
      const newBalls = [...currentOverBalls];
      newBalls.pop(); // Remove oldest ball
      newBalls.unshift(
        ballResult === 'dot' ? '0' : ballResult === 'wicket' ? 'W' : ballResult,
      ); // Add new ball at start
      setCurrentOverBalls(newBalls);

      setCommentary('');
      setBallResult('');
    }
  };

  const handleStartInning = () => {
    setConfirmDialog({
      open: true,
      title: 'Start Inning',
      description:
        'Are you sure you want to start this inning? This will reset the current scores.',
      onConfirm: () => {
        // Reset scores
        setRuns('0');
        setWickets('0');
        setOvers('0.0');
        setConfirmDialog({ ...confirmDialog, open: false });
      },
    });
  };

  const handleEndInning = () => {
    setConfirmDialog({
      open: true,
      title: 'End Inning',
      description:
        'Are you sure you want to end this inning? This action cannot be undone.',
      onConfirm: () => {
        setConfirmDialog({ ...confirmDialog, open: false });
      },
    });
  };

  const handleEndMatch = () => {
    setConfirmDialog({
      open: true,
      title: 'End Match',
      description:
        'Are you sure you want to end this match? This will finalize all scores.',
      onConfirm: () => {
        setConfirmDialog({ ...confirmDialog, open: false });
      },
    });
  };

  const handleResetScore = () => {
    setConfirmDialog({
      open: true,
      title: 'Reset Score',
      description:
        'Are you sure you want to reset the score? All current data will be lost.',
      onConfirm: () => {
        setRuns('0');
        setWickets('0');
        setOvers('0.0');
        setConfirmDialog({ ...confirmDialog, open: false });
      },
    });
  };

  return (
    <div className="min-h-screen bg-background">
      <Navbar />
      <main className="ml-64 p-8 pt-24">
        <div className="mb-6">
          <h1 className="text-3xl font-bold text-foreground">
            Live Score Admin Panel
          </h1>
          <p className="text-muted-foreground">
            Professional live scoring dashboard with real-time updates
          </p>
        </div>

        <div className="grid grid-cols-1 gap-6 lg:grid-cols-2">
          {/* Left Column - Admin Control */}
          <div className="space-y-6">
            {/* Match Selector */}
            <Card className="border-card-border bg-card p-6">
              <div className="mb-4 flex items-center justify-between">
                <h2 className="text-lg font-semibold text-card-foreground">
                  Match Selection
                </h2>
                <Button variant="outline" size="sm">
                  <RefreshCw className="mr-2 h-4 w-4" />
                  Refresh
                </Button>
              </div>
              <div className="space-y-4">
                <div>
                  <Label>Tournament</Label>
                  <Select>
                    <SelectTrigger>
                      <SelectValue placeholder="Select tournament" />
                    </SelectTrigger>
                    <SelectContent>
                      <SelectItem value="bpl2024">BPL 2024</SelectItem>
                      <SelectItem value="ipl2024">IPL 2024</SelectItem>
                    </SelectContent>
                  </Select>
                </div>
                <div>
                  <Label>Match</Label>
                  <Select
                    value={selectedMatch}
                    onValueChange={setSelectedMatch}
                  >
                    <SelectTrigger>
                      <SelectValue placeholder="Select match" />
                    </SelectTrigger>
                    <SelectContent>
                      <SelectItem value="match1">
                        Comilla Victorians vs Dhaka Dynamites
                      </SelectItem>
                      <SelectItem value="match2">
                        Rangpur Riders vs Chittagong Vikings
                      </SelectItem>
                    </SelectContent>
                  </Select>
                </div>
                {selectedMatch && (
                  <div className="rounded-lg bg-muted/50 p-3 text-sm">
                    <div className="flex items-center justify-between">
                      <span className="text-muted-foreground">Venue:</span>
                      <span className="font-medium">Shere Bangla Stadium</span>
                    </div>
                    <div className="flex items-center justify-between">
                      <span className="text-muted-foreground">Date:</span>
                      <span className="font-medium">
                        Jan 15, 2024 - 7:00 PM
                      </span>
                    </div>
                    <div className="flex items-center justify-between">
                      <span className="text-muted-foreground">Status:</span>
                      <Badge className="bg-green-500/20 text-green-400">
                        Live
                      </Badge>
                    </div>
                  </div>
                )}
              </div>
            </Card>

            {/* Score Input */}
            <Card className="border-card-border bg-card p-6">
              <h2 className="mb-4 text-lg font-semibold text-card-foreground">
                Live Score Input
              </h2>
              <div className="space-y-4">
                <div>
                  <h3 className="mb-3 text-sm font-semibold text-primary">
                    1️⃣ Inning Info
                  </h3>
                  <div className="grid grid-cols-3 gap-4">
                    <div>
                      <Label>Current Inning</Label>
                      <Select value={inning} onValueChange={setInning}>
                        <SelectTrigger>
                          <SelectValue />
                        </SelectTrigger>
                        <SelectContent>
                          <SelectItem value="1">1st Inning</SelectItem>
                          <SelectItem value="2">2nd Inning</SelectItem>
                        </SelectContent>
                      </Select>
                    </div>
                    <div>
                      <Label>Batting Team</Label>
                      <Select
                        value={battingTeam}
                        onValueChange={setBattingTeam}
                      >
                        <SelectTrigger>
                          <SelectValue placeholder="Select" />
                        </SelectTrigger>
                        <SelectContent>
                          <SelectItem value="comilla">
                            Comilla Victorians
                          </SelectItem>
                          <SelectItem value="dhaka">Dhaka Dynamites</SelectItem>
                        </SelectContent>
                      </Select>
                    </div>
                    <div>
                      <Label>Bowling Team</Label>
                      <Select
                        value={bowlingTeam}
                        onValueChange={setBowlingTeam}
                      >
                        <SelectTrigger>
                          <SelectValue placeholder="Select" />
                        </SelectTrigger>
                        <SelectContent>
                          <SelectItem value="comilla">
                            Comilla Victorians
                          </SelectItem>
                          <SelectItem value="dhaka">Dhaka Dynamites</SelectItem>
                        </SelectContent>
                      </Select>
                    </div>
                  </div>
                  <div className="mt-3 flex items-center space-x-2">
                    <Checkbox
                      id="powerplay"
                      checked={isPowerplay}
                      onCheckedChange={(checked) =>
                        setIsPowerplay(checked as boolean)
                      }
                    />
                    <label
                      htmlFor="powerplay"
                      className="text-sm font-medium leading-none peer-disabled:cursor-not-allowed peer-disabled:opacity-70"
                    >
                      Powerplay Active
                    </label>
                  </div>
                </div>

                <Separator />

                <div>
                  <h3 className="mb-3 text-sm font-semibold text-primary">
                    2️⃣ Team Score
                  </h3>
                  <div className="grid grid-cols-3 gap-4">
                    <div>
                      <Label className="text-xs text-muted-foreground">
                        Runs
                      </Label>
                      <Input
                        type="number"
                        value={runs}
                        onChange={(e) => setRuns(e.target.value)}
                        min="0"
                      />
                    </div>
                    <div>
                      <Label className="text-xs text-muted-foreground">
                        Wickets
                      </Label>
                      <Input
                        type="number"
                        value={wickets}
                        onChange={(e) => setWickets(e.target.value)}
                        min="0"
                        max="10"
                      />
                    </div>
                    <div>
                      <Label className="text-xs text-muted-foreground">
                        Overs
                      </Label>
                      <Input
                        type="number"
                        step="0.1"
                        value={overs}
                        onChange={(e) => setOvers(e.target.value)}
                        min="0"
                        max="20"
                      />
                    </div>
                  </div>
                  <div className="mt-3 flex items-center justify-between rounded-lg bg-muted/50 p-3 text-sm">
                    <div className="text-center">
                      <div className="text-xs text-muted-foreground">RR</div>
                      <div className="font-bold text-primary">
                        {calculateRR(runs, overs)}
                      </div>
                    </div>
                    <div className="h-8 w-px bg-border"></div>
                    <div className="text-center">
                      <div className="text-xs text-muted-foreground">
                        Required RR
                      </div>
                      <div className="font-bold text-primary">
                        {calculateRequiredRR()}
                      </div>
                    </div>
                    <div className="h-8 w-px bg-border"></div>
                    <div className="text-center">
                      <div className="text-xs text-muted-foreground">
                        Target
                      </div>
                      <div className="font-bold text-primary">{target}</div>
                    </div>
                  </div>
                </div>

                <Separator />

                <div>
                  <h3 className="mb-3 text-sm font-semibold text-primary">
                    3️⃣ Current Batsmen
                  </h3>
                  <div className="space-y-3">
                    {/* Striker with green glow */}
                    <div className="rounded-lg border-2 border-primary bg-primary/5 p-3 shadow-lg shadow-primary/20">
                      <div className="mb-2 flex items-center justify-between">
                        <Label className="text-sm font-medium">Striker</Label>
                        <Badge className="bg-primary/20 text-primary text-xs">
                          On Strike
                        </Badge>
                      </div>
                      <Select value={striker} onValueChange={setStriker}>
                        <SelectTrigger className="mb-2">
                          <SelectValue placeholder="Select batsman" />
                        </SelectTrigger>
                        <SelectContent>
                          <SelectItem value="tamim">Tamim Iqbal</SelectItem>
                          <SelectItem value="mushfiq">
                            Mushfiqur Rahim
                          </SelectItem>
                        </SelectContent>
                      </Select>
                      <div className="grid grid-cols-5 gap-2">
                        <div>
                          <Label className="text-xs text-muted-foreground">
                            Runs
                          </Label>
                          <Input
                            type="number"
                            value={strikerRuns}
                            onChange={(e) => setStrikerRuns(e.target.value)}
                            className="h-8"
                            min="0"
                          />
                        </div>
                        <div>
                          <Label className="text-xs text-muted-foreground">
                            Balls
                          </Label>
                          <Input
                            type="number"
                            value={strikerBalls}
                            onChange={(e) => setStrikerBalls(e.target.value)}
                            className="h-8"
                            min="0"
                          />
                        </div>
                        <div>
                          <Label className="text-xs text-muted-foreground">
                            4s
                          </Label>
                          <Input
                            type="number"
                            value={strikerFours}
                            onChange={(e) => setStrikerFours(e.target.value)}
                            className="h-8"
                            min="0"
                          />
                        </div>
                        <div>
                          <Label className="text-xs text-muted-foreground">
                            6s
                          </Label>
                          <Input
                            type="number"
                            value={strikerSixes}
                            onChange={(e) => setStrikerSixes(e.target.value)}
                            className="h-8"
                            min="0"
                          />
                        </div>
                        <div>
                          <Label className="text-xs text-muted-foreground">
                            SR
                          </Label>
                          <Input
                            value={calculateSR(strikerRuns, strikerBalls)}
                            disabled
                            className="h-8"
                          />
                        </div>
                      </div>
                    </div>

                    <div className="rounded-lg border border-border bg-muted/30 p-3">
                      <Label className="mb-2 block text-sm font-medium">
                        Non-Striker
                      </Label>
                      <Select value={nonStriker} onValueChange={setNonStriker}>
                        <SelectTrigger className="mb-2">
                          <SelectValue placeholder="Select batsman" />
                        </SelectTrigger>
                        <SelectContent>
                          <SelectItem value="shakib">
                            Shakib Al Hasan
                          </SelectItem>
                          <SelectItem value="mahmudullah">
                            Mahmudullah
                          </SelectItem>
                        </SelectContent>
                      </Select>
                      <div className="grid grid-cols-5 gap-2">
                        <div>
                          <Label className="text-xs text-muted-foreground">
                            Runs
                          </Label>
                          <Input
                            type="number"
                            value={nonStrikerRuns}
                            onChange={(e) => setNonStrikerRuns(e.target.value)}
                            className="h-8"
                            min="0"
                          />
                        </div>
                        <div>
                          <Label className="text-xs text-muted-foreground">
                            Balls
                          </Label>
                          <Input
                            type="number"
                            value={nonStrikerBalls}
                            onChange={(e) => setNonStrikerBalls(e.target.value)}
                            className="h-8"
                            min="0"
                          />
                        </div>
                        <div>
                          <Label className="text-xs text-muted-foreground">
                            4s
                          </Label>
                          <Input
                            type="number"
                            value={nonStrikerFours}
                            onChange={(e) => setNonStrikerFours(e.target.value)}
                            className="h-8"
                            min="0"
                          />
                        </div>
                        <div>
                          <Label className="text-xs text-muted-foreground">
                            6s
                          </Label>
                          <Input
                            type="number"
                            value={nonStrikerSixes}
                            onChange={(e) => setNonStrikerSixes(e.target.value)}
                            className="h-8"
                            min="0"
                          />
                        </div>
                        <div>
                          <Label className="text-xs text-muted-foreground">
                            SR
                          </Label>
                          <Input
                            value={calculateSR(nonStrikerRuns, nonStrikerBalls)}
                            disabled
                            className="h-8"
                          />
                        </div>
                      </div>
                    </div>
                  </div>
                </div>

                <Separator />

                <div>
                  <h3 className="mb-3 text-sm font-semibold text-primary">
                    4️⃣ Current Bowler
                  </h3>
                  <div className="rounded-lg border-2 border-primary bg-primary/5 p-3 shadow-lg shadow-primary/20">
                    <Select value={bowler} onValueChange={setBowler}>
                      <SelectTrigger className="mb-2">
                        <SelectValue placeholder="Select bowler" />
                      </SelectTrigger>
                      <SelectContent>
                        <SelectItem value="mustafiz">
                          Mustafizur Rahman
                        </SelectItem>
                        <SelectItem value="taskin">Taskin Ahmed</SelectItem>
                      </SelectContent>
                    </Select>
                    <div className="grid grid-cols-5 gap-2">
                      <div>
                        <Label className="text-xs text-muted-foreground">
                          Overs
                        </Label>
                        <Input
                          type="number"
                          step="0.1"
                          value={bowlerOvers}
                          onChange={(e) => setBowlerOvers(e.target.value)}
                          className="h-8"
                          min="0"
                        />
                      </div>
                      <div>
                        <Label className="text-xs text-muted-foreground">
                          Maidens
                        </Label>
                        <Input
                          type="number"
                          value={bowlerMaidens}
                          onChange={(e) => setBowlerMaidens(e.target.value)}
                          className="h-8"
                          min="0"
                        />
                      </div>
                      <div>
                        <Label className="text-xs text-muted-foreground">
                          Runs
                        </Label>
                        <Input
                          type="number"
                          value={bowlerRuns}
                          onChange={(e) => setBowlerRuns(e.target.value)}
                          className="h-8"
                          min="0"
                        />
                      </div>
                      <div>
                        <Label className="text-xs text-muted-foreground">
                          Wickets
                        </Label>
                        <Input
                          type="number"
                          value={bowlerWickets}
                          onChange={(e) => setBowlerWickets(e.target.value)}
                          className="h-8"
                          min="0"
                          max="10"
                        />
                      </div>
                      <div>
                        <Label className="text-xs text-muted-foreground">
                          Econ
                        </Label>
                        <Input
                          value={calculateEconomy(bowlerRuns, bowlerOvers)}
                          disabled
                          className="h-8"
                        />
                      </div>
                    </div>
                  </div>
                </div>

                <Separator />

                <div>
                  <h3 className="mb-3 text-sm font-semibold text-primary">
                    5️⃣ Ball Tracker
                  </h3>
                  <BallTracker balls={currentOverBalls} />
                </div>

                <Separator />

                <div>
                  <h3 className="mb-3 text-sm font-semibold text-primary">
                    6️⃣ Last Ball Result
                  </h3>
                  <div className="space-y-3">
                    <Select value={ballResult} onValueChange={setBallResult}>
                      <SelectTrigger>
                        <SelectValue placeholder="Select result" />
                      </SelectTrigger>
                      <SelectContent>
                        <SelectItem value="dot">Dot Ball</SelectItem>
                        <SelectItem value="1">1 Run</SelectItem>
                        <SelectItem value="2">2 Runs</SelectItem>
                        <SelectItem value="3">3 Runs</SelectItem>
                        <SelectItem value="4">4 Runs (Boundary)</SelectItem>
                        <SelectItem value="6">6 Runs (Six)</SelectItem>
                        <SelectItem value="wicket">Wicket</SelectItem>
                        <SelectItem value="wide">Wide</SelectItem>
                        <SelectItem value="noball">No Ball</SelectItem>
                      </SelectContent>
                    </Select>
                    <div>
                      <Label className="text-xs text-muted-foreground">
                        Commentary
                      </Label>
                      <Input
                        placeholder="e.g., Pulled for four through midwicket!"
                        value={commentary}
                        onChange={(e) => setCommentary(e.target.value)}
                      />
                    </div>
                  </div>
                </div>

                <Button
                  onClick={handleUpdateScore}
                  className="w-full bg-primary hover:bg-primary/90"
                >
                  <Send className="mr-2 h-4 w-4" />
                  Update Live Score
                </Button>
              </div>
            </Card>

            <Card className="border-card-border bg-card p-6">
              <h2 className="mb-4 text-lg font-semibold text-card-foreground">
                Match Controls
              </h2>
              <div className="grid grid-cols-2 gap-3">
                <Button
                  onClick={handleStartInning}
                  className="border-green-500/50 bg-green-500/10 text-green-400 hover:bg-green-500/20"
                >
                  <Play className="mr-2 h-4 w-4" />
                  Start Inning
                </Button>
                <Button
                  onClick={handleEndInning}
                  className="border-yellow-500/50 bg-yellow-500/10 text-yellow-400 hover:bg-yellow-500/20"
                >
                  <Square className="mr-2 h-4 w-4" />
                  End Inning
                </Button>
                <Button
                  onClick={handleEndMatch}
                  className="border-red-500/50 bg-red-500/10 text-red-400 hover:bg-red-500/20"
                >
                  <Square className="mr-2 h-4 w-4" />
                  End Match
                </Button>
                <Button onClick={handleResetScore} variant="outline">
                  <RotateCcw className="mr-2 h-4 w-4" />
                  Reset Inning
                </Button>
                <Button className="col-span-2 border-blue-500/50 bg-blue-500/10 text-blue-400 hover:bg-blue-500/20">
                  <Upload className="mr-2 h-4 w-4" />
                  Push to Public
                </Button>
              </div>
            </Card>
          </div>

          {/* Right Column - Live Preview */}
          <div className="space-y-6">
            {/* Live Preview */}
            <Card className="border-card-border bg-card p-6">
              <div className="mb-4 flex items-center justify-between">
                <h2 className="text-lg font-semibold text-card-foreground">
                  Live Preview
                </h2>
                <Badge className="bg-green-500/20 text-green-400">
                  <span className="mr-1 inline-block h-2 w-2 animate-pulse rounded-full bg-green-400"></span>
                  LIVE
                </Badge>
              </div>

              <div className="space-y-4">
                {/* Match Header */}
                <div className="text-center">
                  <p className="text-sm text-muted-foreground">
                    BPL 2024 - Match 15
                  </p>
                  <h3 className="text-xl font-bold text-foreground">
                    Comilla Victorians vs Dhaka Dynamites
                  </h3>
                  <p className="text-xs text-muted-foreground">
                    Shere Bangla Stadium • Jan 15, 2024
                  </p>
                </div>

                <Separator />

                {/* Score Display */}
                <div className="space-y-3">
                  <div className="rounded-lg bg-muted/50 p-4">
                    <div className="mb-1 text-sm text-muted-foreground">
                      Comilla Victorians
                    </div>
                    <div className="text-3xl font-bold text-foreground">
                      {firstInningScore}/7
                    </div>
                    <div className="text-sm text-muted-foreground">
                      (20 overs)
                    </div>
                  </div>

                  <div className="rounded-lg border-2 border-primary/50 bg-primary/10 p-4">
                    <div className="mb-1 flex items-center justify-between">
                      <span className="text-sm text-muted-foreground">
                        Dhaka Dynamites
                      </span>
                      <Badge className="bg-green-500/20 text-green-400 text-xs">
                        Batting
                      </Badge>
                    </div>
                    <div className="text-3xl font-bold text-foreground">
                      {runs}/{wickets}
                    </div>
                    <div className="text-sm text-muted-foreground">
                      ({overs} overs)
                    </div>
                  </div>
                </div>

                <div className="space-y-1">
                  <div className="flex items-center justify-between text-xs text-muted-foreground">
                    <span>Overs Progress</span>
                    <span>{overs}/20</span>
                  </div>
                  <div className="h-2 w-full overflow-hidden rounded-full bg-muted">
                    <div
                      className="h-full bg-primary transition-all duration-300"
                      style={{
                        width: `${(Number.parseFloat(overs) / 20) * 100}%`,
                      }}
                    ></div>
                  </div>
                </div>

                <div className="rounded-lg bg-accent/50 p-3 text-center text-sm font-medium">
                  Dhaka Dynamites need {target - Number.parseInt(runs)} runs
                  from {(20 - Number.parseFloat(overs)) * 6} balls
                </div>

                <Separator />

                {/* Current Players */}
                <div>
                  <h4 className="mb-2 text-sm font-semibold text-foreground">
                    Current Batsmen
                  </h4>
                  <div className="space-y-2">
                    <div className="flex items-center justify-between rounded-lg border-2 border-primary bg-primary/5 p-3 shadow-lg shadow-primary/20">
                      <div>
                        <div className="font-medium text-foreground">
                          {striker || 'Striker'} *
                        </div>
                        <div className="text-xs text-muted-foreground">
                          {strikerRuns}({strikerBalls}) • {strikerFours}x4 •{' '}
                          {strikerSixes}x6 • SR:{' '}
                          {calculateSR(strikerRuns, strikerBalls)}
                        </div>
                      </div>
                    </div>
                    <div className="flex items-center justify-between rounded-lg bg-muted/30 p-3">
                      <div>
                        <div className="font-medium text-foreground">
                          {nonStriker || 'Non-Striker'}
                        </div>
                        <div className="text-xs text-muted-foreground">
                          {nonStrikerRuns}({nonStrikerBalls}) •{' '}
                          {nonStrikerFours}x4 • {nonStrikerSixes}x6 • SR:{' '}
                          {calculateSR(nonStrikerRuns, nonStrikerBalls)}
                        </div>
                      </div>
                    </div>
                  </div>
                </div>

                <div>
                  <h4 className="mb-2 text-sm font-semibold text-foreground">
                    Current Bowler
                  </h4>
                  <div className="rounded-lg border-2 border-primary bg-primary/5 p-3 shadow-lg shadow-primary/20">
                    <div className="font-medium text-foreground">
                      {bowler || 'Bowler'}
                    </div>
                    <div className="text-xs text-muted-foreground">
                      {bowlerOvers} overs • {bowlerMaidens} maidens •{' '}
                      {bowlerRuns} runs • {bowlerWickets} wickets • Econ:{' '}
                      {calculateEconomy(bowlerRuns, bowlerOvers)}
                    </div>
                  </div>
                </div>
              </div>
            </Card>

            <Card className="border-card-border bg-card p-6">
              <h2 className="mb-4 text-lg font-semibold text-card-foreground">
                Run Rate Over Time
              </h2>
              <RunRateChart data={runRateData} />
            </Card>

            <Card className="border-card-border bg-card p-6">
              <h2 className="mb-4 text-lg font-semibold text-card-foreground">
                Recent Milestones
              </h2>
              <div className="space-y-2">
                <div className="flex items-center gap-3 rounded-lg bg-muted/30 p-3">
                  <div className="flex h-8 w-8 items-center justify-center rounded-full bg-primary/20 text-xs font-bold text-primary">
                    50
                  </div>
                  <div className="text-sm">
                    <div className="font-medium">
                      Mushfiqur Rahim reaches half-century
                    </div>
                    <div className="text-xs text-muted-foreground">
                      15.2 overs
                    </div>
                  </div>
                </div>
                <div className="flex items-center gap-3 rounded-lg bg-muted/30 p-3">
                  <div className="flex h-8 w-8 items-center justify-center rounded-full bg-primary/20 text-xs font-bold text-primary">
                    100
                  </div>
                  <div className="text-sm">
                    <div className="font-medium">100-run partnership</div>
                    <div className="text-xs text-muted-foreground">
                      14.3 overs
                    </div>
                  </div>
                </div>
              </div>
            </Card>

            {/* Commentary Log */}
            <Card className="border-card-border bg-card p-6">
              <h2 className="mb-4 text-lg font-semibold text-card-foreground">
                Ball-by-Ball Commentary
              </h2>
              <div className="max-h-96 space-y-3 overflow-y-auto">
                {commentaryLog.map((entry, index) => (
                  <div
                    key={index}
                    className={`rounded-lg border border-border bg-muted/30 p-3 transition-all ${
                      index === 0
                        ? 'animate-pulse border-primary shadow-lg shadow-primary/20'
                        : ''
                    }`}
                  >
                    <div className="mb-1 flex items-center gap-2">
                      <Badge variant="outline" className="text-xs">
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
                    </div>
                    <p className="text-sm text-foreground">{entry.text}</p>
                  </div>
                ))}
              </div>
            </Card>
          </div>
        </div>
      </main>

      <ConfirmDialog
        open={confirmDialog.open}
        title={confirmDialog.title}
        description={confirmDialog.description}
        onConfirm={confirmDialog.onConfirm}
        onCancel={() => setConfirmDialog({ ...confirmDialog, open: false })}
      />
    </div>
  );
}
