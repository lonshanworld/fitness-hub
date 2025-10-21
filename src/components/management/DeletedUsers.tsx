import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";

export function DeletedUsers() {
    return (
        <Card>
            <CardHeader>
                <CardTitle>Deleted Users (0)</CardTitle>
            </CardHeader>
            <CardContent>
                <p className="text-muted-foreground">No deleted users found.</p>
                <p className="text-xs text-muted-foreground mt-1">Archived users will appear here.</p>
            </CardContent>
        </Card>
    )
}
