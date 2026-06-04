'use client';

import InputField from '@/components/ui/InputField';
import SelectField from '@/components/ui/SelectField';
import { taskPriorityOptions, taskStatusOptions } from '@/lib/validation/tasks';

interface TaskFiltersProps {
  searchQuery: string;
  statusFilter: string;
  priorityFilter: string;
  onSearchChange: (value: string) => void;
  onStatusChange: (value: string) => void;
  onPriorityChange: (value: string) => void;
  onCreateTask: () => void;
}

export default function TaskFilters({
  searchQuery,
  statusFilter,
  priorityFilter,
  onSearchChange,
  onStatusChange,
  onPriorityChange,
  onCreateTask,
}: TaskFiltersProps) {
  return (
    <div className="task-toolbar">
      <div className="task-toolbar__filters">
        <InputField
          id="taskSearch"
          label="Search Tasks"
          placeholder="Search title, description, or assignee"
          value={searchQuery}
          onChange={(event) => onSearchChange(event.target.value)}
        />
        <SelectField
          id="statusFilter"
          label="Filter by Status"
          options={[
            { label: 'All statuses', value: 'All' },
            ...taskStatusOptions.map((status) => ({ label: status, value: status })),
          ]}
          value={statusFilter}
          onChange={(event) => onStatusChange(event.target.value)}
        />
        <SelectField
          id="priorityFilter"
          label="Filter by Priority"
          options={[
            { label: 'All priorities', value: 'All' },
            ...taskPriorityOptions.map((priority) => ({ label: priority, value: priority })),
          ]}
          value={priorityFilter}
          onChange={(event) => onPriorityChange(event.target.value)}
        />
      </div>
      <button className="button button--primary task-toolbar__button" onClick={onCreateTask} type="button">
        Create New Task
      </button>
    </div>
  );
}
