import { Card, CardContent, CardHeader, CardTitle, CardDescription } from "@/components/ui/card";
import { AlertTriangle, Home, TrendingUp, Smile } from "lucide-react";

export function ExecutiveSummary() {
    const keyInsights = [
        { text: "High Churn Risk", description: "101 members at critical churn risk requiring immediate personal intervention and retention strategies", icon: AlertTriangle, color: "text-red-500" },
        { text: "Capacity Optimization", description: "Peak capacity utilization at 17:00 and weekends indicates strong demand for facility expansion", icon: Home, color: "text-blue-500" },
        { text: "Revenue Growth", description: "47.1% monthly growth trajectory with significant upselling opportunities in premium membership tiers", icon: TrendingUp, color: "text-green-500" },
        { text: "Member Experience", description: "Mixed sentiment analysis reveals opportunities for enhanced customer service and satisfaction programs", icon: Smile, color: "text-yellow-500" },
    ];
    
    const strategicActions = [
        "Launch immediate retention campaign for 101 high-risk members",
        "Implement dynamic pricing strategy for peak hours (17:00)",
        "Deploy AI-powered personalized workout recommendations",
        "Expand weekend capacity and hire additional weekend staff",
        "Enhance automated customer service with sentiment analysis",
        "Create VIP program for ฿36,034+ CLV members (35 members)",
    ];

    return (
        <Card>
            <CardHeader>
                <CardTitle>EXECUTIVE SUMMARY</CardTitle>
                <CardDescription>Strategic insights and actionable recommendations for optimal business performance</CardDescription>
            </CardHeader>
            <CardContent className="grid grid-cols-1 md:grid-cols-3 gap-8">
                <div className="md:col-span-1">
                    <h4 className="font-semibold mb-2">KEY INSIGHTS</h4>
                    <div className="space-y-4">
                        {keyInsights.map(insight => {
                            const Icon = insight.icon;
                            return (
                                <div key={insight.text} className="flex gap-4">
                                    <Icon className={`w-8 h-8 flex-shrink-0 mt-1 ${insight.color}`} />
                                    <div>
                                        <p className="font-bold">{insight.text}</p>
                                        <p className="text-sm text-muted-foreground">{insight.description}</p>
                                    </div>
                                </div>
                            )
                        })}
                    </div>
                </div>
                <div className="md:col-span-2 space-y-6">
                    <div>
                        <h4 className="font-semibold mb-2">STRATEGIC ACTIONS</h4>
                        <ol className="list-decimal list-inside space-y-2 text-sm">
                            {strategicActions.map((action, index) => (
                                <li key={index}>{action}</li>
                            ))}
                        </ol>
                    </div>
                    <div>
                        <h4 className="font-semibold mb-2">IMPLEMENTATION ROADMAP</h4>
                         <ul className="list-disc list-inside space-y-1 text-sm text-muted-foreground">
                            <li>📅 Weekly churn prediction model updates</li>
                            <li>💰 Monthly pricing optimization reviews</li>
                            <li>📊 Quarterly CLV analysis and strategy adjustment</li>
                            <li>⏱️ Real-time capacity monitoring implementation</li>
                        </ul>
                    </div>
                </div>
            </CardContent>
        </Card>
    );
}
