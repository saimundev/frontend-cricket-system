import { Badge } from '@/components/ui/badge';

interface Activity {
  id: string;
  match: string;
  result: string;
  time: string;
  status: 'completed' | 'live' | 'upcoming';
}

const activities: Activity[] = [
  {
    id: '1',
    match: 'Comilla Victorians vs Dhaka Dynamites',
    result: 'Comilla won by 5 wickets',
    time: '2 hours ago',
    status: 'completed',
  },
  {
    id: '2',
    match: 'Rangpur Riders vs Chittagong Vikings',
    result: 'Match in progress - 132/4 (15.2 overs)',
    time: 'Live now',
    status: 'live',
  },
  {
    id: '3',
    match: 'Sylhet Sixers vs Khulna Titans',
    result: 'Sylhet won by 23 runs',
    time: '5 hours ago',
    status: 'completed',
  },
  {
    id: '4',
    match: 'Rajshahi Kings vs Barisal Bulls',
    result: 'Scheduled for tomorrow',
    time: 'Tomorrow, 7:00 PM',
    status: 'upcoming',
  },
];

export function RecentActivity() {
  return (
    <div className="rounded-xl border border-border bg-card">
      <div className="border-b border-border p-6">
        <h2 className="text-xl font-semibold text-foreground">
          Recent Activity
        </h2>
        <p className="text-sm text-muted-foreground">
          Latest match updates and results
        </p>
      </div>
      <div className="divide-y divide-border">
        {activities.map((activity) => (
          <div
            key={activity.id}
            className="flex items-center justify-between p-6 transition-colors hover:bg-muted/50"
          >
            <div className="flex-1">
              <h3 className="font-medium text-foreground">{activity.match}</h3>
              <p className="mt-1 text-sm text-muted-foreground">
                {activity.result}
              </p>
            </div>
            <div className="flex items-center gap-3">
              <span className="text-sm text-muted-foreground">
                {activity.time}
              </span>
              <Badge
                variant={
                  activity.status === 'live'
                    ? 'default'
                    : activity.status === 'completed'
                      ? 'secondary'
                      : 'outline'
                }
                className={
                  activity.status === 'live'
                    ? 'bg-primary text-primary-foreground'
                    : ''
                }
              >
                {activity.status}
              </Badge>
            </div>
          </div>
        ))}
      </div>
    </div>
  );
}
