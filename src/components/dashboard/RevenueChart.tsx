'use client';

import {
  Bar,
  BarChart,
  CartesianGrid,
  Legend,
  Rectangle,
  ResponsiveContainer,
  Tooltip,
  XAxis,
  YAxis,
} from 'recharts';
import {
  Card,
  CardContent,
  CardDescription,
  CardHeader,
  CardTitle,
} from '@/components/ui/card';
import {
  Select,
  SelectContent,
  SelectItem,
  SelectTrigger,
  SelectValue,
} from '@/components/ui/select';
import { chartData } from '@/lib/dashboard-data.tsx';
import { useState } from 'react';
import { Button } from '../ui/button';

export function RevenueChart() {
  const [selectedMonth, setSelectedMonth] = useState('June');
  const selectedData = chartData.find(d => d.month === selectedMonth);

  return (
    <Card>
      <CardHeader>
        <div className="flex flex-col md:flex-row justify-between md:items-center gap-4">
          <div>
            <CardTitle>Monthly Total Revenue</CardTitle>
            <CardDescription>Last 6 months | THB</CardDescription>
          </div>
          <div className="flex items-center gap-2">
            <Select value={selectedMonth} onValueChange={setSelectedMonth}>
              <SelectTrigger className="w-[120px]">
                <SelectValue placeholder="Select Month" />
              </SelectTrigger>
              <SelectContent>
                {chartData.map(d => (
                  <SelectItem key={d.month} value={d.month}>
                    {d.month}
                  </SelectItem>
                ))}
              </SelectContent>
            </Select>
            <div className="hidden md:flex items-center gap-2 border rounded-md p-1">
                <Button variant="ghost" size="sm">TOTAL SALES</Button>
                <Button variant="ghost" size="sm">AI SALES</Button>
                <Button variant="ghost" size="sm">GLOBAL SALES</Button>
            </div>
          </div>
        </div>
      </CardHeader>
      <CardContent className="grid grid-cols-1 md:grid-cols-4 gap-6 items-end">
        <div className="md:col-span-3 h-[300px]">
          <ResponsiveContainer width="100%" height="100%">
            <BarChart data={chartData}>
              <CartesianGrid strokeDasharray="3 3" vertical={false} />
              <XAxis dataKey="month" tickLine={false} axisLine={false} />
              <YAxis tickLine={false} axisLine={false} tickFormatter={(value) => `฿${Number(value) / 1000}k`} />
              <Tooltip
                cursor={{ fill: 'hsl(var(--muted))' }}
                content={({ active, payload, label }) => {
                  if (active && payload && payload.length) {
                    return (
                      <div className="rounded-lg border bg-background p-2 shadow-sm">
                        <div className="grid grid-cols-2 gap-2">
                          <div className="flex flex-col">
                            <span className="text-[0.70rem] uppercase text-muted-foreground">
                              {label}
                            </span>
                          </div>
                          {payload.map((p) => (
                            <div key={p.dataKey} className="flex flex-col items-end">
                                <span className="text-[0.70rem] uppercase text-muted-foreground" style={{color: p.color}}>{p.name}</span>
                                <span className="font-bold">{`฿${p.value?.toLocaleString()}`}</span>
                            </div>
                          ))}
                        </div>
                      </div>
                    );
                  }
                  return null;
                }}
              />
              <Legend />
              <Bar dataKey="total" name="Total Sales" fill="hsl(var(--primary))" radius={[4, 4, 0, 0]} />
              <Bar dataKey="ai" name="AI Sales" fill="hsl(var(--chart-2))" radius={[4, 4, 0, 0]} />
              <Bar dataKey="global" name="Global Sales" fill="hsl(var(--chart-3))" radius={[4, 4, 0, 0]} />
            </BarChart>
          </ResponsiveContainer>
        </div>
        <div className="md:col-span-1 flex flex-col justify-end gap-4 pb-4">
            {selectedData && (
                <Card className="bg-muted">
                    <CardHeader>
                        <CardTitle>{selectedData.month}</CardTitle>
                    </CardHeader>
                    <CardContent className="space-y-2">
                        <div className="flex justify-between">
                            <span className="text-muted-foreground">TOTAL SALES</span>
                            <span className="font-bold">฿{selectedData.total.toLocaleString()}</span>
                        </div>
                         <div className="flex justify-between">
                            <span className="text-muted-foreground">AI SALES</span>
                            <span className="font-bold">฿{selectedData.ai.toLocaleString()}</span>
                        </div>
                         <div className="flex justify-between">
                            <span className="text-muted-foreground">GLOBAL SALES</span>
                            <span className="font-bold">฿{selectedData.global.toLocaleString()}</span>
                        </div>
                    </CardContent>
                </Card>
            )}
        </div>
      </CardContent>
    </Card>
  );
}
