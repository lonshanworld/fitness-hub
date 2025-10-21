import { Header } from '@/components/landing/Header';
import { Pricing } from '@/components/landing/Pricing';
import { Footer } from '@/components/landing/Footer';
import { CTA } from '@/components/landing/CTA';

export default function PricingPage() {
  return (
    <div className="flex min-h-screen flex-col">
      <Header />
      <main className="flex-1">
        <Pricing />
        <CTA />
      </main>
      <Footer />
    </div>
  );
}
