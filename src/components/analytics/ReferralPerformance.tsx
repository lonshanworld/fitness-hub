import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";

export function ReferralPerformance() {
    return (
        <Card>
            <CardHeader>
                <CardTitle>Referral Performance Breakdown</CardTitle>
            </CardHeader>
            <CardContent className="space-y-6">
                <div className="flex items-center justify-between p-4 bg-muted rounded-lg">
                    <div>
                        <p className="text-4xl font-bold">0</p>
                        <p className="text-sm text-muted-foreground">Total referrals submitted this month</p>
                    </div>
                    <div>
                        <p className="text-4xl font-bold">0%</p>
                        <p className="text-sm text-muted-foreground">Converted into paid memberships</p>
                    </div>
                </div>

                <div>
                    <h4 className="font-semibold mb-2">Top Referral Sources</h4>
                    <div className="text-center text-muted-foreground py-6 border rounded-lg">
                        <p>No referral sources this month</p>
                    </div>
                </div>
            </CardContent>
        </Card>
    );
}
