import { Card, CardContent, CardHeader, CardTitle, CardDescription } from "@/components/ui/card";

export function PersonalizedRecommendations() {
    return (
        <Card>
            <CardHeader>
                <CardTitle>PERSONALIZED RECOMMENDATIONS</CardTitle>
                <CardDescription>AI-generated personalized strategies for member engagement</CardDescription>
            </CardHeader>
            <CardContent className="space-y-4">
                <div>
                    <h4 className="font-semibold">User Segments Identified:</h4>
                    <div className="grid grid-cols-2 md:grid-cols-4 gap-4 mt-2">
                        <Card>
                            <CardContent className="p-4">
                                <p className="font-bold text-lg">Budget Conscious</p>
                                <p className="text-xl">฿2,024</p>
                                <p className="text-xs text-muted-foreground">Average Plan: 1.3</p>
                            </CardContent>
                        </Card>
                        <Card>
                            <CardContent className="p-4">
                                <p className="font-bold text-lg">Premium Members</p>
                                <p className="text-xl">฿290,000</p>
                                <p className="text-xs text-muted-foreground">Average Plan: 1</p>
                            </CardContent>
                        </Card>
                        <Card>
                            <CardContent className="p-4">
                                <p className="font-bold text-lg">New Members</p>
                                <p className="text-xl">฿2,465</p>
                                <p className="text-xs text-muted-foreground">Average Plan: 3</p>
                            </CardContent>
                        </Card>
                        <Card>
                             <CardContent className="p-4">
                                <p className="font-bold text-lg">Long-term Loyal</p>
                                <p className="text-xl">฿24,689</p>
                                <p className="text-xs text-muted-foreground">Average Plan: 1.2</p>
                            </CardContent>
                        </Card>
                    </div>
                </div>
                <div>
                    <h4 className="font-semibold">Sample Recommendations:</h4>
                    <ul className="list-disc list-inside text-sm text-muted-foreground mt-2">
                        <li><b>Janyaporn & Kriengkrai:</b> Consider group classes, basic membership benefits</li>
                        <li><b>Sitthichai & Pongsakorn:</b> Orientation classes, beginner-friendly programs</li>
                        <li><b>Kamon:</b> Consider group classes, basic membership benefits</li>
                    </ul>
                </div>
            </CardContent>
        </Card>
    )
}
