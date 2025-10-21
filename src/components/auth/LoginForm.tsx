'use client';

import Link from 'next/link';
import { Button } from '@/components/ui/button';
import { Input } from '@/components/ui/input';
import { Label } from '@/components/ui/label';

export function LoginForm() {
  return (
    <form className="grid gap-4">
      <div className="grid gap-2">
        <Label htmlFor="email">Email</Label>
        <Input id="email" type="email" placeholder="Enter your email" required />
      </div>
      <div className="grid gap-2">
        <div className="flex items-center">
          <Label htmlFor="password">Password</Label>
          <Link href="#" className="ml-auto inline-block text-sm text-muted-foreground hover:text-primary">
            Forgot password?
          </Link>
        </div>
        <Input id="password" type="password" placeholder="Enter your password" required />
      </div>
      <Button type="submit" className="w-full" asChild>
        <Link href="/dashboard">Sign In</Link>
      </Button>
    </form>
  );
}
