'use client';

import Link from 'next/link';
import { usePathname } from 'next/navigation';
import {
  SidebarProvider,
  Sidebar,
  SidebarHeader,
  SidebarContent,
  SidebarMenu,
  SidebarMenuItem,
  SidebarMenuButton,
  SidebarFooter,
  SidebarInset,
  useSidebar,
} from '@/components/ui/sidebar';
import {
  LayoutDashboard,
  Users,
  Award,
  Shield,
  Calendar,
  LogOut,
  Settings,
  Star,
  Megaphone,
  Banknote,
  AreaChart,
  Lightbulb,
} from 'lucide-react';
import { Logo } from '@/components/Logo';
import { AppHeader } from '@/components/AppHeader';

const navItems = [
  { href: '/dashboard', icon: LayoutDashboard, label: 'Dashboard' },
  { href: '/customers', icon: Users, label: 'Members' },
  { href: '/trainers', icon: Award, label: 'Trainers' },
  { href: '/staff', icon: Shield, label: 'Staff' },
  { href: '/schedule', icon: Calendar, label: 'Appointments' },
  { href: '/reviews', icon: Star, label: 'Reviews' },
  { href: '/marketing', icon: Megaphone, label: 'Marketing' },
  { href: '/accounting', icon: Banknote, label: 'Accounting' },
  { href: '/analytics', icon: AreaChart, label: 'Analytics' },
];

const managementItems = [
    { href: '/ai-insights', icon: Lightbulb, label: 'AI Insights' },
    { href: '/management', icon: Settings, label: 'Management' },
]

function AppLayoutContent({ children }: { children: React.ReactNode }) {
  const pathname = usePathname();
  const { state } = useSidebar();

  return (
    <div className="flex min-h-screen">
      <Sidebar>
        <SidebarHeader>
          <Link href="/dashboard" className="flex items-center gap-2 font-bold text-lg">
            <Logo className="w-7 h-7 text-primary" />
            {state === 'expanded' && <span className="font-headline">Fitness Hub</span>}
          </Link>
        </SidebarHeader>
        <SidebarContent>
          <SidebarMenu>
            {navItems.map((item) => (
              <SidebarMenuItem key={item.href}>
                <Link href={item.href}>
                  <SidebarMenuButton
                    isActive={pathname.startsWith(item.href)}
                    tooltip={item.label}
                  >
                    <item.icon />
                    <span>{item.label}</span>
                  </SidebarMenuButton>
                </Link>
              </SidebarMenuItem>
            ))}
          </SidebarMenu>
          <SidebarMenu>
             {managementItems.map((item) => (
              <SidebarMenuItem key={item.href}>
                <Link href={item.href}>
                  <SidebarMenuButton
                    isActive={pathname.startsWith(item.href)}
                    tooltip={item.label}
                  >
                    <item.icon />
                    <span>{item.label}</span>
                  </SidebarMenuButton>
                </Link>
              </SidebarMenuItem>
            ))}
          </SidebarMenu>
        </SidebarContent>
        <SidebarFooter>
          <SidebarMenu>
            <SidebarMenuItem>
              <SidebarMenuButton tooltip="Settings">
                <Settings />
                <span>Settings</span>
              </SidebarMenuButton>
            </SidebarMenuItem>
            <SidebarMenuItem>
              <p className="text-xs text-muted-foreground px-2 group-data-[collapsible=icon]:hidden">
                © 2025 Fitness Hub
              </p>
            </SidebarMenuItem>
          </SidebarMenu>
        </SidebarFooter>
      </Sidebar>
      <SidebarInset className="flex flex-col">
        <AppHeader />
        <main className="flex-1 p-4 sm:p-6 lg:p-8 overflow-auto bg-muted/30">
          {children}
        </main>
      </SidebarInset>
    </div>
  );
}

export default function AppLayout({ children }: { children: React.ReactNode }) {
  return (
    <SidebarProvider>
      <AppLayoutContent>{children}</AppLayoutContent>
    </SidebarProvider>
  );
}
