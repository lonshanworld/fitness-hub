import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { socialPerformance } from "@/lib/marketing-data";
import { Button } from "@/components/ui/button";
import { cn } from "@/lib/utils";

export function SocialPerformance() {
    const socials = Object.values(socialPerformance);

    return (
        <Card>
            <CardHeader>
                <CardTitle>Social Media Performance</CardTitle>
            </CardHeader>
            <CardContent className="grid grid-cols-1 md:grid-cols-3 gap-4">
                {socials.map((social) => {
                    const Icon = social.icon;
                    return (
                        <Card key={social.platform}>
                            <CardContent className="p-4 flex flex-col gap-4">
                                <div className="flex items-center justify-between">
                                    <div className="flex items-center gap-2">
                                        <Icon className={cn("w-6 h-6", social.color)} />
                                        <h3 className="font-semibold">{social.platform}</h3>
                                    </div>
                                    {social.connected ? (
                                        <p className="text-xs text-green-500">Connected</p>
                                    ) : (
                                        <p className="text-xs text-red-500">Not Connected</p>
                                    )}
                                </div>
                                {social.connected ? (
                                    <div className="space-y-2 text-sm">
                                        <div className="flex justify-between">
                                            <span className="text-muted-foreground">Followers</span>
                                            <span>{social.followers} ({social.followersChange})</span>
                                        </div>
                                        <div className="flex justify-between">
                                            <span className="text-muted-foreground">Posts This Month</span>
                                            <span>{social.postsThisMonth}</span>
                                        </div>
                                        <Button variant="outline" size="sm" className="w-full mt-2">View Insights</Button>
                                    </div>
                                ) : (
                                    <div className="text-center py-6">
                                        <Button>Connect {social.platform}</Button>
                                    </div>
                                )}
                            </CardContent>
                        </Card>
                    )
                })}
            </CardContent>
        </Card>
    );
}
