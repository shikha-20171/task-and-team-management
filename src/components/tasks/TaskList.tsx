import Button from '@/components/ui/Button';
import type { Task } from '@/lib/types/dashboard';
import TaskBadge from '@/components/tasks/TaskBadge';

interface TaskListProps {
  tasks: Task[];
  onEdit: (task: Task) => void;
  onDelete: (taskId: string) => Promise<void>;
  isDeletingTaskId: string | null;
}

export default function TaskList({ tasks, onEdit, onDelete, isDeletingTaskId }: TaskListProps) {
  if (tasks.length === 0) {
    return (
      <div className="task-empty-state">
        <h3>No tasks match the current filters.</h3>
        <p>Try adjusting the search, clearing filters, or creating a new task.</p>
      </div>
    );
  }

  return (
    <>
      <div className="task-table-wrapper">
        <table className="task-table">
          <thead>
            <tr>
              <th>Task Title</th>
              <th>Description</th>
              <th>Priority</th>
              <th>Status</th>
              <th>Assigned User</th>
              <th>Due Date</th>
              <th>Actions</th>
            </tr>
          </thead>
          <tbody>
            {tasks.map((task) => (
              <tr key={task.id}>
                <td className="task-table__title">{task.title}</td>
                <td>{task.description}</td>
                <td>
                  <TaskBadge kind="priority" value={task.priority} />
                </td>
                <td>
                  <TaskBadge kind="status" value={task.status} />
                </td>
                <td>{task.assignedUser}</td>
                <td>{formatDate(task.dueDate)}</td>
                <td>
                  <div className="task-actions">
                    <Button onClick={() => onEdit(task)} type="button" variant="ghost">
                      Edit
                    </Button>
                    <Button
                      disabled={isDeletingTaskId === task.id}
                      onClick={() => onDelete(task.id)}
                      type="button"
                      variant="ghost"
                    >
                      {isDeletingTaskId === task.id ? 'Deleting...' : 'Delete'}
                    </Button>
                  </div>
                </td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>

      <div className="task-cards">
        {tasks.map((task) => (
          <article className="task-card" key={task.id}>
            <div className="task-card__top">
              <h3>{task.title}</h3>
              <div className="task-card__badges">
                <TaskBadge kind="priority" value={task.priority} />
                <TaskBadge kind="status" value={task.status} />
              </div>
            </div>
            <p>{task.description}</p>
            <dl className="task-card__meta">
              <div>
                <dt>Assigned User</dt>
                <dd>{task.assignedUser}</dd>
              </div>
              <div>
                <dt>Due Date</dt>
                <dd>{formatDate(task.dueDate)}</dd>
              </div>
            </dl>
            <div className="task-actions">
              <Button onClick={() => onEdit(task)} type="button" variant="ghost">
                Edit
              </Button>
              <Button
                disabled={isDeletingTaskId === task.id}
                onClick={() => onDelete(task.id)}
                type="button"
                variant="ghost"
              >
                {isDeletingTaskId === task.id ? 'Deleting...' : 'Delete'}
              </Button>
            </div>
          </article>
        ))}
      </div>
    </>
  );
}

function formatDate(date: string) {
  return new Intl.DateTimeFormat('en-US', {
    month: 'short',
    day: 'numeric',
    year: 'numeric',
  }).format(new Date(date));
}
