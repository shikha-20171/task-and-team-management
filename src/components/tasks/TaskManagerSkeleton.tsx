export default function TaskManagerSkeleton() {
  return (
    <section className="task-section">
      <div className="task-section__header">
        <div className="skeleton skeleton--section-title" />
        <div className="skeleton skeleton--section-copy" />
      </div>
      <div className="task-toolbar task-toolbar--skeleton">
        <div className="skeleton skeleton--field" />
        <div className="skeleton skeleton--field" />
        <div className="skeleton skeleton--field" />
        <div className="skeleton skeleton--button" />
      </div>
      <div className="task-table-wrapper">
        <div className="task-table-skeleton">
          <div className="skeleton skeleton--table-row" />
          <div className="skeleton skeleton--table-row" />
          <div className="skeleton skeleton--table-row" />
        </div>
      </div>
    </section>
  );
}
