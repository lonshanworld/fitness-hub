'use client';

import { useState } from 'react';
import {
  Dialog,
  DialogContent,
  DialogHeader,
  DialogTitle,
  DialogDescription,
  DialogFooter,
} from '@/components/ui/dialog';
import { Button } from '@/components/ui/button';
import { Textarea } from '@/components/ui/textarea';
import { Label } from '@/components/ui/label';
import type { Customer } from '@/lib/types';
import { generatePersonalizedReviewRequest } from '@/ai/flows/generate-personalized-review-requests';
import { useToast } from '@/hooks/use-toast';
import { Loader2, Copy } from 'lucide-react';

type Props = {
  customer: Customer;
  isOpen: boolean;
  onOpenChange: (isOpen: boolean) => void;
};

export function GenerateReviewRequestDialog({ customer, isOpen, onOpenChange }: Props) {
  const [message, setMessage] = useState('');
  const [isLoading, setIsLoading] = useState(false);
  const { toast } = useToast();

  const handleGenerate = async () => {
    setIsLoading(true);
    try {
      const result = await generatePersonalizedReviewRequest({
        customerName: customer.name,
        lastActivity: customer.lastActivity,
        daysSinceLastActivity: customer.daysSinceLastActivity,
        averageRating: customer.averageRating,
      });
      setMessage(result.reviewRequestMessage);
    } catch (error) {
      console.error('Failed to generate review request:', error);
      toast({
        title: 'Error',
        description: 'Failed to generate review request message.',
        variant: 'destructive',
      });
    } finally {
      setIsLoading(false);
    }
  };

  const handleCopyToClipboard = () => {
    navigator.clipboard.writeText(message);
    toast({
        title: 'Copied!',
        description: 'Message copied to clipboard.',
    });
  }

  return (
    <Dialog open={isOpen} onOpenChange={onOpenChange}>
      <DialogContent className="sm:max-w-[425px]">
        <DialogHeader>
          <DialogTitle>Generate Review Request</DialogTitle>
          <DialogDescription>
            Create a personalized message for {customer.name} to ask for a review.
          </DialogDescription>
        </DialogHeader>
        <div className="grid gap-4 py-4">
          <div className="grid gap-2">
            <Button onClick={handleGenerate} disabled={isLoading}>
              {isLoading ? (
                <>
                  <Loader2 className="mr-2 h-4 w-4 animate-spin" />
                  Generating...
                </>
              ) : (
                'Generate with AI'
              )}
            </Button>
          </div>
          {message && (
            <div className="grid gap-2">
              <Label htmlFor="review-message">Personalized Message</Label>
              <div className="relative">
                <Textarea id="review-message" value={message} readOnly rows={4} />
                <Button variant="ghost" size="icon" className="absolute top-2 right-2 h-7 w-7" onClick={handleCopyToClipboard}>
                    <Copy className="h-4 w-4" />
                </Button>
              </div>
            </div>
          )}
        </div>
        <DialogFooter>
          <Button variant="secondary" onClick={() => onOpenChange(false)}>Close</Button>
        </DialogFooter>
      </DialogContent>
    </Dialog>
  );
}
