'use client';
import {
  DollarSign,
  Users,
  Activity,
  Award,
  AlertTriangle,
  Instagram,
  Facebook,
  PlusCircle,
  Calendar,
  BarChart,
  TrendingUp,
  Percent,
  Wallet,
  Landmark,
  Target,
} from 'lucide-react';
import {
  Card,
  CardContent,
  CardDescription,
  CardHeader,
  CardTitle,
} from '@/components/ui/card';
import { Button } from '@/components/ui/button';
import {
  overviewMetrics,
  activityMetrics,
  performanceMetrics,
  mainMetrics,
} from '@/lib/dashboard-data.tsx';
import { OverviewCard } from '@/components/dashboard/OverviewCard';
import { ActivityCard } from '@/components/dashboard/ActivityCard';
import { MetricGrid } from '@/components/dashboard/MetricGrid';
import { RevenueChart } from '@/components/dashboard/RevenueChart';
import { TopTrainers } from '@/components/dashboard/TopTrainers';
import { SocialCard } from '@/components/dashboard/SocialCard';

export default function DashboardPage() {
  return (
    <div className="flex flex-col gap-6">
      <div className="flex flex-col md:flex-row justify-between items-start md:items-center gap-4">
        <div>
          <h1 className="text-3xl font-bold font-headline">Dashboard</h1>
          <p className="text-muted-foreground">Gym Automation SaaS</p>
        </div>
        <div className="flex items-center gap-2">
            <Button variant="outline">Today</Button>
            <Button variant="ghost">This Month</Button>
            <Button variant="ghost">This Year</Button>
        </div>
      </div>

      {/* Today's Overview Grid */}
      <div className="grid gap-6 md:grid-cols-2 lg:grid-cols-4">
        {overviewMetrics.map((metric, i) => (
          <OverviewCard key={i} {...metric} />
        ))}
        {activityMetrics.map((metric, i) => (
          <ActivityCard key={i} {...metric} />
        ))}
      </div>

      <div className="grid gap-6 lg:grid-cols-3">
        {/* Main Column */}
        <div className="lg:col-span-2 flex flex-col gap-6">
          <MetricGrid metrics={mainMetrics} />
          <RevenueChart />
          <div className="grid gap-6 md:grid-cols-3">
            {performanceMetrics.map((metric, i) => (
              <Card key={i}>
                <CardHeader className="pb-2">
                  <CardDescription className="flex items-center justify-between">
                    <span>{metric.title}</span>
                    <metric.icon className="w-4 h-4 text-muted-foreground" />
                  </CardDescription>
                  <CardTitle className="text-4xl">{metric.value}</CardTitle>
                </CardHeader>
                <CardContent>
                  <p className="text-xs text-muted-foreground">{metric.footer}</p>
                </CardContent>
              </Card>
            ))}
          </div>
        </div>

        {/* Side Column */}
        <div className="flex flex-col gap-6">
          <Card>
            <CardHeader>
              <CardTitle>Today's Alerts</CardTitle>
            </CardHeader>
            <CardContent>
              <div className="flex items-center gap-4 p-4 bg-yellow-50 border border-yellow-200 rounded-lg">
                <AlertTriangle className="w-8 h-8 text-yellow-500" />
                <div>
                  <p className="font-bold">5 Memberships Expiring</p>
                  <p className="text-sm text-muted-foreground">
                    Review and follow up
                  </p>
                </div>
              </div>
            </CardContent>
          </Card>
          
          <SocialCard
            platform="Instagram"
            icon={<Instagram className="w-6 h-6 text-pink-500" />}
            value="106,090,140"
            change="+0%"
            connected={true}
          />
          <SocialCard
            platform="Facebook"
            icon={<Facebook className="w-6 h-6 text-blue-600" />}
            value="Connect Facebook"
            connected={false}
          />

          <Card>
            <CardHeader>
              <CardTitle>Quick Actions</CardTitle>
            </CardHeader>
            <CardContent className="flex flex-col gap-2">
              <Button variant="outline"><PlusCircle className="mr-2"/> Add New Member</Button>
              <Button variant="outline"><Calendar className="mr-2"/> Schedule Session</Button>
              <Button variant="outline"><Wallet className="mr-2"/> Add Transaction</Button>
            </CardContent>
          </Card>

          <Card>
            <CardHeader>
              <CardTitle>Upcoming Events</CardTitle>
            </CardHeader>
            <CardContent>
              <p className="text-sm text-muted-foreground text-center py-4">
                No upcoming events
              </p>
            </CardContent>
          </Card>

          <TopTrainers />
        </div>
      </div>
    </div>
  );
}
