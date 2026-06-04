const skeletonTones = ['primary', 'success', 'warning', 'info'] as const;

export default function StatsGridSkeleton() {
  return (
    <section className="stats-section">
      <div className="stats-section__header">
        <div className="skeleton skeleton--section-title" />
        <div className="skeleton skeleton--section-copy" />
      </div>
      <div className="stats-grid">
        {skeletonTones.map((tone) => (
          <article className={`stat-card stat-card--${tone}`} key={tone}>
            <div className="skeleton skeleton--stat-label" />
            <div className="skeleton skeleton--stat-value" />
          </article>
        ))}
      </div>
    </section>
  );
}
