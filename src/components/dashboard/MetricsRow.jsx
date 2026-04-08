import { Inbox, Clock, CheckCircle2, ThumbsUp } from 'lucide-react';
import MetricCard from '../ui/MetricCard';
import useTickets from '../../hooks/useTickets';

export default function MetricsRow() {
  const { stats } = useTickets();

  const metrics = [
    { label: 'Open Tickets', value: stats.open, icon: Inbox, color: 'brand' },
    { label: 'In Progress', value: stats.inProgress, icon: Clock, color: 'amber' },
    { label: 'Resolved', value: stats.resolved, icon: CheckCircle2, color: 'emerald' },
    { label: 'Satisfaction', value: `${stats.satisfaction}%`, icon: ThumbsUp, color: 'purple' },
  ];

  return (
    <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4">
      {metrics.map((metric) => (
        <MetricCard key={metric.label} {...metric} />
      ))}
    </div>
  );
}
