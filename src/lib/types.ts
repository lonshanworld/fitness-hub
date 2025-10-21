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
