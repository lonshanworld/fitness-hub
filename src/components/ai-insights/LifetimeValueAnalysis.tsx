import { Card, CardContent, CardHeader, CardTitle, CardDescription } from "@/components/ui/card";
import { Avatar, AvatarFallback } from "@/components/ui/avatar";

export function LifetimeValueAnalysis() {
    const clvByPlan = [
        { name: "No Plan", clv: 39885, monthlyAvg: 2216 },
        { name: "1 year contract", clv: 21704, monthlyAvg: 482 },
        { name: "6 Months contract", clv: 18364, monthlyAvg: 510 },
        { name: "3 Months contract", clv: 50101, monthlyAvg: 1856 },
        { name: "Monthly", clv: 46303, monthlyAvg: 2144 },
    ];
    
    const highValueMembers = [
        { initials: "NS", name: "Nattapong Srisawat", clv: 36607 },
        { initials: "WP", name: "Waranya Promphan", clv: 94925 },
        { initials: "CR", name: "Chaiyaporn Rattana", clv: 38256 },
        { initials: "SL", name: "Somchai Limthong", clv: 99279 },
        { initials: "NC", name: "Nattawut Chomchan", clv: 37180 },
    ]

    return (
        <Card>
            <CardHeader>
                <CardTitle>LIFETIME VALUE ANALYSIS</CardTitle>
                <CardDescription>Strategic member value assessment for premium engagement programs</CardDescription>
            </CardHeader>
            <CardContent className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
                <div>
                    <h4 className="font-semibold mb-2">CLV by Membership Plan:</h4>
                    <div className="space-y-2">
                        {clvByPlan.map(plan => (
                            <Card key={plan.name}>
                                <CardContent className="p-3">
                                    <p className="font-semibold">{plan.name}</p>
                                    <p className="text-xl font-bold">฿{plan.clv.toLocaleString()}</p>
                                    <p className="text-xs text-muted-foreground">฿{plan.monthlyAvg.toLocaleString()}/month average</p>
                                </CardContent>
                            </Card>
                        ))}
                    </div>
                </div>
                <div>
                    <h4 className="font-semibold mb-2">High-Value Members (35 members, ฿36,034+ CLV):</h4>
                     <div className="space-y-2">
                        {highValueMembers.map(member => (
                            <Card key={member.initials}>
                                <CardContent className="p-3 flex items-center justify-between">
                                    <div className="flex items-center gap-3">
                                        <Avatar>
                                            <AvatarFallback>{member.initials}</AvatarFallback>
                                        </Avatar>
                                        <div>
                                            <p className="font-semibold">{member.name}</p>
                                            <p className="text-xs text-muted-foreground">VIP Member • Premium Value</p>
                                        </div>
                                    </div>
                                    <p className="font-bold">฿{member.clv.toLocaleString()}</p>
                                </CardContent>
                            </Card>
                        ))}
                    </div>
                </div>
                 <div>
                    <h4 className="font-semibold mb-2">CLV-Based Strategies:</h4>
                    <ul className="list-disc list-inside text-sm text-muted-foreground space-y-2">
                        <li><b>High CLV (฿36,034+):</b> VIP treatment, exclusive classes, personal account manager</li>
                        <li><b>Medium CLV:</b> Loyalty rewards, upgrade incentives, referral bonuses</li>
                        <li><b>Low CLV:</b> Engagement programs, value demonstration, win-back campaigns</li>
                    </ul>
                </div>
            </CardContent>
        </Card>
    );
}
