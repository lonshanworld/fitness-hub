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