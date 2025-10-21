'use client';

import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card';
import { Textarea } from '@/components/ui/textarea';
import { Button } from '@/components/ui/button';

export function ResponseEditor() {
    return (
        <Card>
            <CardHeader>
                <CardTitle>Response Editor</CardTitle>
            </CardHeader>
            <CardContent className="space-y-4">
                <Textarea placeholder="Write your response..." rows={6} />
                <div className="flex justify-between">
                    <Button variant="outline">AI Generate</Button>
                    <Button>Send Response</Button>
                </div>
            </CardContent>
        </Card>
    )
}
