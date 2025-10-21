import { StaffTable } from "@/components/staff/StaffTable"
import { Button } from "@/components/ui/button"

export default function StaffPage() {
  return (
    <div className="flex flex-col gap-8">
      <div className="flex items-center justify-between">
        <div>
          <h1 className="text-3xl font-bold font-headline">Staff Management</h1>
          <p className="text-muted-foreground">
            Manage roles, permissions, and staff information.
          </p>
        </div>
        <Button>Add Staff</Button>
      </div>
      <StaffTable />
    </div>
  )
}
