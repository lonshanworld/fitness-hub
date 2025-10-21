import { StaffTable } from "@/components/staff/StaffTable";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from "@/components/ui/select";
import { PlusCircle, Search } from "lucide-react";

export default function StaffPage() {
  return (
    <div className="flex flex-col gap-8">
      <div className="flex items-center justify-between">
        <div>
          <h1 className="text-3xl font-bold font-headline">Staff</h1>
          <p className="text-muted-foreground">
            Manage your gym staff members
          </p>
        </div>
        <Button>
          <PlusCircle className="mr-2" />
          Add New Staff
        </Button>
      </div>

      <div className="flex flex-col md:flex-row items-center gap-4">
        <div className="relative flex-1 w-full">
            <Search className="absolute left-3 top-1/2 -translate-y-1/2 h-4 w-4 text-muted-foreground" />
            <Input placeholder="Search staff..." className="pl-10 w-full" />
        </div>
        <Select>
            <SelectTrigger className="w-full md:w-[180px]">
                <SelectValue placeholder="All Branches" />
            </SelectTrigger>
            <SelectContent>
                <SelectItem value="all">All Branches</SelectItem>
            </SelectContent>
        </Select>
        <Select>
            <SelectTrigger className="w-full md:w-[180px]">
                <SelectValue placeholder="Sort By" />
            </SelectTrigger>
            <SelectContent>
                <SelectItem value="name-asc">Name (A-Z)</SelectItem>
                <SelectItem value="name-desc">Name (Z-A)</SelectItem>
            </SelectContent>
        </Select>
      </div>

      <StaffTable />
    </div>
  )
}
