'use client';

import {
  Dialog,
  DialogContent,
  DialogHeader,
  DialogTitle,
  DialogFooter,
} from '@/components/ui/dialog';
import { Button } from '@/components/ui/button';
import { Input } from '@/components/ui/input';
import { Label } from '@/components/ui/label';
import {
  Select,
  SelectContent,
  SelectItem,
  SelectTrigger,
  SelectValue,
} from '@/components/ui/select';
import { Textarea } from '@/components/ui/textarea';
import { Popover, PopoverContent, PopoverTrigger } from '@/components/ui/popover';
import { Calendar as CalendarIcon } from 'lucide-react';
import { Calendar } from '@/components/ui/calendar';
import { cn } from '@/lib/utils';
import { format } from 'date-fns';
import { useState } from 'react';
import { useToast } from '@/hooks/use-toast';
import { customers } from '@/lib/data';

type Props = {
  isOpen: boolean;
  onOpenChange: (isOpen: boolean) => void;
  selectedDate?: Date;
};

export function AddAppointmentDialog({ isOpen, onOpenChange, selectedDate }: Props) {
  const [startDate, setStartDate] = useState<Date | undefined>(selectedDate);
  const [endDate, setEndDate] = useState<Date | undefined>(selectedDate);
  const { toast } = useToast();

  const handleSubmit = () => {
    toast({
        title: 'Appointment Added',
        description: 'The new appointment has been added to the calendar.',
    });
    onOpenChange(false);
  }

  return (
    <Dialog open={isOpen} onOpenChange={onOpenChange}>
      <DialogContent className="sm:max-w-[480px]">
        <DialogHeader>
          <DialogTitle>Add New Appointment</DialogTitle>
        </DialogHeader>
        <div className="grid gap-4 py-4">
          <div className="space-y-2">
            <Label htmlFor="event-name">Event Name</Label>
            <Input id="event-name" placeholder="Enter event name" />
          </div>
          <div className="space-y-2">
            <Label htmlFor="session-type">Session Type</Label>
            <Select>
              <SelectTrigger id="session-type">
                <SelectValue placeholder="Consultation" />
              </SelectTrigger>
              <SelectContent>
                <SelectItem value="consultation">Consultation</SelectItem>
                <SelectItem value="personal-training">Personal Training</SelectItem>
                <SelectItem value="group-class">Group Class</SelectItem>
              </SelectContent>
            </Select>
          </div>
          <div className="space-y-2">
            <Label htmlFor="user-name">User Name</Label>
            <Select>
              <SelectTrigger id="user-name">
                <SelectValue placeholder="Select user" />
              </SelectTrigger>
              <SelectContent>
                {customers.map((customer) => (
                  <SelectItem key={customer.id} value={customer.name}>
                    {customer.name}
                  </SelectItem>
                ))}
              </SelectContent>
            </Select>
          </div>
          <div className="space-y-2">
            <Label htmlFor="location">Location</Label>
            <Input id="location" placeholder="Enter location" />
          </div>
          <div className="space-y-2">
            <Label htmlFor="description">Description</Label>
            <Textarea id="description" placeholder="Enter description" />
          </div>
          <div className="grid grid-cols-2 gap-4">
            <div className="space-y-2">
                <Label>Start Date</Label>
                <div className="flex gap-2">
                    <Popover>
                        <PopoverTrigger asChild>
                        <Button
                            variant={'outline'}
                            className={cn(
                            'w-[120px] justify-start text-left font-normal',
                            !startDate && 'text-muted-foreground'
                            )}
                        >
                            <CalendarIcon className="mr-2 h-4 w-4" />
                            {startDate ? format(startDate, 'MM/dd/yyyy') : <span>Pick a date</span>}
                        </Button>
                        </PopoverTrigger>
                        <PopoverContent className="w-auto p-0">
                        <Calendar mode="single" selected={startDate} onSelect={setStartDate} initialFocus />
                        </PopoverContent>
                    </Popover>
                    <Input type="time" className="w-[100px]" defaultValue="18:44" />
                </div>
            </div>
            <div className="space-y-2">
                <Label>End Date</Label>
                 <div className="flex gap-2">
                    <Popover>
                        <PopoverTrigger asChild>
                        <Button
                            variant={'outline'}
                            className={cn(
                            'w-[120px] justify-start text-left font-normal',
                            !endDate && 'text-muted-foreground'
                            )}
                        >
                            <CalendarIcon className="mr-2 h-4 w-4" />
                            {endDate ? format(endDate, 'MM/dd/yyyy') : <span>Pick a date</span>}
                        </Button>
                        </PopoverTrigger>
                        <PopoverContent className="w-auto p-0">
                        <Calendar mode="single" selected={endDate} onSelect={setEndDate} initialFocus />
                        </PopoverContent>
                    </Popover>
                    <Input type="time" className="w-[100px]" defaultValue="18:44" />
                </div>
            </div>
          </div>
           <div className="space-y-2">
            <Label htmlFor="branches">Branches</Label>
            <Select>
              <SelectTrigger id="branches">
                <SelectValue placeholder="Select branches" />
              </SelectTrigger>
              <SelectContent>
                <SelectItem value="central-phuket">Jetts 24 Hour Fitness - Central Phuket</SelectItem>
              </SelectContent>
            </Select>
          </div>
        </div>
        <DialogFooter>
          <Button variant="outline" onClick={() => onOpenChange(false)}>Cancel</Button>
          <Button onClick={handleSubmit}>Add Appointment</Button>
        </DialogFooter>
      </DialogContent>
    </Dialog>
  );
}
