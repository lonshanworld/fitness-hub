import type { AnalyticsStat, SalesDistributionSource } from './types';
import { Percent, TrendingUp, UserPlus, CalendarPlus, BarChart, Wallet } from 'lucide-react';

export const analyticsStats: AnalyticsStat[] = [
    { name: 'AI Sales Percentage', value: '17.8%', change: '', icon: Percent },
    { name: 'New Leads This Month', value: '0', change: '+0% vs last month', icon: UserPlus },
    { name: 'Lead Conversion Rate', value: '0%', change: '+0% vs last month', icon: TrendingUp },
    { name: 'New Appointments This Month', value: '0', change: '+1.4% vs last month', icon: CalendarPlus },
    { name: 'AI Sales Total', value: '฿148,500', change: '+0% vs last month', icon: Wallet },
];

export const salesDistribution: SalesDistributionSource[] = [
    { name: 'Other', amount: 65500, percentage: 44.1, fill: 'var(--color-other)' },
    { name: 'Social Media', amount: 58700, percentage: 39.5, fill: 'var(--color-social)' },
    { name: 'Referral', amount: 19000, percentage: 12.8, fill: 'var(--color-referral)' },
    { name: 'Mail referral', amount: 5300, percentage: 3.6, fill: 'var(--color-mail)' },
];
