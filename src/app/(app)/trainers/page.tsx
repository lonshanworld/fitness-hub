import { TrainerCard } from '@/components/trainers/TrainerCard';
import { trainers } from '@/lib/data';

export default function TrainersPage() {
    return (
        <div className="flex flex-col gap-8">
            <div>
                <h1 className="text-3xl font-bold font-headline">Our Trainers</h1>
                <p className="text-muted-foreground">
                    Meet our team of expert fitness professionals.
                </p>
            </div>
            <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-6">
                {trainers.map((trainer) => (
                    <TrainerCard key={trainer.id} trainer={trainer} />
                ))}
            </div>
        </div>
    );
}
