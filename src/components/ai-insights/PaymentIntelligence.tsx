import { Card, CardContent, CardHeader, CardTitle, CardDescription } from "@/components/ui/card";
import { AlertTriangle, CheckCircle } from "lucide-react";

export function PaymentIntelligence() {
    return (
        <Card>
            <CardHeader>
                <CardTitle>PAYMENT INTELLIGENCE</CardTitle>
                <CardDescription>Predictive analytics for payment risk assessment and recovery strategies</CardDescription>
            </CardHeader>
            <CardContent className="grid grid-cols-1 md:grid-cols-2 gap-8">
                <div>
                    <h4 className="font-semibold mb-2">Payment Risk Distribution:</h4>
                    <div className="space-y-4">
                        <Card>
                            <CardContent className="p-4 flex items-center gap-4">
                                <AlertTriangle className="w-8 h-8 text-yellow-500" />
                                <div>
                                    <p className="font-semibold">Medium Risk</p>
                                    <p className="text-lg font-bold">79</p>
                                    <p className="text-xs text-muted-foreground">Members in this category</p>
                                </div>
                            </CardContent>
                        </Card>
                         <Card>
                            <CardContent className="p-4 flex items-center gap-4">
                                <AlertTriangle className="w-8 h-8 text-red-500" />
                                <div>
                                    <p className="font-semibold">High Risk</p>
                                    <p className="text-lg font-bold">18</p>
                                    <p className="text-xs text-muted-foreground">Members in this category</p>
                                </div>
                            </CardContent>
                        </Card>
                         <Card>
                            <CardContent className="p-4 flex items-center gap-4">
                                <CheckCircle className="w-8 h-8 text-green-500" />
                                <div>
                                    <p className="font-semibold">Low Risk</p>
                                    <p className="text-lg font-bold">4</p>
                                    <p className="text-xs text-muted-foreground">Members in this category</p>
                                </div>
                            </CardContent>
                        </Card>
                    </div>
                </div>
                 <div>
                    <h4 className="font-semibold mb-2">Payment Recovery Strategies:</h4>
                    <ul className="list-disc list-inside text-sm text-muted-foreground space-y-2">
                        <li><b>High Risk:</b> Send payment reminders 7 days before due date</li>
                        <li><b>Medium Risk:</b> Offer flexible payment plans or temporary discounts</li>
                        <li><b>Low Risk:</b> Standard payment processing</li>
                        <li><b>Failed Payments:</b> Automated retry with 3-day intervals</li>
                    </ul>
                </div>
            </CardContent>
        </Card>
    );
}
