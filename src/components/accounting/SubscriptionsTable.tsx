import {
    Table,
    TableBody,
    TableCell,
    TableHead,
    TableHeader,
    TableRow,
} from '@/components/ui/table';
import { Card, CardContent, CardHeader, CardTitle, CardFooter } from '@/components/ui/card';
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from '@/components/ui/select';
import { Button } from '../ui/button';
import { subscriptions } from '@/lib/accounting-data';
import { Pagination, PaginationContent, PaginationEllipsis, PaginationItem, PaginationLink, PaginationNext, PaginationPrevious } from '../ui/pagination';

export function SubscriptionsTable() {
    const totalMonthlyRevenue = subscriptions.reduce((acc, sub) => acc + sub.amount, 0);

    return (
        <Card>
            <CardHeader className="flex flex-row items-center justify-between">
                <CardTitle>Monthly Subscriptions</CardTitle>
                <div className='flex gap-2'>
                    <Select defaultValue="all-months">
                        <SelectTrigger className="w-[180px]">
                            <SelectValue placeholder="All Months" />
                        </SelectTrigger>
                        <SelectContent>
                            <SelectItem value="all-months">All Months</SelectItem>
                        </SelectContent>
                    </Select>
                    <Select defaultValue="most-recent">
                        <SelectTrigger className="w-[180px]">
                            <SelectValue placeholder="Most Recent" />
                        </SelectTrigger>
                        <SelectContent>
                            <SelectItem value="most-recent">Most Recent</SelectItem>
                        </SelectContent>
                    </Select>
                </div>
            </CardHeader>
            <CardContent>
                <Table>
                    <TableHeader>
                        <TableRow>
                            <TableHead>Billing Date</TableHead>
                            <TableHead>Plan</TableHead>
                            <TableHead>Started On</TableHead>
                            <TableHead>Description</TableHead>
                            <TableHead className="text-right">Amount</TableHead>
                        </TableRow>
                    </TableHeader>
                    <TableBody>
                        {subscriptions.map((sub) => (
                            <TableRow key={sub.id}>
                                <TableCell>{sub.billingDate}</TableCell>
                                <TableCell>{sub.plan}</TableCell>
                                <TableCell>{sub.startedOn}</TableCell>
                                <TableCell>{sub.description}</TableCell>
                                <TableCell className="text-right">฿{sub.amount.toLocaleString()}</TableCell>
                            </TableRow>
                        ))}
                    </TableBody>
                </Table>
            </CardContent>
            <CardFooter className="flex flex-col items-start gap-4 pt-6">
                <div className="flex justify-between w-full font-semibold">
                    <span>Total Monthly Revenue</span>
                    <span>฿{totalMonthlyRevenue.toLocaleString()}</span>
                </div>
                <div className="flex justify-between w-full items-center">
                    <p className="text-sm text-muted-foreground">Showing 1 to 10 of 118 subscriptions</p>
                    <Pagination>
                        <PaginationContent>
                            <PaginationItem>
                                <PaginationPrevious href="#" />
                            </PaginationItem>
                            <PaginationItem><PaginationLink href="#">1</PaginationLink></PaginationItem>
                            <PaginationItem><PaginationLink href="#" isActive>2</PaginationLink></PaginationItem>
                            <PaginationItem><PaginationEllipsis /></PaginationItem>
                            <PaginationItem><PaginationLink href="#">12</PaginationLink></PaginationItem>
                            <PaginationItem>
                                <PaginationNext href="#" />
                            </PaginationItem>
                        </PaginationContent>
                    </Pagination>
                </div>
            </CardFooter>
        </Card>
    );
}
