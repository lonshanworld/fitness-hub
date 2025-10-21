import Link from 'next/link';
import { Logo } from '@/components/Logo';
import { Button } from '../ui/button';
import { Facebook, Instagram, Twitter, Linkedin } from 'lucide-react';

export function Footer() {
  return (
    <footer className="w-full bg-muted">
      <div className="container py-12 px-4 md:px-6">
        <div className="grid gap-8 md:grid-cols-2 lg:grid-cols-5">
          <div className="space-y-4 col-span-2 md:col-span-1 lg:col-span-2">
            <Link href="/" className="flex items-center gap-2 font-bold text-lg">
              <Logo className="h-6 w-6 text-primary" />
              <span className="font-headline">out.software</span>
            </Link>
            <p className="text-muted-foreground text-sm max-w-xs">
              Empowering gym owners with AI-powered automation to boost revenue and streamline operations.
            </p>
             <div className="flex items-center gap-2 mt-4 sm:mt-0">
                <Button variant="ghost" size="icon" asChild>
                    <Link href="#"><Facebook className="h-4 w-4" /></Link>
                </Button>
                <Button variant="ghost" size="icon" asChild>
                    <Link href="#"><Instagram className="h-4 w-4" /></Link>
                </Button>
                <Button variant="ghost" size="icon" asChild>
                    <Link href="#"><Twitter className="h-4 w-4" /></Link>
                </Button>
                <Button variant="ghost" size="icon" asChild>
                    <Link href="#"><Linkedin className="h-4 w-4" /></Link>
                </Button>
            </div>
          </div>
          <div className="space-y-2">
            <h4 className="font-semibold">Company</h4>
            <ul className="space-y-1">
              <li><Link href="#" className="text-sm text-muted-foreground hover:text-foreground">About Us</Link></li>
              <li><Link href="#" className="text-sm text-muted-foreground hover:text-foreground">Careers</Link></li>
              <li><Link href="#" className="text-sm text-muted-foreground hover:text-foreground">Blog</Link></li>
              <li><Link href="#" className="text-sm text-muted-foreground hover:text-foreground">Contact</Link></li>
            </ul>
          </div>
          <div className="space-y-2">
            <h4 className="font-semibold">Features</h4>
            <ul className="space-y-1">
              <li><Link href="#" className="text-sm text-muted-foreground hover:text-foreground">Customer Tracking</Link></li>
              <li><Link href="#" className="text-sm text-muted-foreground hover:text-foreground">AI Marketing</Link></li>
              <li><Link href="#" className="text-sm text-muted-foreground hover:text-foreground">Referral System</Link></li>
              <li><Link href="#" className="text-sm text-muted-foreground hover:text-foreground">Analytics</Link></li>
            </ul>
          </div>
           <div className="space-y-2">
            <h4 className="font-semibold">Legal</h4>
            <ul className="space-y-1">
              <li><Link href="#" className="text-sm text-muted-foreground hover:text-foreground">Terms of Service</Link></li>
              <li><Link href="#" className="text-sm text-muted-foreground hover:text-foreground">Privacy Policy</Link></li>
              <li><Link href="#" className="text-sm text-muted-foreground hover:text-foreground">Cookie Policy</Link></li>
            </ul>
          </div>
        </div>
        <div className="mt-8 pt-8 border-t flex flex-col sm:flex-row items-center justify-between">
          <p className="text-xs text-muted-foreground">&copy; {new Date().getFullYear()} Outware AI. All rights reserved.</p>
        </div>
      </div>
    </footer>
  );
}
