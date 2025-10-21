import { MetricCard } from '@/components/dashboard/MetricCard';
import { DollarSign, Users, Activity, Award } from 'lucide-react';
import { UpcomingAppointments } from '@/components/dashboard/UpcomingAppointments';
import { RecentActivity } from '@/components/dashboard/RecentActivity';
import {
  Card,
  CardContent,
  CardDescription,
  CardHeader,
  CardTitle,
} from '@/components/ui/card';

const metrics = [
  {
    icon: <DollarSign className="h-4 w-4 text-muted-foreground" />,
    title: 'Total Revenue',
    value: '$45,231.89',
    change: '+20.1% from last month',
  },
  {
    icon: <Users className="h-4 w-4 text-muted-foreground" />,
    title: 'Active Members',
    value: '+2350',
    change: '+180.1% from last month',
  },
  {
    icon: <Activity className="h-4 w-4 text-muted-foreground" />,
    title: 'Classes Booked',
    value: '+12,234',
    change: '+19% from last month',
  },
  {
    icon: <Award className="h-4 w-4 text-muted-foreground" />,
    title: 'New Reviews',
    value: '+573',
    change: '+201 since last month',
  },
];

export default function DashboardPage() {
  return (
    <div className="flex flex-col gap-8">
      <div>
        <h1 className="text-3xl font-bold font-headline">Dashboard</h1>
        <p className="text-muted-foreground">
          An overview of your fitness hub's performance.
        </p>
      </div>

      <div className="grid gap-4 md:grid-cols-2 md:gap-8 lg:grid-cols-4">
        {metrics.map((metric, i) => (
          <MetricCard key={i} {...metric} />
        ))}
      </div>

      <div className="grid gap-4 md:gap-8 lg:grid-cols-2 xl:grid-cols-3">
        <Card className="xl:col-span-2">
          <CardHeader>
            <CardTitle>Upcoming Appointments</CardTitle>
            <CardDescription>
              Your next scheduled sessions with clients.
            </CardDescription>
          </CardHeader>
          <CardContent>
            <UpcomingAppointments />
          </CardContent>
        </Card>
        <Card>
          <CardHeader>
            <CardTitle>Recent Activity</CardTitle>
            <CardDescription>
              Latest updates and events in your hub.
            </CardDescription>
          </CardHeader>
          <CardContent>
            <RecentActivity />
          </CardContent>
        </Card>
      </div>
    </div>
  );
}
