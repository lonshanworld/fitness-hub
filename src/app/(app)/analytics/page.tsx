import { RevenueChart } from "@/components/dashboard/RevenueChart";
import { AnalyticsStats } from "@/components/analytics/AnalyticsStats";
import { SalesDistribution } from "@/components/analytics/SalesDistribution";
import { ReferralPerformance } from "@/components/analytics/ReferralPerformance";
import { NewSubscribers } from "@/components/analytics/NewSubscribers";
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from "@/components/ui/select";

export default function AnalyticsPage() {
    return (
        <div className="flex flex-col gap-8">
            <div className="flex items-center justify-between">
                <div>
                    <h1 className="text-3xl font-bold font-headline">Analytics Dashboard</h1>
                    <p className="text-muted-foreground">
                        Track your sales performance, AI conversion metrics, and business insights
                    </p>
                </div>
                <Select defaultValue="all-branches">
                    <SelectTrigger className="w-[280px]">
                        <SelectValue placeholder="All Branches" />
                    </SelectTrigger>
                    <SelectContent>
                        <SelectItem value="all-branches">All Branches</SelectItem>
                    </SelectContent>
                </Select>
            </div>
            
            <RevenueChart />

            <AnalyticsStats />

            <div className="grid grid-cols-1 lg:grid-cols-2 gap-8">
                <SalesDistribution />
                <ReferralPerformance />
            </div>

            <NewSubscribers />
        </div>
    )
}
