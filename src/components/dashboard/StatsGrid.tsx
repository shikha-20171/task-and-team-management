import StatCard from '@/components/dashboard/StatCard';
import type { DashboardStatistic } from '@/lib/types/dashboard';

interface StatsGridProps {
  stats: DashboardStatistic[];
}

export default function StatsGrid({ stats }: StatsGridProps) {
  return (
    <section className="stats-section">
      <div className="stats-section__header">
        <h2>Dashboard Statistics</h2>
        <p>Track the team’s current workload and delivery progress at a glance.</p>
      </div>
      <div className="stats-grid">
        {stats.map((stat) => (
          <StatCard key={stat.label} label={stat.label} value={stat.value} tone={stat.tone} />
        ))}
      </div>
    </section>
  );
}
