import { aiInsightStats } from "@/lib/ai-insights-data";
import { Card, CardHeader, CardTitle, CardContent, CardDescription } from "@/components/ui/card";
import { BusinessOverview } from "@/components/ai-insights/BusinessOverview";
import { ChurnPrediction } from "@/components/ai-insights/ChurnPrediction";
import { PersonalizedRecommendations } from "@/components/ai-insights/PersonalizedRecommendations";
import { PricingOptimization } from "@/components/ai-insights/PricingOptimization";
import { CapacityManagement } from "@/components/ai-insights/CapacityManagement";
import { CustomerServiceAI } from "@/components/ai-insights/CustomerServiceAI";
import { PaymentIntelligence } from "@/components/ai-insights/PaymentIntelligence";
import { RevenueForecasting } from "@/components/ai-insights/RevenueForecasting";
import { LifetimeValueAnalysis } from "@/components/ai-insights/LifetimeValueAnalysis";
import { ExecutiveSummary } from "@/components/ai-insights/ExecutiveSummary";

export default function AiInsightsPage() {
    return (
        <div className="flex flex-col gap-8">
            <div>
                <h1 className="text-3xl font-bold font-headline">AI BUSINESS INTELLIGENCE</h1>
                <p className="text-muted-foreground">
                    Comprehensive AI-powered analysis delivering actionable insights for strategic business decisions.
                </p>
            </div>

            <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
                {aiInsightStats.map((stat) => {
                    const Icon = stat.icon;
                    return (
                        <Card key={stat.name}>
                            <CardHeader className="flex flex-row items-center justify-between pb-2">
                                <CardTitle className="text-sm font-medium">{stat.name}</CardTitle>
                                <Icon className="w-4 h-4 text-muted-foreground" />
                            </CardHeader>
                            <CardContent>
                                <div className="text-2xl font-bold">{stat.value}</div>
                            </CardContent>
                        </Card>
                    );
                })}
            </div>

            <div className="space-y-8">
                <BusinessOverview />
                <ChurnPrediction />
                <PersonalizedRecommendations />
                <PricingOptimization />
                <CapacityManagement />
                <CustomerServiceAI />
                <PaymentIntelligence />
                <RevenueForecasting />
                <LifetimeValueAnalysis />
                <ExecutiveSummary />
            </div>

        </div>
    );
}
