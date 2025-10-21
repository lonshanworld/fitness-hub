import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card';
import { Dumbbell, HeartPulse, Utensils } from 'lucide-react';

const features = [
  {
    icon: <Dumbbell className="w-8 h-8 text-primary" />,
    title: 'Expert Trainers',
    description: 'Our certified trainers are here to guide you every step of the way, creating personalized plans to help you reach your goals.',
  },
  {
    icon: <HeartPulse className="w-8 h-8 text-primary" />,
    title: 'Modern Facilities',
    description: 'Train with the best equipment in a clean, motivating environment designed for performance and comfort.',
  },
  {
    icon: <Utensils className="w-8 h-8 text-primary" />,
    title: 'Nutrition Plans',
    description: 'Achieve holistic wellness with custom nutrition plans from our experts, perfectly complementing your fitness routine.',
  },
];

export function Features() {
  return (
    <section id="features" className="w-full py-12 md:py-24 lg:py-32 bg-muted">
      <div className="container px-4 md:px-6">
        <div className="flex flex-col items-center justify-center space-y-4 text-center">
          <div className="space-y-2">
            <h2 className="text-3xl font-bold font-headline tracking-tighter sm:text-5xl">Why Choose Us?</h2>
            <p className="max-w-[900px] text-muted-foreground md:text-xl/relaxed lg:text-base/relaxed xl:text-xl/relaxed">
              We're more than just a gym. We're a community dedicated to helping you achieve your best self.
            </p>
          </div>
        </div>
        <div className="mx-auto grid max-w-5xl items-start gap-8 sm:grid-cols-2 md:gap-12 lg:grid-cols-3 mt-12">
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
