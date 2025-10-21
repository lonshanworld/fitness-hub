import {
    Table,
    TableBody,
    TableCell,
    TableHead,
    TableHeader,
    TableRow,
} from '@/components/ui/table';
import { Badge } from '@/components/ui/badge';
import { campaigns } from '@/lib/marketing-data';

const statusVariant: Record<typeof campaigns[0]['status'], 'default' | 'secondary' | 'outline'> = {
    Active: 'default',
    Completed: 'secondary',
    Scheduled: 'outline',
};

export function CampaignsTable() {
    return (
        <div className="border rounded-md">
            <Table>
                <TableHeader>
                    <TableRow>
                        <TableHead>Campaign</TableHead>
                        <TableHead>Status</TableHead>
                        <TableHead className="text-right">Budget</TableHead>
                        <TableHead className="text-right">Spent</TableHead>
                        <TableHead className="text-right">Impressions</TableHead>
                        <TableHead className="text-right">Clicks</TableHead>
                        <TableHead className="text-right">Conversions</TableHead>
                    </TableRow>
                </TableHeader>
                <TableBody>
                    {campaigns.map((campaign) => (
                        <TableRow key={campaign.id}>
                            <TableCell>
                                <div className="font-medium">{campaign.name}</div>
                                <div className="text-sm text-muted-foreground">{campaign.dateRange}</div>
                            </TableCell>
                            <TableCell>
                                <Badge variant={statusVariant[campaign.status]}>{campaign.status}</Badge>
                            </TableCell>
                            <TableCell className="text-right">฿{campaign.budget.toLocaleString()}</TableCell>
                            <TableCell className="text-right">฿{campaign.spent.toLocaleString()}</TableCell>
                            <TableCell className="text-right">{(campaign.impressions / 1000).toFixed(1)}K</TableCell>
                            <TableCell className="text-right">{(campaign.clicks / 1000).toFixed(1)}K</TableCell>
                            <TableCell className="text-right">{campaign.conversions}</TableCell>
                        </TableRow>
                    ))}
                </TableBody>
            </Table>
        </div>
    );
}
