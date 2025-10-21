import { CustomersTable } from '@/components/customers/CustomersTable';

export default function CustomersPage() {
    return (
        <div className="flex flex-col gap-8">
            <div>
                <h1 className="text-3xl font-bold font-headline">Customers</h1>
                <p className="text-muted-foreground">
                    Manage your customers and view their activity.
                </p>
            </div>
            <CustomersTable />
        </div>
    );
}
