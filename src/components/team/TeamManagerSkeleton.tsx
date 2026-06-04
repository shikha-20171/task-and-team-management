export default function TeamManagerSkeleton() {
  return (
    <section className="team-section">
      <div className="team-section__header">
        <div className="skeleton skeleton--section-title" />
        <div className="skeleton skeleton--section-copy" />
      </div>
      <div className="team-layout">
        <div className="team-panel">
          <div className="skeleton skeleton--copy" />
          <div className="skeleton skeleton--field" />
          <div className="skeleton skeleton--field" />
          <div className="skeleton skeleton--field" />
          <div className="skeleton skeleton--button" />
        </div>
        <div className="team-panel">
          <div className="team-grid">
            <div className="skeleton skeleton--team-card" />
            <div className="skeleton skeleton--team-card" />
            <div className="skeleton skeleton--team-card" />
          </div>
        </div>
      </div>
    </section>
  );
}
