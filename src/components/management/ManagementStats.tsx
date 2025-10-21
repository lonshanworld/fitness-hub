import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from "@/components/ui/select";

export function ManagementStats() {
    return (
        <div className="flex items-start justify-between">
            <div className="grid grid-cols-2 gap-4">
                <Card>
                    <CardHeader className="pb-2">
                        <CardTitle className="text-sm font-medium">Total Staff</CardTitle>
                    </CardHeader>
                    <CardContent>
                        <p className="text-2xl font-bold">14</p>
                    </CardContent>
                </Card>
                <Card>
                    <CardHeader className="pb-2">
                        <CardTitle className="text-sm font-medium">Active Staff</CardTitle>
                    </CardHeader>
                    <CardContent>
                        <p className="text-2xl font-bold">1</p>
                    </CardContent>
                </Card>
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
    )
}
