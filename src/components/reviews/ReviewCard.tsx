'use client';

import type { Review } from '@/lib/types';
import { Card, CardContent } from '@/components/ui/card';
import { Avatar, AvatarFallback, AvatarImage } from '@/components/ui/avatar';
import { Badge } from '@/components/ui/badge';
import { Button } from '@/components/ui/button';
import { Star } from 'lucide-react';
import Link from 'next/link';

type ReviewCardProps = {
  review: Review;
};

const sentimentVariant: Record<Review['sentiment'], 'default' | 'destructive' | 'secondary' | 'outline'> = {
    POSITIVE: 'default',
    NEGATIVE: 'destructive',
    NEUTRAL: 'secondary',
    MIXED: 'outline',
}

export function ReviewCard({ review }: ReviewCardProps) {
  return (
    <Card>
      <CardContent className="p-4">
        <div className="flex gap-4">
          <Avatar>
            <AvatarImage src={review.reviewer.avatar} alt={review.reviewer.name} />
            <AvatarFallback>{review.reviewer.name.charAt(0)}</AvatarFallback>
          </Avatar>
          <div className="flex-1">
            <div className="flex items-center justify-between">
              <div className="font-medium">{review.reviewer.name}</div>
              <div className="text-xs text-muted-foreground">{review.timestamp}</div>
            </div>
            {review.rating && (
                <div className="flex items-center gap-1 mt-1">
                    {[...Array(5)].map((_, i) => (
                        <Star key={i} className={`w-4 h-4 ${i < review.rating ? 'text-yellow-400 fill-yellow-400' : 'text-gray-300'}`} />
                    ))}
                </div>
            )}
            <p className="text-sm text-muted-foreground mt-2">{review.text}</p>
            <div className="flex items-center justify-between mt-4">
                <div className="flex items-center gap-2">
                    <Badge variant="secondary">Awaiting Response</Badge>
                    <Badge variant={sentimentVariant[review.sentiment]}>{review.sentiment}</Badge>
                </div>
                <Button variant="outline" size="sm" asChild>
                    <Link href={review.url} target="_blank">View on Google</Link>
                </Button>
            </div>
          </div>
        </div>
      </CardContent>
    </Card>
  );
}
