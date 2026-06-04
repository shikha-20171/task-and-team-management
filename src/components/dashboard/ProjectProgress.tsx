'use client';

import type { ProjectMilestone, ProjectProgress as ProjectProgressData } from '@/lib/types/dashboard';
import { useAppSelector } from '@/store/hooks';
import { buildProjectProgress } from '@/lib/project-progress';

function getMilestoneClassName(status: ProjectMilestone['status']) {
  return `progress-milestone__status progress-milestone__status--${status.toLowerCase().replace(/\s+/g, '-')}`;
}

interface ProgressMetricProps {
  label: string;
  value: string;
}

function ProgressMetric({ label, value }: ProgressMetricProps) {
  return (
    <div className="progress-metric">
      <span>{label}</span>
      <strong>{value}</strong>
    </div>
  );
}

interface ProjectProgressProps {
  initialProgress: ProjectProgressData;
}

export default function ProjectProgress({ initialProgress }: ProjectProgressProps) {
  const tasks = useAppSelector((state) => state.dashboard.tasks);
  const progress = buildProjectProgress(tasks, initialProgress.milestones);

  return (
    <section className="progress-section">
      <div className="progress-section__header">
        <div>
          <h2>Project Progress</h2>
          <p>See delivery momentum, upcoming work, and milestone status in one place.</p>
        </div>
        <div className="progress-section__score">
          <span>Completion</span>
          <strong>{progress.completionRate}%</strong>
        </div>
      </div>

      <div className="progress-layout">
        <div className="progress-panel">
          <div className="progress-bar" aria-label={`Project completion ${progress.completionRate}%`}>
            <div className="progress-bar__track">
              <div className="progress-bar__fill" style={{ width: `${progress.completionRate}%` }} />
            </div>
          </div>

          <div className="progress-metrics">
            <ProgressMetric label="Completed Tasks" value={`${progress.completedTaskCount}/${progress.totalTaskCount}`} />
            <ProgressMetric label="Active Tasks" value={String(progress.activeTaskCount)} />
            <ProgressMetric label="Overdue Tasks" value={String(progress.overdueTaskCount)} />
            <ProgressMetric label="Next Due Task" value={progress.nextDueTaskDate} />
          </div>

          <div className="progress-highlight">
            <span className="dashboard-header__eyebrow">Up Next</span>
            <h3>{progress.nextDueTaskTitle}</h3>
            <p>
              Due by <strong>{progress.nextDueTaskDate}</strong>
            </p>
          </div>
        </div>

        <div className="progress-panel">
          <span className="dashboard-header__eyebrow">Milestones</span>
          <h3>Project timeline</h3>
          <div className="progress-milestones">
            {progress.milestones.map((milestone) => (
              <article className="progress-milestone" key={milestone.id}>
                <div>
                  <h4>{milestone.title}</h4>
                  <p>{milestone.dueDate}</p>
                </div>
                <span className={getMilestoneClassName(milestone.status)}>{milestone.status}</span>
              </article>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}
