import { Card, CardContent, CardHeader, CardTitle, CardDescription } from "@/components/ui/card";
import { TrendingUp, TrendingDown, Rocket } from "lucide-react";

export function RevenueForecasting() {
    const monthlyPerformance = [
        { date: "2025-02", income: 70900, expenses: 0, net: 70900, icon: TrendingUp },
        { date: "2025-03", income: 84200, expenses: 0, net: 84200, icon: TrendingUp },
        { date: "2025-04", income: 224000, expenses: 123800, net: 100200, icon: TrendingUp },
        { date: "2025-05", income: 222900, expenses: 258400, net: -35500, icon: TrendingDown },
        { date: "2025-06", income: 168645, expenses: 6800, net: 161845, icon: TrendingUp },
    ];

    const forecast = [
        { label: "Month +1", value: 248022 },
        { label: "Month +2", value: 364758 },
        { label: "Month +3", value: 536440 },
    ];
    
    const revenueByCategory = [
        { name: "Memberships", value: 643900, percentage: 77.7 },
        { name: "Personal Training", value: 71100, percentage: 8.6 },
        { name: "Group Classes", value: 53300, percentage: 6.4 },
        { name: "Supplements", value: 20600, percentage: 2.5 },
        { name: "Other", value: 18500, percentage: 2.2 },
    ]

    return (
        <Card>
            <CardHeader>
                <CardTitle>REVENUE FORECASTING</CardTitle>
                <CardDescription>Predictive revenue modeling with 47.1% monthly growth trajectory</CardDescription>
            </CardHeader>
            <CardContent className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
                <div>
                    <h4 className="font-semibold mb-2">Recent Monthly Performance:</h4>
                    <div className="space-y-2">
                        {monthlyPerformance.map(item => {
                            const Icon = item.icon;
                            return (
                                <Card key={item.date}>
                                    <CardContent className="p-3 flex items-center justify-between">
                                        <div className="flex items-center gap-3">
                                            <Icon className={`w-6 h-6 ${item.net > 0 ? 'text-green-500' : 'text-red-500'}`} />
                                            <div>
                                                <p className="font-semibold">{item.date}</p>
                                                <p className="text-xs text-muted-foreground">Income: ฿{item.income.toLocaleString()}</p>
                                                <p className="text-xs text-muted-foreground">Expenses: ฿{item.expenses.toLocaleString()}</p>
                                            </div>
                                        </div>
                                        <p className={`font-bold ${item.net > 0 ? 'text-green-500' : 'text-red-500'}`}>฿{item.net.toLocaleString()}</p>
                                    </CardContent>
                                </Card>
                            )
                        })}
                    </div>
                </div>
                <div>
                    <h4 className="font-semibold mb-2">Revenue Forecast (47.1% monthly growth):</h4>
                    <div className="space-y-2">
                        {forecast.map(item => (
                            <Card key={item.label}>
                                <CardContent className="p-3 flex items-center gap-3">
                                    <Rocket className="w-6 h-6 text-primary" />
                                    <div>
                                        <p className="font-semibold">{item.label}</p>
                                        <p className="text-xs text-muted-foreground">Projected Revenue</p>
                                    </div>
                                    <p className="font-bold ml-auto">฿{item.value.toLocaleString()}</p>
                                </CardContent>
                            </Card>
                        ))}
                    </div>
                </div>
                <div>
                    <h4 className="font-semibold mb-2">Revenue by Category:</h4>
                     <ul className="space-y-2">
                        {revenueByCategory.map(item => (
                            <li key={item.name} className="flex justify-between items-center text-sm">
                                <span>{item.name}</span>
                                <span className="font-semibold">฿{item.value.toLocaleString()} ({item.percentage}%)</span>
                            </li>
                        ))}
                    </ul>
                </div>
            </CardContent>
        </Card>
    );
}
