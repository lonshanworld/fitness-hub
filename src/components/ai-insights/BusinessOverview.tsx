import { Card, CardContent, CardHeader, CardTitle, CardDescription } from "@/components/ui/card";
import { businessOverview } from "@/lib/ai-insights-data";

export function BusinessOverview() {
    return (
        <Card>
            <CardHeader>
                <CardTitle>BUSINESS OVERVIEW</CardTitle>
                <CardDescription>Click to navigate to detailed dashboard • Real-time business metrics</CardDescription>
            </CardHeader>
            <CardContent className="grid grid-cols-1 md:grid-cols-4 gap-4">
                <Card>
                    <CardHeader>
                        <CardTitle className="text-sm font-medium">Total Members</CardTitle>
                    </CardHeader>
                    <CardContent>
                        <p className="text-2xl font-bold">{businessOverview.totalMembers}</p>
                    </CardContent>
                </Card>
                <Card>
                     <CardHeader>
                        <CardTitle className="text-sm font-medium">Active Members</CardTitle>
                    </CardHeader>
                    <CardContent>
                        <p className="text-2xl font-bold">{businessOverview.activeMembers}</p>
                        <p className="text-xs text-muted-foreground">({businessOverview.activeRate}% active rate)</p>
                    </CardContent>
                </Card>
                <Card>
                     <CardHeader>
                        <CardTitle className="text-sm font-medium">Total Revenue</CardTitle>
                    </CardHeader>
                    <CardContent>
                        <p className="text-2xl font-bold">฿{businessOverview.totalRevenue.toLocaleString()}</p>
                    </CardContent>
                </Card>
                <Card>
                     <CardHeader>
                        <CardTitle className="text-sm font-medium">Net Profit</CardTitle>
                    </CardHeader>
                    <CardContent>
                        <p className="text-2xl font-bold">฿{businessOverview.netProfit.toLocaleString()}</p>
                         <p className="text-xs text-muted-foreground">{businessOverview.profitMargin}% profit margin</p>
                    </CardContent>
                </Card>
            </CardContent>
        </Card>
    );
}
