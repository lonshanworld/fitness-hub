import type { Customer, Trainer, Appointment, Activity } from './types';

export const customers: Customer[] = [
  {
    id: '1',
    name: 'Alice Johnson',
    email: 'alice@example.com',
    avatar: 'https://i.pravatar.cc/150?u=alice',
    lastActivity: 'Attended HIIT class',
    daysSinceLastActivity: 5,
    spent: 500,
    averageRating: 4.5,
    status: 'Active',
  },
  {
    id: '2',
    name: 'Bob Williams',
    email: 'bob@example.com',
    avatar: 'https://i.pravatar.cc/150?u=bob',
    lastActivity: 'Personal training session',
    daysSinceLastActivity: 2,
    spent: 1200,
    averageRating: 5,
    status: 'Active',
  },
  {
    id: '3',
    name: 'Charlie Brown',
    email: 'charlie@example.com',
    avatar: 'https://i.pravatar.cc/150?u=charlie',
    lastActivity: 'Used the swimming pool',
    daysSinceLastActivity: 10,
    spent: 250,
    status: 'Active',
  },
  {
    id: '4',
    name: 'Diana Prince',
    email: 'diana@example.com',
    avatar: 'https://i.pravatar.cc/150?u=diana',
    lastActivity: 'Yoga class',
    daysSinceLastActivity: 1,
    spent: 800,
    averageRating: 4.8,
    status: 'Active',
  },
  {
    id: '5',
    name: 'Ethan Hunt',
    email: 'ethan@example.com',
    avatar: 'https://i.pravatar.cc/150?u=ethan',
    lastActivity: 'Cancelled membership',
    daysSinceLastActivity: 35,
    spent: 2000,
    status: 'Churned',
  },
];

export const trainers: Trainer[] = [
  {
    id: '1',
    name: 'John Carter',
    avatar: 'https://picsum.photos/seed/trainer1/400/400',
    specialization: 'Strength Training',
    availability: 'Mon, Wed, Fri',
  },
  {
    id: '2',
    name: 'Jane Smith',
    avatar: 'https://picsum.photos/seed/trainer2/400/400',
    specialization: 'Yoga & Pilates',
    availability: 'Tue, Thu',
  },
  {
    id: '3',
    name: 'Mike Tyson',
    avatar: 'https://picsum.photos/seed/trainer3/400/400',
    specialization: 'Cardio & HIIT',
    availability: 'Mon-Fri',
  },
  {
    id: '4',
    name: 'Sarah Connor',
    avatar: 'https://picsum.photos/seed/trainer4/400/400',
    specialization: 'CrossFit',
    availability: 'Weekends',
  },
  {
    id: '5',
    name: 'Peter Parker',
    avatar: 'https://picsum.photos/seed/trainer5/400/400',
    specialization: 'Nutritionist',
    availability: 'By Appointment',
  },
  {
    id: '6',
    name: 'Lucy Liu',
    avatar: 'https://picsum.photos/seed/trainer6/400/400',
    specialization: 'Pilates',
    availability: 'Tue, Wed, Thu',
  },
];

export const appointments: Appointment[] = [
  {
    id: '1',
    customerName: 'Alice Johnson',
    trainerName: 'John Carter',
    service: 'Strength Training',
    date: new Date(new Date().setDate(new Date().getDate() + 1)),
  },
  {
    id: '2',
    customerName: 'Diana Prince',
    trainerName: 'Jane Smith',
    service: 'Yoga',
    date: new Date(new Date().setDate(new Date().getDate() + 2)),
  },
  {
    id: '3',
    customerName: 'Bob Williams',
    trainerName: 'Mike Tyson',
    service: 'HIIT Session',
    date: new Date(new Date().setDate(new Date().getDate() + 2)),
  },
];

export const recentActivity: Activity[] = [
  { id: '1', description: 'Diana Prince completed a Yoga class.', timestamp: '1 hour ago' },
  { id: '2', description: 'Bob Williams booked a HIIT session.', timestamp: '3 hours ago' },
  { id: '3', description: 'New member signup: Frank Castle.', timestamp: '5 hours ago' },
  { id: '4', description: 'Alice Johnson left a 5-star review.', timestamp: '1 day ago' },
];

export const staff = [
    {
        id: 'staff-1',
        name: 'Manager Mike',
        email: 'mike.m@example.com',
        role: 'Admin',
        status: 'Active',
    },
    {
        id: 'staff-2',
        name: 'Receptionist Rita',
        email: 'rita.r@example.com',
        role: 'Staff',
        status: 'Active',
    },
     {
        id: 'staff-3',
        name: 'Trainer John Carter',
        email: 'john.c@example.com',
        role: 'Trainer',
        status: 'Active',
    }
];
