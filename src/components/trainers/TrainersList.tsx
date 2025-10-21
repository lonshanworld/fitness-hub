import { trainers } from '@/lib/data';
import { TrainerCard } from './TrainerCard';

export function TrainersList() {
    return (
        <div className="flex flex-col gap-4">
            {trainers.map((trainer) => (
                <TrainerCard key={trainer.id} trainer={trainer} />
            ))}
        </div>
    );
}
