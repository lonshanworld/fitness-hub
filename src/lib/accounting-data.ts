import type { FinancialStat, RevenueCategory, ProfitAndLossCategory, Subscription, Transaction } from './types';
import { DollarSign, TrendingUp, Wallet, Percent } from 'lucide-react';

export const financialStats: FinancialStat[] = [
    { name: 'Net Profit', value: '฿446,745', icon: DollarSign },
    { name: 'Total Expenses', value: '฿389,000', icon: Wallet },
    { name: 'Total Revenue', value: '฿835,745', icon: TrendingUp },
    { name: 'Profit Margin', value: '53.5%', icon: Percent },
];

export const revenueBreakdown: RevenueCategory[] = [
    { name: 'Memberships', amount: 651000 },
    { name: 'Personal Training', amount: 71100 },
    { name: 'Group Classes', amount: 53300 },
    { name: 'Supplements', amount: 20600 },
    { name: 'Other', amount: 18500 },
    { name: 'Retail', amount: 12045 },
    { name: 'Services', amount: 9200 },
];

export const profitAndLoss = {
    income: {
        total: 835745,
        categories: [
            { name: 'Memberships', amount: 651000, percentage: 77.9 },
            { name: 'Personal Training', amount: 71100, percentage: 8.5 },
            { name: 'Group Classes', amount: 53300, percentage: 6.4 },
            { name: 'Supplements', amount: 20600, percentage: 2.5 },
            { name: 'Other', amount: 18500, percentage: 2.2 },
            { name: 'Retail', amount: 12045, percentage: 1.4 },
            { name: 'Services', amount: 9200, percentage: 1.1 },
        ],
    },
    outcome: {
        total: 389000,
        categories: [
            { name: 'Rent', amount: 150000, percentage: 38.6 },
            { name: 'Salary', amount: 144800, percentage: 37.2 },
            { name: 'Marketing', amount: 38500, percentage: 9.9 },
            { name: 'Utilities', amount: 19700, percentage: 5.1 },
            { name: 'Equipment', amount: 15000, percentage: 3.9 },
            { name: 'Supplies', amount: 9000, percentage: 2.3 },
            { name: 'Maintenance', amount: 8500, percentage: 2.2 },
            { name: 'Other', amount: 3500, percentage: 0.9 },
        ],
    },
    netProfit: 446745,
    profitMargin: 53.5,
};

export const subscriptions: Subscription[] = [
    { id: '1', billingDate: '2th of every month', plan: '1 year contract', startedOn: 'Aug 2, 2025, 07:16 PM', description: 'test756 test756', amount: 1500 },
    { id: '2', billingDate: '25th of every month', plan: '3 Months contract', startedOn: 'Jun 25, 2025, 07:00 AM', description: 'ccc ccc', amount: 2200 },
    { id: '3', billingDate: '12th of every month', plan: '3 Months contract', startedOn: 'Jun 12, 2025, 07:00 AM', description: 'test3 test3', amount: 2200 },
    { id: '4', billingDate: '12th of every month', plan: '6 Months contract', startedOn: 'Jun 12, 2025, 07:00 AM', description: 'bbb bbb', amount: 1900 },
    { id: '5', billingDate: '9th of every month', plan: '6 Months contract', startedOn: 'Jun 9, 2025, 03:00 AM', description: 'Wisuth Phakdee', amount: 2200 },
    { id: '6', billingDate: '8th of every month', plan: 'No Plan', startedOn: 'Jun 8, 2025, 03:00 AM', description: 'Rungtiwa Sangthong', amount: 1500 },
    { id: '7', billingDate: '7th of every month', plan: '1 year contract', startedOn: 'Jun 7, 2025, 03:00 AM', description: 'Thawatchai Nopparat', amount: 1900 },
    { id: '8', billingDate: '6th of every month', plan: '6 Months contract', startedOn: 'Jun 6, 2025, 03:00 AM', description: 'Jarunya Kaewsarn', amount: 2200 },
    { id: '9', billingDate: '5th of every month', plan: 'No Plan', startedOn: 'Jun 5, 2025, 03:00 AM', description: 'Pairoj Sriwimon', amount: 1500 },
    { id: '10', billingDate: '4th of every month', plan: '1 year contract', startedOn: 'Jun 4, 2025, 03:00 AM', description: 'Ornuma Wongthep', amount: 1900 },
];

export const transactions: Transaction[] = [
    { id: '1', date: 'Jun 22, 2025, 02:15 PM', description: 'private', category: 'Personal Training', amount: 500, type: 'income' },
    { id: '2', date: 'Jun 21, 2025, 06:04 PM', description: 'personal training', category: 'Personal Training', amount: 10000, type: 'income' },
    { id: '3', date: 'Jun 21, 2025, 07:00 AM', description: '10 persons class', category: 'Group Classes', amount: 2500, type: 'income' },
    { id: '4', date: 'Jun 21, 2025, 07:00 AM', description: 'personal', category: 'Personal Training', amount: 1000, type: 'income' },
    { id: '5', date: 'Jun 21, 2025, 07:00 AM', description: 'personal', category: 'Personal Training', amount: 1000, type: 'income' },
    { id: '6', date: 'Jun 20, 2025, 07:00 AM', description: 'Private', category: 'Personal Training', amount: 5000, type: 'income' },
]
