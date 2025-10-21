import {
  DollarSign,
  TrendingUp,
  CreditCard,
  CircleHelp,
  Users,
  UserCheck,
  Calendar,
  Clock,
  BarChart,
  User,
  HeartPulse,
  Smile,
  Frown,
  Wallet,
  Landmark,
  Target,
  Percent,
} from 'lucide-react';
import type { ReactNode } from 'react';

export type OverviewMetric = {
  title: string;
  value: string;
  icon: ReactNode;
};

export type ActivityMetric = {
  title: string;
  value: number;
  icon: ReactNode;
};

export type MainMetric = {
    title: string;
    value: string;
    footer: string;
    icon: React.ElementType;
}

export type PerformanceMetric = {
    title: string;
    value: string;
    footer: string;
    icon: React.ElementType;
}

export const overviewMetrics: OverviewMetric[] = [
  {
    title: 'Revenue Today',
    value: '฿0',
    icon: <DollarSign className="h-6 w-6 text-green-500" />,
  },
  {
    title: 'Expenses Today',
    value: '฿0',
    icon: <CreditCard className="h-6 w-6 text-red-500" />,
  },
  {
    title: 'Net Profit',
    value: '฿0',
    icon: <TrendingUp className="h-6 w-6 text-blue-500" />,
  },
];

export const activityMetrics: ActivityMetric[] = [
  {
    title: 'Check-ins Today',
    value: 25,
    icon: <UserCheck className="h-6 w-6 text-muted-foreground" />,
  },
  {
    title: 'New Members',
    value: 0,
    icon: <Users className="h-6 w-6 text-muted-foreground" />,
  },
  {
    title: 'Appointments Today',
    value: 0,
    icon: <Calendar className="h-6 w-6 text-muted-foreground" />,
  },
  {
    title: 'Staff on Duty',
    value: 1,
    icon: <User className="h-6 w-6 text-muted-foreground" />,
  },
];

export const mainMetrics: MainMetric[] = [
    {
        title: 'Active Members',
        value: '84',
        footer: '+0.0% Last 30 Days Members',
        icon: Users
    },
    {
        title: 'Positivity Rating',
        value: '55%',
        footer: '109 reviews',
        icon: Smile
    },
     {
        title: 'High Risk Members',
        value: '101',
        footer: 'Members at churn risk',
        icon: Frown
    },
    {
        title: 'Total Revenue',
        value: '฿830,145',
        footer: 'Overall',
        icon: Wallet
    },
    {
        title: 'Total Expenses',
        value: '฿389,000',
        footer: 'Overall',
        icon: Landmark
    },
    {
        title: 'Net Profit',
        value: '฿441,145',
        footer: 'Overall',
        icon: DollarSign
    },
]

export const performanceMetrics: PerformanceMetric[] = [
    {
        title: 'Conversion Rate',
        value: '68%',
        footer: 'Trials to members',
        icon: Target
    },
    {
        title: 'AI Sales',
        value: '42%',
        footer: 'Of total revenue',
        icon: Percent
    },
    {
        title: 'Profit Margin',
        value: '53.1%',
        footer: 'Above target',
        icon: TrendingUp
    }
]

export const chartData = [
  { month: 'March', total: 120500, ai: 45000, global: 75500 },
  { month: 'April', total: 150200, ai: 60000, global: 90200 },
  { month: 'May', total: 165800, ai: 75000, global: 90800 },
  { month: 'June', total: 170545, ai: 73100, global: 77445 },
  { month: 'July', total: 189000, ai: 89000, global: 100000 },
  { month: 'August', total: 210400, ai: 100000, global: 110400 },
];


export const topTrainers = [
    { name: 'Somchai Phromphun', appointments: 35, avatar: 'https://i.pravatar.cc/150?u=somchai' },
    { name: 'Thana Siriphan', appointments: 30, avatar: 'https://i.pravatar.cc/150?u=thana' },
    { name: 'Phatchara Thongmee', appointments: 18, avatar: 'https://i.pravatar.cc/150?u=phatchara' },
    { name: 'Sirilak Kerdpol', appointments: 15, avatar: 'https://i.pravatar.cc/150?u=sirilak' },
    { name: 'Krisana Wattanasin', appointments: 0, avatar: 'https://i.pravatar.cc/150?u=krisana' },
    { name: 'Nipaporn Saengchai', appointments: 0, avatar: 'https://i.pravatar.cc/150?u=nipaporn' },
]
