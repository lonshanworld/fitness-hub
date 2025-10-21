'use client';

import { Card, CardContent, CardHeader, CardTitle, CardDescription } from "@/components/ui/card";
import { salesDistribution } from "@/lib/analytics-data";
import { PieChart, Pie, Cell, ResponsiveContainer, Tooltip } from "recharts";
import { ChartConfig, ChartContainer } from "@/components/ui/chart";

const chartConfig = {
    other: { label: 'Other', color: 'hsl(var(--chart-1))' },
    social: { label: 'Social Media', color: 'hsl(var(--chart-2))' },
    referral: { label: 'Referral', color: 'hsl(var(--chart-3))' },
    mail: { label: 'Mail Referral', color: 'hsl(var(--chart-4))' },
} satisfies ChartConfig;


export function SalesDistribution() {
    return (
        <Card>
            <CardHeader>
                <CardTitle>Sales Distribution</CardTitle>
                <CardDescription>By source and category | THB</CardDescription>
            </CardHeader>
            <CardContent>
                <div className="grid grid-cols-1 md:grid-cols-2 gap-8 items-center">
                    <ChartContainer config={chartConfig} className="h-[250px]">
                        <ResponsiveContainer width="100%" height="100%">
                            <PieChart>
                                <Pie
                                    data={salesDistribution}
                                    dataKey="amount"
                                    nameKey="name"
                                    innerRadius={60}
                                    strokeWidth={5}
                                >
                                     {salesDistribution.map((entry) => (
                                        <Cell key={entry.name} fill={entry.fill} />
                                    ))}
                                </Pie>
                                <Tooltip
                                    cursor={false}
                                    content={({ active, payload }) => {
                                        if (active && payload && payload.length) {
                                            const data = payload[0].payload;
                                            return (
                                                <div className="rounded-lg border bg-background p-2 shadow-sm min-w-[150px]">
                                                    <div className="flex justify-between">
                                                        <span className="text-muted-foreground">{data.name}</span>
                                                        <span>฿{data.amount.toLocaleString()}</span>
                                                    </div>
                                                    <div className="flex justify-between text-xs">
                                                        <span className="text-muted-foreground">Percentage</span>
                                                        <span>{data.percentage}%</span>
                                                    </div>
                                                </div>
                                            )
                                        }
                                        return null;
                                    }}
                                />
                            </PieChart>
                        </ResponsiveContainer>
                    </ChartContainer>
                    <div className="space-y-2">
                        {salesDistribution.map((item) => (
                            <div key={item.name} className="flex items-center justify-between">
                                <div className="flex items-center gap-2">
                                    <span className="h-3 w-3 rounded-full" style={{ backgroundColor: item.fill }} />
                                    <span>{item.name}</span>
                                </div>
                                <span className="font-semibold">฿{item.amount.toLocaleString()}</span>
                            </div>
                        ))}
                    </div>
                </div>
            </CardContent>
        </Card>
    )
}
