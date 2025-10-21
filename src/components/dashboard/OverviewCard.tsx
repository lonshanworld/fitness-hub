import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card';
import type { ReactNode } from 'react';

type OverviewCardProps = {
  icon: ReactNode;
  title: string;
  value: string;
};

export function OverviewCard({ icon, title, value }: OverviewCardProps) {
  return (
    <Card>
      <CardHeader className="pb-2">
        <CardTitle className="text-sm font-medium">{title}</CardTitle>
      </CardHeader>
      <CardContent>
        <div className="flex items-center justify-between">
          <div className="text-3xl font-bold">{value}</div>
          {icon}
        </div>
      </CardContent>
    </Card>
  );
}
