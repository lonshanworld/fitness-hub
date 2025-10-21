import { FinancialStats } from "@/components/accounting/FinancialStats";
import { ProfitAndLoss } from "@/components/accounting/ProfitAndLoss";
import { RevenueBreakdown } from "@/components/accounting/RevenueBreakdown";
import { SubscriptionsTable } from "@/components/accounting/SubscriptionsTable";
import { TransactionsTable } from "@/components/accounting/TransactionsTable";
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from "@/components/ui/select";

export default function AccountingPage() {
    return (
        <div className="flex flex-col gap-8">
            <div className="flex items-center justify-between">
                <div>
                    <h1 className="text-3xl font-bold font-headline">Financial Dashboard</h1>
                    <p className="text-muted-foreground">
                        Track your revenue, expenses, and financial performance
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
            
            <FinancialStats />

            <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">
                <div className="lg:col-span-2">
                    <RevenueBreakdown />
                </div>
                <div>
                    <ProfitAndLoss />
                </div>
            </div>

            <SubscriptionsTable />

            <TransactionsTable />
        </div>
    )
}
