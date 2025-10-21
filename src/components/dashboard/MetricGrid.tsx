import {
  Card,
  CardContent,
  CardDescription,
  CardHeader,
  CardTitle,
} from '@/components/ui/card';

type Metric = {
  title: string;
  value: string;
  footer: string;
  icon: React.ElementType;
};

type MetricGridProps = {
  metrics: Metric[];
};

export function MetricGrid({ metrics }: MetricGridProps) {
  return (
    <div className="grid gap-6 md:grid-cols-3">
      {metrics.map((metric, i) => (
        <Card key={i}>
          <CardHeader>
            <CardDescription className="flex items-center justify-between">
                <span>{metric.title}</span>
                <metric.icon className="w-5 h-5 text-muted-foreground" />
            </CardDescription>
            <CardTitle className="text-4xl">{metric.value}</CardTitle>
          </CardHeader>
          <CardContent>
            <p className="text-xs text-muted-foreground">{metric.footer}</p>
          </CardContent>
        </Card>
      ))}
    </div>
  );
}
