'use client';

import type { Review } from '@/lib/types';
import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card';

type ReviewDetailsProps = {
    review: Review;
}

export function ReviewDetails({ review }: ReviewDetailsProps) {
    return (
        <Card>
            <CardHeader>
                <CardTitle>Review Details</CardTitle>
            </CardHeader>
            <CardContent className="space-y-3 text-sm">
                <div className="flex justify-between">
                    <span className="text-muted-foreground">Reviewer:</span>
                    <span className="font-medium">{review.reviewer.name}</span>
                </div>
                 <div className="flex justify-between">
                    <span className="text-muted-foreground">Reviews Count:</span>
                    <span className="font-medium">{review.reviewer.reviewsCount}</span>
                </div>
                 <div className="flex justify-between">
                    <span className="text-muted-foreground">Local Guide:</span>
                    <span className="font-medium">{review.reviewer.isLocalGuide ? 'Yes' : 'No'}</span>
                </div>
                 <div className="flex justify-between">
                    <span className="text-muted-foreground">Location:</span>
                    <span className="font-medium text-right">{review.location}</span>
                </div>
                 <div className="flex justify-between">
                    <span className="text-muted-foreground">Published:</span>
                    <span className="font-medium">{review.publishedDate}</span>
                </div>
            </CardContent>
        </Card>
    )
}
