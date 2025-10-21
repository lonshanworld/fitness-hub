import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card';
import { DollarSign, Users, TrendingUp, UsersRound, Bot, CalendarClock, MessageCircle, Landmark } from 'lucide-react';

const features = [
  {
    icon: <DollarSign className="w-8 h-8 text-primary" />,
    title: 'No Fixed Costs',
    description: 'Transparent pricing—Pay only a percentage of increased sales, from 10% for basic to 20% for full automation.',
  },
  {
    icon: <Users className="w-8 h-8 text-primary" />,
    title: 'Customer Tracking',
    description: 'Instantly monitor and manage your customer database, automating personalized engagement.',
  },
  {
    icon: <TrendingUp className="w-8 h-8 text-primary" />,
    title: 'Sales Automated',
    description: 'Fully automated sales through emails, line, what\'s app group and more.',
  },
  {
    icon: <UsersRound className="w-8 h-8 text-primary" />,
    title: 'Referral System',
    description: 'Boost growth through an automatic referral program, rewarding your loyal gym members.',
  },
  {
    icon: <Bot className="w-8 h-8 text-primary" />,
    title: 'AI-Powered Marketing',
    description: 'Fully automate targeted email and social media campaigns using intelligent AI content generation.',
  },
  {
    icon: <CalendarClock className="w-8 h-8 text-primary" />,
    title: 'Automatic Schedule and Appointment',
    description: 'Access to a schedule software connectable directly with google calendar for you and all your trainers.',
  },
  {
    icon: <MessageCircle className="w-8 h-8 text-primary" />,
    title: 'Complete Customer Service',
    description: 'Automated answering machine for all your inquiries before summarize and forwarding directly to you.',
  },
  {
    icon: <Landmark className="w-8 h-8 text-primary" />,
    title: 'Automated Accounting and online payement solution',
    description: 'To help you focus on what\'s matter we offer add-on accountings services with our partners at Stripe and KPMG',
  },
];

export function Features() {
  return (
    <section id="features" className="w-full py-12 md:py-24 lg:py-32 bg-muted">
      <div className="container px-4 md:px-6">
        <div className="flex flex-col items-center justify-center space-y-4 text-center">
          <div className="space-y-2">
            <h2 className="text-3xl font-bold font-headline tracking-tighter sm:text-5xl">Key Features</h2>
            <p className="max-w-[900px] text-muted-foreground md:text-xl/relaxed lg:text-base/relaxed xl:text-xl/relaxed">
             Our comprehensive suite of tools will help you run your gym more efficiently while boosting revenue.
            </p>
          </div>
        </div>
        <div className="mx-auto grid max-w-5xl items-start gap-8 sm:grid-cols-2 md:gap-12 lg:grid-cols-3 xl:grid-cols-4 mt-12">
          {features.map((feature, i) => (
            <Card key={i} className="text-center">
              <CardHeader>
                <div className="mx-auto flex items-center justify-center bg-primary/10 rounded-full w-16 h-16 mb-4">
                  {feature.icon}
                </div>
                <CardTitle>{feature.title}</CardTitle>
              </CardHeader>
              <CardContent>
                <p className="text-muted-foreground">{feature.description}</p>
              </CardContent>
            </Card>
          ))}
        </div>
      </div>
    </section>
  );
}
