import { CustomersTable } from '@/components/customers/CustomersTable';
import { Button } from '@/components/ui/button';
import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card';
import { Input } from '@/components/ui/input';
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from '@/components/ui/select';
import { PlusCircle, Search } from 'lucide-react';

const stats = [
    { name: 'Total Members', value: '157' },
    { name: 'Active Members', value: '81', change: '+0.0%' },
    { name: 'New Members', value: '0', footer: 'Last 30 days' },
    { name: 'Inactive Members', value: '76' },
    { name: 'Retention Rate', value: '52%' },
]

export default function CustomersPage() {
    return (
        <div className="flex flex-col gap-8">
            <div className="flex items-center justify-between">
                <div>
                    <h1 className="text-3xl font-bold font-headline">Customers</h1>
                    <p className="text-muted-foreground">
                        Jetts 24 Hour Fitness - Central Phuket
                    </p>
                </div>
                <Button>
                    <PlusCircle className="mr-2" />
                    Add Customer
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
                            {stat.change && <p className="text-xs text-green-500">{stat.change}</p>}
                            {stat.footer && <p className="text-xs text-muted-foreground">{stat.footer}</p>}
                        </CardContent>
                    </Card>
                ))}
            </div>
            
            <Card>
                <CardHeader>
                    <div className="flex flex-col md:flex-row items-center gap-4">
                        <div className="relative flex-1 w-full">
                            <Search className="absolute left-3 top-1/2 -translate-y-1/2 h-4 w-4 text-muted-foreground" />
                            <Input placeholder="Search clients..." className="pl-10 w-full" />
                        </div>
                        <Select>
                            <SelectTrigger className="w-full md:w-auto">
                                <SelectValue placeholder="All Status" />
                            </SelectTrigger>
                            <SelectContent>
                                <SelectItem value="all">All Status</SelectItem>
                                <SelectItem value="active">Active</SelectItem>
                                <SelectItem value="inactive">Inactive</SelectItem>
                            </SelectContent>
                        </Select>
                        <Select>
                            <SelectTrigger className="w-full md:w-auto">
                                <SelectValue placeholder="Select plans" />
                            </SelectTrigger>
                            <SelectContent>
                                <SelectItem value="all">All Plans</SelectItem>
                                <SelectItem value="1y">1 year contract</SelectItem>
                                <SelectItem value="6m">6 Months contract</SelectItem>
                                <SelectItem value="none">No Plan</SelectItem>
                            </SelectContent>
                        </Select>
                    </div>
                </CardHeader>
                <CardContent>
                    <CustomersTable />
                </CardContent>
            </Card>

        </div>
    );
}