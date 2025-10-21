import {
  Card,
  CardContent,
} from '@/components/ui/card';
import { Button } from '../ui/button';
import type { ReactNode } from 'react';

type SocialCardProps = {
  platform: string;
  icon: ReactNode;
  value: string;
  change?: string;
  connected: boolean;
};

export function SocialCard({
  platform,
  icon,
  value,
  change,
  connected,
}: SocialCardProps) {
  return (
    <Card>
      <CardContent className="p-4 flex items-center justify-between">
        <div className="flex items-center gap-4">
          {icon}
          <div>
            <p className="text-sm text-muted-foreground">{platform}</p>
            <p className="font-semibold">{value}</p>
          </div>
        </div>
        {connected ? (
          <Button variant="outline">View</Button>
        ) : (
          <Button variant="default">Connect</Button>
        )}
      </CardContent>
      {change && (
        <div className="px-4 pb-2">
            <p className="text-xs text-muted-foreground">{change}</p>
        </div>
      )}
    </Card>
  );
}
