'use client';

import {
  Bar,
  BarChart,
  CartesianGrid,
  XAxis,
  YAxis,
  ResponsiveContainer,
} from 'recharts';
import {
  ChartContainer,
  ChartTooltip,
  ChartTooltipContent,
} from '@/components/ui/chart';

const chartData = [
  { team: 'Comilla', points: 18, fill: 'var(--color-chart-1)' },
  { team: 'Dhaka', points: 16, fill: 'var(--color-chart-2)' },
  { team: 'Rangpur', points: 14, fill: 'var(--color-chart-3)' },
  { team: 'Chittagong', points: 12, fill: 'var(--color-chart-4)' },
  { team: 'Sylhet', points: 10, fill: 'var(--color-chart-5)' },
];

const chartConfig = {
  points: {
    label: 'Points',
    color: 'hsl(var(--chart-1))',
  },
};

export function TopTeamsChart() {
  return (
    <div className="rounded-xl border border-border bg-card p-6">
      <div className="mb-6">
        <h2 className="text-xl font-semibold text-foreground">
          Top Performing Teams
        </h2>
        <p className="text-sm text-muted-foreground">
          Current tournament standings
        </p>
      </div>
      <ChartContainer config={chartConfig} className="h-[300px] w-full">
        <ResponsiveContainer width="100%" height="100%">
          <BarChart data={chartData}>
            <CartesianGrid
              strokeDasharray="3 3"
              stroke="hsl(var(--border))"
              vertical={false}
            />
            <XAxis
              dataKey="team"
              stroke="hsl(var(--muted-foreground))"
              fontSize={12}
              tickLine={false}
              axisLine={false}
            />
            <YAxis
              stroke="hsl(var(--muted-foreground))"
              fontSize={12}
              tickLine={false}
              axisLine={false}
            />
            <ChartTooltip content={<ChartTooltipContent />} />
            <Bar dataKey="points" radius={[8, 8, 0, 0]} />
          </BarChart>
        </ResponsiveContainer>
      </ChartContainer>
    </div>
  );
}
