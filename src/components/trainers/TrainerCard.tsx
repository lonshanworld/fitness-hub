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

type TrainerCardProps = {
  trainer: Trainer;
};

export function TrainerCard({ trainer }: TrainerCardProps) {
    const image = PlaceHolderImages.find(p => p.imageUrl.includes(trainer.avatar));

    return (
        <Card className="flex flex-col">
            <CardHeader>
                <div className="aspect-square relative">
                    <Image
                        src={trainer.avatar}
                        alt={`Profile of ${trainer.name}`}
                        fill
                        className="rounded-lg object-cover"
                        data-ai-hint={image?.imageHint || 'fitness trainer'}
                    />
                </div>
            </CardHeader>
            <CardContent className="flex-1">
                <CardTitle>{trainer.name}</CardTitle>
                <CardDescription className="text-primary mt-1">{trainer.specialization}</CardDescription>
                <p className="text-sm text-muted-foreground mt-2">
                    Availability: {trainer.availability}
                </p>
            </CardContent>
            <CardFooter>
                <Button variant="outline" className="w-full">View Profile</Button>
            </CardFooter>
        </Card>
    );
}
