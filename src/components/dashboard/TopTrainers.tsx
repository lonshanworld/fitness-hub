import {
  Card,
  CardContent,
  CardDescription,
  CardHeader,
  CardTitle,
} from '@/components/ui/card';
import { Avatar, AvatarFallback, AvatarImage } from '@/components/ui/avatar';
import { topTrainers } from '@/lib/dashboard-data.tsx';

export function TopTrainers() {
  return (
    <Card>
      <CardHeader>
        <CardTitle>Top Performing Trainers</CardTitle>
      </CardHeader>
      <CardContent className="space-y-4">
        {topTrainers.map((trainer) => (
          <div key={trainer.name} className="flex items-center gap-4">
            <Avatar>
              <AvatarImage src={trainer.avatar} />
              <AvatarFallback>{trainer.name.charAt(0)}</AvatarFallback>
            </Avatar>
            <div className="flex-1">
              <p className="font-medium">{trainer.name}</p>
              <p className="text-sm text-muted-foreground">
                {trainer.appointments} Appointments This Month
              </p>
            </div>
          </div>
        ))}
      </CardContent>
    </Card>
  );
}
