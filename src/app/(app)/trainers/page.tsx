import { TrainersList } from '@/components/trainers/TrainersList';
import { Button } from '@/components/ui/button';
import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card';
import { Input } from '@/components/ui/input';
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from '@/components/ui/select';
import { PlusCircle, Search } from 'lucide-react';

const stats = [
    { name: 'Total Trainers', value: '8', footer: 'All branches' },
    { name: 'Total Appointments', value: '98', footer: 'This month' },
    { name: 'Revenue Generated', value: '฿0', footer: 'This month' },
    { name: 'Total Salaries', value: '฿70,000', footer: 'Monthly cost' },
    { name: 'Results', value: '฿-70,000', footer: 'Loss' },
]

export default function TrainersPage() {
    return (
        <div className="flex flex-col gap-8">
            <div className="flex items-center justify-between">
                <div>
                    <h1 className="text-3xl font-bold font-headline">Trainers</h1>
                    <p className="text-muted-foreground">
                        Manage your gym trainers
                    </p>
                </div>
                <Button>
                    <PlusCircle className="mr-2" />
                    Add New Trainer
                </Button>
            </div>
            
            <div className="grid grid-cols-2 md:grid-cols-3 lg:grid-cols-5 gap-4">
                {stats.map((stat) => (
                    <Card key={stat.name}>
                        <CardHeader className="pb-2">
                            <CardTitle className="text-sm font-medium">{stat.name}</CardTitle>
                        </CardHeader>
                        <CardContent>
                            <div className="text-2xl font-bold">{stat.value}</div>
                            {stat.footer && <p className="text-xs text-muted-foreground">{stat.footer}</p>}
                        </CardContent>
                    </Card>
                ))}
            </div>

            <div className="flex flex-col md:flex-row items-center gap-4">
                <div className="relative flex-1 w-full">
                    <Search className="absolute left-3 top-1/2 -translate-y-1/2 h-4 w-4 text-muted-foreground" />
                    <Input placeholder="Search trainers..." className="pl-10 w-full" />
                </div>
                <Select>
                    <SelectTrigger className="w-full md:w-[180px]">
                        <SelectValue placeholder="Sort By" />
                    </SelectTrigger>
                    <SelectContent>
                        <SelectItem value="name-asc">Name (A-Z)</SelectItem>
                        <SelectItem value="name-desc">Name (Z-A)</SelectItem>
                        <SelectItem value="appointments-desc">Appointments (High to Low)</SelectItem>
                        <SelectItem value="revenue-desc">Revenue (High to Low)</SelectItem>
                    </SelectContent>
                </Select>
            </div>

            <TrainersList />

        </div>
    );
}
