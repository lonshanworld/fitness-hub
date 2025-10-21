import { AppointmentCalendar } from '@/components/schedule/AppointmentCalendar';

export default function SchedulePage() {
  return (
    <div className="flex flex-col gap-8">
      <div>
        <h1 className="text-3xl font-bold font-headline">Appointments</h1>
        <p className="text-muted-foreground">
          Manage your training sessions and appointments
        </p>
      </div>
      <AppointmentCalendar />
    </div>
  );
}
