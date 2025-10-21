import { Card, CardContent, CardHeader, CardTitle, CardDescription } from "@/components/ui/card";
import { analyticsStats } from "@/lib/analytics-data";

export function AnalyticsStats() {
    return (
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-5 gap-4">
            {analyticsStats.map((stat) => (
                <Card key={stat.name}>
                    <CardHeader className="pb-2">
                        <CardDescription className="flex items-center justify-between">
                            <span>{stat.name}</span>
                            <stat.icon className="w-4 h-4 text-muted-foreground" />
                        </CardDescription>
                        <CardTitle className="text-2xl font-bold">{stat.value}</CardTitle>
                    </CardHeader>
                    <CardContent>
                        <p className="text-xs text-muted-foreground">{stat.change}</p>
                    </CardContent>
                </Card>
            ))}
        </div>
    )
}
