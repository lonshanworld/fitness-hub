import { Card, CardContent, CardHeader, CardTitle, CardDescription } from "@/components/ui/card";
import { Avatar, AvatarFallback } from "@/components/ui/avatar";
import { churnPrediction } from "@/lib/ai-insights-data";
import { Progress } from "@/components/ui/progress";
import { AlertTriangle } from "lucide-react";

export function ChurnPrediction() {
    return (
         <Card>
            <CardHeader>
                <CardTitle>CHURN PREDICTION ANALYSIS</CardTitle>
                <CardDescription>AI-powered member retention analysis with predictive insights</CardDescription>
            </CardHeader>
            <CardContent className="space-y-6">
                <div className="grid grid-cols-1 md:grid-cols-3 gap-4 text-center">
                    <Card>
                        <CardHeader>
                            <CardTitle className="text-sm font-normal text-muted-foreground">Prediction Accuracy</CardTitle>
                        </CardHeader>
                        <CardContent>
                            <p className="text-3xl font-bold">{churnPrediction.accuracy}%</p>
                            <p className="text-xs text-muted-foreground">ML Model Performance</p>
                        </CardContent>
                    </Card>
                    <Card>
                        <CardHeader>
                            <CardTitle className="text-sm font-normal text-muted-foreground">High Risk Members</CardTitle>
                        </CardHeader>
                        <CardContent>
                            <p className="text-3xl font-bold">{churnPrediction.highRiskMembers}</p>
                            <p className="text-xs text-muted-foreground">Immediate Action Required</p>
                        </CardContent>
                    </Card>
                </div>
                <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">
                    <div className="lg:col-span-1 space-y-4">
                        <h3 className="font-semibold">Top Churn Predictors</h3>
                        {churnPrediction.predictors.map((predictor, index) => (
                            <div key={predictor.name}>
                                <div className="flex justify-between items-center mb-1">
                                    <p className="text-sm font-medium">#{index + 1} {predictor.name}</p>
                                    <p className="text-sm font-bold">{predictor.importance}%</p>
                                </div>
                                <Progress value={predictor.importance} />
                                <div className="flex justify-between text-xs text-muted-foreground mt-1">
                                    <span>Impact: {predictor.impact}</span>
                                    <span>Precise Value: {predictor.value}</span>
                                </div>
                            </div>
                        ))}
                         <p className="text-sm text-muted-foreground italic">
                            Insight: Focus on the top predictors to reduce churn risk. Plan management and login activity tracking are critical.
                        </p>
                    </div>
                    <div className="lg:col-span-2">
                        <h3 className="font-semibold">Top 5 Members at Risk</h3>
                        <p className="text-sm text-muted-foreground">Critical members requiring immediate attention to prevent churn</p>
                        <div className="mt-4 space-y-4">
                            {churnPrediction.top5RiskyMembers.map((member, index) => (
                                <Card key={member.id}>
                                    <CardContent className="flex items-center justify-between p-4">
                                        <div className="flex items-center gap-4">
                                            <span className="text-muted-foreground font-bold">#{index+1}</span>
                                            <Avatar>
                                                <AvatarFallback>{member.initials}</AvatarFallback>
                                            </Avatar>
                                            <div>
                                                <p className="font-semibold">{member.name}</p>
                                                <div className="flex items-center text-red-500 text-xs font-semibold">
                                                    <AlertTriangle className="w-4 h-4 mr-1" />
                                                    CRITICAL RISK <span className="text-muted-foreground ml-2">• Click for details</span>
                                                </div>
                                            </div>
                                        </div>
                                        <div className="text-right">
                                            <p className="text-2xl font-bold text-red-500">{member.churnRisk}%</p>
                                            <p className="text-xs text-muted-foreground">Churn Risk</p>
                                        </div>
                                    </CardContent>
                                </Card>
                            ))}
                        </div>
                    </div>
                </div>
                 <div className="bg-muted p-4 rounded-lg text-sm">
                    <h4 className="font-semibold">Immediate Actions:</h4>
                    <p>Contact these members personally, offer retention incentives, and review their engagement patterns.</p>
                </div>
            </CardContent>
        </Card>
    );
}