import type { MarketingCampaign } from './types';
import { Wallet, Users, Percent, TrendingUp, Instagram, Facebook } from 'lucide-react';
import { Twitter } from 'lucide-react';


export const marketingStats = [
    { name: 'Total Budget', value: '฿12,000', icon: Wallet },
    { name: 'Total Reach', value: '83.9K', icon: Users },
    { name: 'Conversion Rate', value: '3.2%', icon: Percent },
    { name: 'Social Engagement', value: '3.6%', icon: TrendingUp },
];

export const campaigns: MarketingCampaign[] = [
    {
        id: '1',
        name: 'Summer Fitness Challenge',
        dateRange: '2024-06-01 - 2024-08-31',
        status: 'Active',
        budget: 5000,
        spent: 2500,
        impressions: 45200,
        clicks: 2800,
        conversions: 156,
    },
    {
        id: '2',
        name: 'New Year Resolution Special',
        dateRange: '2024-01-01 - 2024-01-31',
        status: 'Completed',
        budget: 3000,
        spent: 3000,
        impressions: 38700,
        clicks: 3200,
        conversions: 189,
    },
    {
        id: '3',
        name: 'Back to School Fitness',
        dateRange: '2024-08-15 - 2024-09-15',
        status: 'Scheduled',
        budget: 4000,
        spent: 0,
        impressions: 0,
        clicks: 0,
        conversions: 0,
    },
];

export const socialPerformance = {
    instagram: {
        platform: "Instagram",
        icon: Instagram,
        followers: "106.1M",
        followersChange: "+0",
        postsThisMonth: 24,
        connected: true,
        color: "text-pink-500"
    },
    facebook: {
        platform: "Facebook",
        icon: Facebook,
        connected: false,
        color: "text-blue-600"
    },
    twitter: {
        platform: "Twitter / X",
        icon: Twitter,
        connected: false,
        color: "text-blue-400"
    }
}
