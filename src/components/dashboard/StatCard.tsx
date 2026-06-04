interface StatCardProps {
  label: string;
  value: string;
  tone: 'primary' | 'success' | 'warning' | 'info';
}

export default function StatCard({ label, value, tone }: StatCardProps) {
  return (
    <article className={`stat-card stat-card--${tone}`}>
      <span className="stat-card__label">{label}</span>
      <strong className="stat-card__value">{value}</strong>
    </article>
  );
}
