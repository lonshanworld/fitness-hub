import { Card, CardContent, CardHeader, CardTitle, CardFooter } from "@/components/ui/card";
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from "@/components/ui/select";
import { Separator } from "@/components/ui/separator";
import { profitAndLoss } from "@/lib/accounting-data";
import { Table, TableBody, TableCell, TableHead, TableHeader, TableRow } from "@/components/ui/table";

export function ProfitAndLoss() {
    return (
        <Card>
            <CardHeader className="flex flex-row items-center justify-between">
                <CardTitle>Profit & Loss Statement</CardTitle>
                <Select defaultValue="all-months">
                    <SelectTrigger className="w-[180px]">
                        <SelectValue placeholder="All Months" />
                    </SelectTrigger>
                    <SelectContent>
                        <SelectItem value="all-months">All Months</SelectItem>
                    </SelectContent>
                </Select>
            </CardHeader>
            <CardContent>
                <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
                    <div>
                        <div className="flex justify-between items-baseline mb-2">
                            <h3 className="font-semibold">Income</h3>
                            <p className="text-xl font-bold">฿{profitAndLoss.income.total.toLocaleString()}</p>
                        </div>
                        <Table>
                            <TableHeader>
                                <TableRow>
                                    <TableHead>Category</TableHead>
                                    <TableHead className="text-right">Amount</TableHead>
                                    <TableHead className="text-right">%</TableHead>
                                </TableRow>
                            </TableHeader>
                            <TableBody>
                                {profitAndLoss.income.categories.map((item) => (
                                    <TableRow key={item.name}>
                                        <TableCell>{item.name}</TableCell>
                                        <TableCell className="text-right">฿{item.amount.toLocaleString()}</TableCell>
                                        <TableCell className="text-right">{item.percentage}%</TableCell>
                                    </TableRow>
                                ))}
                            </TableBody>
                        </Table>
                    </div>
                    <div>
                        <div className="flex justify-between items-baseline mb-2">
                            <h3 className="font-semibold">Outcome</h3>
                             <p className="text-xl font-bold">฿{profitAndLoss.outcome.total.toLocaleString()}</p>
                        </div>
                        <Table>
                            <TableHeader>
                                <TableRow>
                                    <TableHead>Category</TableHead>
                                    <TableHead className="text-right">Amount</TableHead>
                                    <TableHead className="text-right">%</TableHead>
                                </TableRow>
                            </TableHeader>
                            <TableBody>
                                {profitAndLoss.outcome.categories.map((item) => (
                                    <TableRow key={item.name}>
                                        <TableCell>{item.name}</TableCell>
                                        <TableCell className="text-right">฿{item.amount.toLocaleString()}</TableCell>
                                        <TableCell className="text-right">{item.percentage}%</TableCell>
                                    </TableRow>
                                ))}
                            </TableBody>
                        </Table>
                    </div>
                </div>
            </CardContent>
            <CardFooter className="flex flex-col items-start gap-4 pt-6">
                <Separator />
                <div className="flex justify-between w-full">
                    <span className="font-semibold">Net Profit/Loss</span>
                    <span className="font-bold text-lg">฿{profitAndLoss.netProfit.toLocaleString()}</span>
                </div>
                <div className="flex justify-between w-full">
                    <span className="font-semibold">Profit Margin</span>
                    <span className="font-bold text-lg">{profitAndLoss.profitMargin}%</span>
                </div>
            </CardFooter>
        </Card>
    )
}
