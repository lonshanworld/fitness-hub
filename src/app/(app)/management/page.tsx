import { ManagementStats } from "@/components/management/ManagementStats";
import { SubscriptionPlansTable } from "@/components/management/SubscriptionPlansTable";
import { BranchesTable } from "@/components/management/BranchesTable";
import { UsersTable } from "@/components/management/UsersTable";
import { DeletedUsers } from "@/components/management/DeletedUsers";

export default function ManagementPage() {
    return (
        <div className="flex flex-col gap-8">
            <div>
                <h1 className="text-3xl font-bold font-headline">Staff Management</h1>
                <p className="text-muted-foreground">
                    Manage your gym staff and administrators
                </p>
            </div>

            <ManagementStats />

            <SubscriptionPlansTable />

            <BranchesTable />

            <UsersTable />

            <DeletedUsers />
        </div>
    )
}
