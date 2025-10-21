import { Card, CardContent, CardHeader, CardTitle, CardDescription } from "@/components/ui/card";

export function CapacityManagement() {
    return (
        <Card>
            <CardHeader>
                <CardTitle>CAPACITY MANAGEMENT</CardTitle>
                <CardDescription>Optimize resource allocation and facility utilization patterns</CardDescription>
            </CardHeader>
            <CardContent className="grid grid-cols-1 md:grid-cols-3 gap-8">
                <div className="space-y-4">
                    <Card>
                        <CardContent className="p-4">
                            <p className="text-sm text-muted-foreground">Peak Hour</p>
                            <p className="text-2xl font-bold">17:00</p>
                            <p className="text-xs text-muted-foreground">5 bookings</p>
                        </CardContent>
                    </Card>
                    <Card>
                        <CardContent className="p-4">
                            <p className="text-sm text-muted-foreground">Peak Day</p>
                            <p className="text-2xl font-bold">Saturday</p>
                            <p className="text-xs text-muted-foreground">3 bookings</p>
                        </CardContent>
                    </Card>
                </div>
                <div className="md:col-span-2">
                    <h4 className="font-semibold">Resource Optimization:</h4>
                    <ul className="list-disc list-inside text-sm text-muted-foreground mt-2 space-y-2">
                        <li><b>Equipment Optimization:</b> Add cardio equipment during peak hours (6-8 PM)</li>
                        <li><b>Maintenance Schedule:</b> Schedule equipment maintenance during low-utilization periods</li>
                        <li><b>Staffing:</b> Consider additional trainers for weekend morning slots</li>
                        <li><b>Class Management:</b> Implement class size limits to manage capacity</li>
                    </ul>
                </div>
            </CardContent>
        </Card>
    );
}
