import { CampaignsTable } from "@/components/marketing/CampaignsTable";
import { MarketingStats } from "@/components/marketing/MarketingStats";
import { SocialPerformance } from "@/components/marketing/SocialPerformance";
import { Button } from "@/components/ui/button";
import { Card, CardHeader, CardTitle, CardContent } from "@/components/ui/card";
import { PlusCircle } from "lucide-react";

export default function MarketingPage() {
    return (
        <div className="flex flex-col gap-8">
            <div className="flex items-center justify-between">
                <div>
                    <h1 className="text-3xl font-bold font-headline">Marketing Dashboard</h1>
                    <p className="text-muted-foreground">
                        Manage your marketing campaigns and track performance
                    </p>
                </div>
            </div>

            <MarketingStats />

            <Card>
                <CardHeader className="flex flex-row items-center justify-between">
                    <CardTitle>Active Campaigns</CardTitle>
                    <Button>
                        <PlusCircle className="mr-2" />
                        New Campaign
                    </Button>
                </CardHeader>
                <CardContent>
                    <CampaignsTable />
                </CardContent>
            </Card>

            <SocialPerformance />
        </div>
    )
}