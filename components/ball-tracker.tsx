interface BallTrackerProps {
  balls: string[];
}

export function BallTracker({ balls }: BallTrackerProps) {
  const getBallColor = (ball: string) => {
    if (ball === 'W') return 'bg-red-500/20 text-red-400 border-red-500/50';
    if (ball === '4' || ball === '6')
      return 'bg-green-500/20 text-green-400 border-green-500/50';
    if (ball === 'wide' || ball === 'noball')
      return 'bg-yellow-500/20 text-yellow-400 border-yellow-500/50';
    return 'bg-muted/50 text-muted-foreground border-border';
  };

  const getBallDisplay = (ball: string) => {
    if (ball === 'dot') return '0';
    if (ball === 'wicket') return 'W';
    if (ball === 'wide') return 'WD';
    if (ball === 'noball') return 'NB';
    return ball;
  };

  return (
    <div className="flex items-center justify-between gap-2">
      {balls.map((ball, index) => (
        <div
          key={index}
          className={`flex h-10 w-10 items-center justify-center rounded-lg border-2 font-bold transition-all ${getBallColor(
            ball,
          )}`}
        >
          {getBallDisplay(ball)}
        </div>
      ))}
    </div>
  );
}
