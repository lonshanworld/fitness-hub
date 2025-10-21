import Image from 'next/image';
import {
  Card,
  CardContent,
  CardDescription,
  CardFooter,
  CardHeader,
  CardTitle,
} from '@/components/ui/card';
import { Button } from '@/components/ui/button';
import { PlaceHolderImages } from '@/lib/placeholder-images';
import type { Trainer } from '@/lib/types';
import { MoreVertical, Star, User, Mail, Phone, Calendar as CalendarIcon } from 'lucide-react';
import { Badge } from '../ui/badge';

type TrainerCardProps = {
  trainer: Trainer;
};

export function TrainerCard({ trainer }: TrainerCardProps) {
    const image = PlaceHolderImages.find(p => p.imageUrl.includes(trainer.avatar));

    return (
        <Card className="flex flex-col md:flex-row w-full">
            <div className="flex-shrink-0 p-6">
                <div className="relative w-32 h-32 mx-auto">
                    <Image
                        src={trainer.avatar}
                        alt={`Profile of ${trainer.name}`}
                        fill
                        className="rounded-full object-cover"
                        data-ai-hint={image?.imageHint || 'fitness trainer'}
                    />
                </div>
            </div>
            <div className="flex-grow p-6 border-l">
                <div className="flex justify-between items-start">
                    <div>
                        <CardTitle className="text-xl">{trainer.name}</CardTitle>
                        <CardDescription className="text-sm text-muted-foreground">
                            {trainer.gender} &bull; {trainer.age ? `${trainer.age} years` : 'N/A'}
                        </CardDescription>
                    </div>
                    <Button variant="ghost" size="icon">
                        <MoreVertical className="h-5 w-5" />
                    </Button>
                </div>
                <div className="grid grid-cols-2 lg:grid-cols-4 gap-4 mt-4 text-sm">
                    <div>
                        <p className="text-muted-foreground">Appointments</p>
                        <p className="font-semibold">{trainer.appointments} this month</p>
                    </div>
                    <div>
                        <p className="text-muted-foreground">Revenue (Month)</p>
                        <p className="font-semibold">฿{trainer.revenue.toLocaleString()}</p>
                    </div>
                    <div>
                        <p className="text-muted-foreground">Salary</p>
                        <p className="font-semibold">฿{trainer.salary.toLocaleString()}/mo</p>
                    </div>
                    <div>
                        <p className="text-muted-foreground">Status</p>
                        <Badge variant={trainer.status === 'Active' ? 'default' : 'secondary'}>{trainer.status}</Badge>
                    </div>
                    <div>
                        <p className="text-muted-foreground">Join Date</p>
                        <p className="font-semibold">{trainer.joinDate}</p>
                    </div>
                    <div>
                        <p className="text-muted-foreground">Last Active</p>
                        <p className="font-semibold">{trainer.lastActive}</p>
                    </div>
                </div>
            </div>
        </Card>
    );
}
