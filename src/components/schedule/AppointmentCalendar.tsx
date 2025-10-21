'use client';

import * as React from 'react';
import { format } from 'date-fns';
import { Card, CardContent } from '@/components/ui/card';
import { Calendar } from '@/components/ui/calendar';
import { Button } from '@/components/ui/button';
import { AddAppointmentDialog } from './AddAppointmentDialog';
import { PlusCircle } from 'lucide-react';

export function AppointmentCalendar() {
  const [date, setDate] = React.useState<Date | undefined>(new Date());
  const [isDialogOpen, setDialogOpen] = React.useState(false);

  return (
    <>
      <div className="grid gap-8 md:grid-cols-3">
        <div>
          <Card>
            <CardContent className="p-0">
              <Calendar
                mode="single"
                selected={date}
                onSelect={setDate}
                className="p-3"
                classNames={{
                  day_selected: 'bg-primary text-primary-foreground hover:bg-primary hover:text-primary-foreground focus:bg-primary focus:text-primary-foreground',
                  day_today: 'bg-accent text-accent-foreground',
                }}
              />
            </CardContent>
          </Card>
        </div>
        <div className="md:col-span-2">
          <Card className="min-h-[380px]">
            <CardContent className="p-6">
              <div className="flex items-center justify-between mb-4">
                <div>
                  <h3 className="text-lg font-semibold">
                    {date ? format(date, 'MMMM d, yyyy') : 'No date selected'}
                  </h3>
                  <p className="text-muted-foreground">
                    No events scheduled for {date ? format(date, 'EEEE') : 'the selected date'}.
                  </p>
                </div>
                <Button onClick={() => setDialogOpen(true)}>
                  <PlusCircle className="mr-2" />
                  Add New Appointment
                </Button>
              </div>
              <div className="text-center text-muted-foreground py-10">
                <p>No events scheduled for this day.</p>
              </div>
            </CardContent>
          </Card>
        </div>
      </div>
      <AddAppointmentDialog
        isOpen={isDialogOpen}
        onOpenChange={setDialogOpen}
        selectedDate={date}
      />
    </>
  );
}
