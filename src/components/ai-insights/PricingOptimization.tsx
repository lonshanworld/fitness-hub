import { Card, CardContent, CardHeader, CardTitle, CardDescription } from "@/components/ui/card";
import { Table, TableBody, TableCell, TableHead, TableHeader, TableRow } from "@/components/ui/table";
import { planPerformance } from "@/lib/ai-insights-data";

export function PricingOptimization() {
    return (
        <Card>
            <CardHeader>
                <CardTitle>PRICING OPTIMIZATION</CardTitle>
                <CardDescription>Dynamic pricing strategies based on market analysis and member behavior</CardDescription>
            </CardHeader>
            <CardContent className="grid grid-cols-1 md:grid-cols-3 gap-8">
                <div className="md:col-span-1 space-y-4">
                    <Card>
                        <CardHeader>
                            <CardTitle className="text-sm font-medium">Current Average</CardTitle>
                        </CardHeader>
                        <CardContent>
                            <p className="text-2xl font-bold">฿1,620</p>
                            <p className="text-xs text-muted-foreground">Market Standard</p>
                        </CardContent>
                    </Card>
                    <Card className="border-primary">
                        <CardHeader>
                            <CardTitle className="text-sm font-medium">AI Optimal Price</CardTitle>
                        </CardHeader>
                        <CardContent>
                            <p className="text-2xl font-bold">฿1,100</p>
                            <p className="text-xs text-muted-foreground">Recommended</p>
                        </CardContent>
                    </Card>
                     <Card>
                        <CardHeader>
                            <CardTitle className="text-sm font-medium">Potential Impact</CardTitle>
                        </CardHeader>
                        <CardContent>
                            <p className="text-2xl font-bold text-red-500">-79.3%</p>
                            <p className="text-xs text-muted-foreground">Revenue Change</p>
                        </CardContent>
                    </Card>
                </div>
                <div className="md:col-span-2">
                    <h4 className="font-semibold mb-2">Plan Performance:</h4>
                    <Table>
                        <TableHeader>
                            <TableRow>
                                <TableHead>Plan</TableHead>
                                <TableHead>Members</TableHead>
                                <TableHead className="text-right">Retention</TableHead>
                            </TableRow>
                        </TableHeader>
                        <TableBody>
                            {planPerformance.map((plan) => (
                                <TableRow key={plan.name}>
                                    <TableCell className="font-medium">{plan.name}</TableCell>
                                    <TableCell>{plan.members} members</TableCell>
                                    <TableCell className="text-right">{plan.retention}% retention</TableCell>
                                </TableRow>
                            ))}
                        </TableBody>
                    </Table>
                    <div className="mt-4">
                        <h4 className="font-semibold mb-2">Seasonal Pricing Strategy:</h4>
                        <ul className="list-disc list-inside text-sm text-muted-foreground space-y-1">
                            <li><b>New Year (Jan-Feb):</b> 15% discount to attract resolutions</li>
                            <li><b>Summer prep (Mar-May):</b> Premium pricing for beach body programs</li>
                            <li><b>Low season (Jun-Aug):</b> 10% discount to maintain membership</li>
                            <li><b>Back-to-routine (Sep-Dec):</b> Standard pricing with family packages</li>
                        </ul>
                    </div>
                </div>
            </CardContent>
        </Card>
    );
}
