export type Customer = {
  id: string;
  name: string;
  email: string;
  avatar: string;
  lastActivity: string;
  daysSinceLastActivity: number;
  spent: number;
  averageRating?: number;
  status: 'Active' | 'Churned' | 'Inactive';
  plan: string;
  lastLogin: string;
  joinDate: string;
  branch: string;
};

export type Trainer = {
  id: string;
  name: string;
  avatar: string;
  specialization: string;
  availability: string;
  gender: 'M' | 'F';
  age: number | null;
  appointments: number;
  revenue: number;
  salary: number;
  status: 'Active' | 'Inactive';
  joinDate: string;
  lastActive: string;
};

export type Appointment = {
  id: string;
  customerName: string;
  trainerName: string;
  service: string;
  date: Date;
};

export type Activity = {
  id: string;
  description: string;
  timestamp: string;
};

export type Staff = {
  id: string;
  name: string;
  gender: 'M' | 'F';
  department: string;
  role: string;
  salary: number;
  status: 'Active' | 'Inactive';
  joinDate: string;
  lastActive: string;
}

export type Review = {
    id: string;
    reviewer: {
        name: string;
        avatar: string;
        reviewsCount: number;
        isLocalGuide: boolean;
    };
    rating: number;
    text: string;
    timestamp: string;
    sentiment: 'POSITIVE' | 'NEGATIVE' | 'NEUTRAL' | 'MIXED';
    url: string;
    location: string;
    publishedDate: string;
}

export type MarketingCampaign = {
    id: string;
    name: string;
    dateRange: string;
    status: 'Active' | 'Completed' | 'Scheduled';
    budget: number;
    spent: number;
    impressions: number;
    clicks: number;
    conversions: number;
};

export type FinancialStat = {
  name: string;
  value: string;
  icon: React.ElementType;
}

export type RevenueCategory = {
  name: string;
  amount: number;
}

export type ProfitAndLossCategory = {
  name: string;
  amount: number;
  percentage: number;
}

export type Subscription = {
    id: string;
    billingDate: string;
    plan: string;
    startedOn: string;
    description: string;
    amount: number;
}

export type Transaction = {
    id: string;
    date: string;
    description: string;
    category: string;
    amount: number;
    type: 'income' | 'expense';
}

export type AnalyticsStat = {
    name: string;
    value: string;
    change: string;
    icon: React.ElementType;
}

export type SalesDistributionSource = {
    name: string;
    amount: number;
    percentage: number;
    fill: string;
}

export type AiInsightStat = {
    name: string;
    value: string;
    icon: React.ElementType;
}

export type ChurnPredictor = {
    name: string;
    importance: number;
    impact: 'High' | 'Medium' | 'Low';
    value: number;
}

export type RiskyMember = {
    id: string;
    name: string;
    initials: string;
    churnRisk: number;
}

export type PlanPerformance = {
    name: string;
    members: number;
    retention: number;
}

export type CustomerSentiment = {
    name: 'ERROR' | 'NEUTRAL' | 'NEGATIVE' | 'POSITIVE' | 'MIXED';
    count: number;
    percentage: number;
    icon: React.ElementType;
}

export type SubscriptionPlan = {
    id: string;
    name: string;
    recurring: string;
    price: number;
    expiresAfter: string;
    features: string;
    branch: string;
};

export type Branch = {
    id: string;
    name: string;
    location: string;
};

export type ManagementUser = {
    id: string;
    name: string;
    email: string;
    role: string;
    branch: string;
    lastLogin: string;
};
