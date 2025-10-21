import Link from 'next/link';
import Image from 'next/image';
import { Button } from '@/components/ui/button';

export function Hero() {

  return (
    <section className="relative w-full py-12 md:py-24 lg:py-32">
      <div className="container px-4 md:px-6">
        <div className="flex flex-col items-center justify-center space-y-4 text-center">
            <div className="space-y-4">
              <h1 className="text-4xl font-bold font-headline tracking-tighter sm:text-5xl xl:text-6xl/none">
                Boost Your Gym's Revenue by <span className="text-primary">40%</span> with AI-Powered Automation
              </h1>
              <p className="max-w-[600px] mx-auto text-muted-foreground md:text-xl">
                Automate customer tracking, social media management, marketing, referrals, and customer engagement effortlessly.
              </p>
            </div>
            <div className="flex flex-col gap-2 min-[400px]:flex-row">
              <Button size="lg" asChild>
                <Link href="/register">Get Started</Link>
              </Button>
            </div>
          </div>
      </div>
    </section>
  );
}
