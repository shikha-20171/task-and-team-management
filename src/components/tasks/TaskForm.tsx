'use client';

import { useEffect, useState } from 'react';
import Button from '@/components/ui/Button';
import FeedbackMessage from '@/components/ui/FeedbackMessage';
import InputField from '@/components/ui/InputField';
import SelectField from '@/components/ui/SelectField';
import TextareaField from '@/components/ui/TextareaField';
import type { Task } from '@/lib/types/dashboard';
import {
  getTaskFormValues,
  taskPriorityOptions,
  taskStatusOptions,
  type TaskFormErrors,
  type TaskFormValues,
} from '@/lib/validation/tasks';

interface TaskFormProps {
  mode: 'create' | 'edit';
  task?: Task;
  errors: TaskFormErrors;
  statusMessage: string;
  statusType: 'idle' | 'success' | 'error';
  isSubmitting: boolean;
  onCancel: () => void;
  onSubmit: (values: TaskFormValues) => Promise<void>;
}

export default function TaskForm({
  mode,
  task,
  errors,
  statusMessage,
  statusType,
  isSubmitting,
  onCancel,
  onSubmit,
}: TaskFormProps) {
  const initialValues = getTaskFormValues(task);

  return (
    <TaskFormInner
      mode={mode}
      initialValues={initialValues}
      errors={errors}
      statusMessage={statusMessage}
      statusType={statusType}
      isSubmitting={isSubmitting}
      onCancel={onCancel}
      onSubmit={onSubmit}
    />
  );
}

interface TaskFormInnerProps {
  mode: 'create' | 'edit';
  initialValues: TaskFormValues;
  errors: TaskFormErrors;
  statusMessage: string;
  statusType: 'idle' | 'success' | 'error';
  isSubmitting: boolean;
  onCancel: () => void;
  onSubmit: (values: TaskFormValues) => Promise<void>;
}

function TaskFormInner({
  mode,
  initialValues,
  errors,
  statusMessage,
  statusType,
  isSubmitting,
  onCancel,
  onSubmit,
}: TaskFormInnerProps) {
  const [values, setValues] = useState<TaskFormValues>(initialValues);

  useEffect(() => {
    setValues(initialValues);
  }, [initialValues]);

  async function handleSubmit(event: React.FormEvent<HTMLFormElement>) {
    event.preventDefault();
    await onSubmit(values);
  }

  return (
    <section className="task-form-card">
      <div className="task-form-card__header">
        <div>
          <span className="dashboard-header__eyebrow">{mode === 'create' ? 'New Task' : 'Edit Task'}</span>
          <h3>{mode === 'create' ? 'Create a new task' : 'Update task details'}</h3>
          <p>Fill in the task details below.</p>
        </div>
      </div>
      <form className="task-form" noValidate onSubmit={handleSubmit}>
        <InputField
          id="taskTitle"
          label="Task Title"
          value={values.title}
          error={errors.title}
          onChange={(event) => setValues((current) => ({ ...current, title: event.target.value }))}
        />
        <TextareaField
          id="taskDescription"
          label="Description"
          rows={4}
          value={values.description}
          error={errors.description}
          onChange={(event) => setValues((current) => ({ ...current, description: event.target.value }))}
        />
        <div className="task-form__grid">
          <SelectField
            id="taskPriority"
            label="Priority"
            options={taskPriorityOptions.map((priority) => ({ label: priority, value: priority }))}
            value={values.priority}
            error={errors.priority}
            onChange={(event) =>
              setValues((current) => ({ ...current, priority: event.target.value as TaskFormValues['priority'] }))
            }
          />
          <SelectField
            id="taskStatus"
            label="Status"
            options={taskStatusOptions.map((status) => ({ label: status, value: status }))}
            value={values.status}
            error={errors.status}
            onChange={(event) =>
              setValues((current) => ({ ...current, status: event.target.value as TaskFormValues['status'] }))
            }
          />
        </div>
        <div className="task-form__grid">
          <InputField
            id="assignedUser"
            label="Assigned User"
            value={values.assignedUser}
            error={errors.assignedUser}
            onChange={(event) => setValues((current) => ({ ...current, assignedUser: event.target.value }))}
          />
          <InputField
            id="dueDate"
            label="Due Date"
            type="date"
            value={values.dueDate}
            error={errors.dueDate}
            onChange={(event) => setValues((current) => ({ ...current, dueDate: event.target.value }))}
          />
        </div>
        <div className="task-form__actions">
          <Button disabled={isSubmitting} type="submit">
            {isSubmitting ? (mode === 'create' ? 'Creating...' : 'Saving...') : mode === 'create' ? 'Create Task' : 'Save Changes'}
          </Button>
          <Button disabled={isSubmitting} onClick={onCancel} type="button" variant="ghost">
            Cancel
          </Button>
        </div>
        <FeedbackMessage message={statusMessage} status={statusType} />
      </form>
    </section>
  );
}
