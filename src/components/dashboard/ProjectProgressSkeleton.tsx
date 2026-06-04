export default function ProjectProgressSkeleton() {
  return (
    <section className="progress-section">
      <div className="progress-section__header">
        <div>
          <div className="skeleton skeleton--section-title" />
          <div className="skeleton skeleton--section-copy" />
        </div>
        <div className="skeleton skeleton--progress-score" />
      </div>
      <div className="progress-layout">
        <div className="progress-panel">
          <div className="skeleton skeleton--progress-bar" />
          <div className="progress-metrics">
            <div className="skeleton skeleton--progress-metric" />
            <div className="skeleton skeleton--progress-metric" />
            <div className="skeleton skeleton--progress-metric" />
            <div className="skeleton skeleton--progress-metric" />
          </div>
        </div>
        <div className="progress-panel">
          <div className="skeleton skeleton--copy skeleton--copy-short" />
          <div className="skeleton skeleton--table-row" />
          <div className="skeleton skeleton--table-row" />
          <div className="skeleton skeleton--table-row" />
        </div>
      </div>
    </section>
  );
}
