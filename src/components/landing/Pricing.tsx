import Link from 'next/link';
import { Button } from '@/components/ui/button';
import { Card, CardContent, CardDescription, CardFooter, CardHeader, CardTitle } from '@/components/ui/card';
import { Check } from 'lucide-react';

const tiers = [
  {
    name: 'Customers Management',
    price: 'Completely Free',
    priceDescription: 'Free Plan',
    features: [
      'Customers database management',
      'Email & Phone number Collection',
      'Data Collection',
      'Owner & Trainers Dashboard',
      'Scheduling and calendar apps',
    ],
    buttonText: 'Get Started',
  },
  {
    name: 'Sales Automation',
    price: '10%',
    priceDescription: 'of increased sales',
    features: [
        'Customer database management',
        'Automated lead tracking',
        'Email campaign automation',
        'Performance analytics',
        'Basic referral system',
    ],
    buttonText: 'Get Started',
  },
  {
    name: 'Full Automation',
    price: '20%',
    priceDescription: 'of increased sales',
    features: [
        'All Sales Automation features',
        'AI-powered content generation',
        'Social media campaign management',
        'Advanced customer engagement',
        'Premium referral & rewards system',
        'Dedicated support representative',
    ],
    buttonText: 'Get Started',
  },
];

export function Pricing() {
  return (
    <section id="pricing" className="w-full py-12 md:py-24 lg:py-32">
      <div className="container px-4 md:px-6">
        <div className="flex flex-col items-center justify-center space-y-4 text-center">
          <div className="space-y-2">
            <h2 className="text-3xl font-bold font-headline tracking-tighter sm:text-5xl">Transparent Pricing</h2>
            <p className="max-w-[900px] text-muted-foreground md:text-xl/relaxed lg:text-base/relaxed xl:text-xl/relaxed">
              No fixed costs. Only pay a percentage of what we help you earn.
            </p>
          </div>
        </div>
        <div className="mx-auto grid max-w-5xl items-center gap-8 sm:grid-cols-2 md:gap-12 lg:grid-cols-3 mt-12">
          {tiers.map((tier, i) => (
            <Card key={i} className={`flex flex-col ${i === 2 ? 'border-primary' : ''}`}>
              <CardHeader>
                <CardTitle>{tier.name}</CardTitle>
                <CardDescription>
                    <span className="text-4xl font-bold">{tier.price}</span>
                    <span className="text-muted-foreground"> {tier.priceDescription}</span>
                </CardDescription>
              </CardHeader>
              <CardContent className="flex-1">
                <ul className="space-y-3">
                  {tier.features.map((feature, j) => (
                    <li key={j} className="flex items-center gap-2">
                      <Check className="h-5 w-5 text-primary" />
                      <span className="text-muted-foreground">{feature}</span>
                    </li>
                  ))}
                </ul>
              </CardContent>
              <CardFooter>
                <Button asChild className="w-full" variant={i === 2 ? 'default' : 'outline'}>
                  <Link href="/register">{tier.buttonText}</Link>
                </Button>
              </CardFooter>
            </Card>
          ))}
        </div>
      </div>
    </section>
  );
}
