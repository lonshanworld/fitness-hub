import { AppointmentScheduler } from '@/components/schedule/AppointmentScheduler';

export default function SchedulePage() {
  return (
    <div className="flex flex-col gap-8">
      <div>
        <h1 className="text-3xl font-bold font-headline">Appointment Scheduling</h1>
        <p className="text-muted-foreground">
          Schedule and manage appointments with customers and trainers.
        </p>
      </div>
      <AppointmentScheduler />
    </div>
  );
}
