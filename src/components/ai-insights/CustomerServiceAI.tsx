import { Card, CardContent, CardHeader, CardTitle, CardDescription } from "@/components/ui/card";
import { customerSentiments } from "@/lib/ai-insights-data";
import { cn } from "@/lib/utils";

const sentimentColors = {
    ERROR: 'text-yellow-500',
    NEUTRAL: 'text-gray-500',
    NEGATIVE: 'text-red-500',
    POSITIVE: 'text-green-500',
    MIXED: 'text-blue-500',
}

export function CustomerServiceAI() {
    return (
        <Card>
            <CardHeader>
                <CardTitle>CUSTOMER SERVICE AI</CardTitle>
                <CardDescription>Automated sentiment analysis and customer satisfaction insights</CardDescription>
            </CardHeader>
            <CardContent>
                <h4 className="font-semibold mb-2">Customer Sentiment Analysis:</h4>
                <div className="grid grid-cols-2 md:grid-cols-5 gap-4">
                    {customerSentiments.map(sentiment => {
                        const Icon = sentiment.icon;
                        return (
                            <Card key={sentiment.name}>
                                <CardContent className="p-4 text-center">
                                    <Icon className={cn("w-10 h-10 mx-auto", sentimentColors[sentiment.name])} />
                                    <p className="text-2xl font-bold mt-2">{sentiment.count}</p>
                                    <p className="text-sm text-muted-foreground">{sentiment.percentage}% of total reviews</p>
                                    <p className="text-xs font-semibold mt-1">{sentiment.name}</p>
                                </CardContent>
                            </Card>
                        )
                    })}
                </div>
            </CardContent>
        </Card>
    );
}
