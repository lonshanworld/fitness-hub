import {
  Table,
  TableBody,
  TableCell,
  TableHead,
  TableHeader,
  TableRow,
} from '@/components/ui/table';
import { appointments } from '@/lib/data';
import { format } from 'date-fns';

export function UpcomingAppointments() {
  return (
    <Table>
      <TableHeader>
        <TableRow>
          <TableHead>Customer</TableHead>
          <TableHead>Service</TableHead>
          <TableHead>Trainer</TableHead>
          <TableHead>Date & Time</TableHead>
        </TableRow>
      </TableHeader>
      <TableBody>
        {appointments.map((appointment) => (
          <TableRow key={appointment.id}>
            <TableCell>
              <div className="font-medium">{appointment.customerName}</div>
            </TableCell>
            <TableCell>{appointment.service}</TableCell>
            <TableCell>{appointment.trainerName}</TableCell>
            <TableCell>{format(appointment.date, 'PPP p')}</TableCell>
          </TableRow>
        ))}
      </TableBody>
    </Table>
  );
}
