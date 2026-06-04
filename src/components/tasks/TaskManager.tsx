'use client';

import { useEffect, useState } from 'react';
import FeedbackMessage from '@/components/ui/FeedbackMessage';
import TaskFilters from '@/components/tasks/TaskFilters';
import TaskForm from '@/components/tasks/TaskForm';
import TaskList from '@/components/tasks/TaskList';
import TaskPagination from '@/components/tasks/TaskPagination';
import type { Task } from '@/lib/types/dashboard';
import { validateTask, type TaskFormErrors, type TaskFormValues } from '@/lib/validation/tasks';
import { useAppDispatch, useAppSelector } from '@/store/hooks';
import { createTask, deleteTask, updateTask } from '@/store/dashboardSlice';

const TASKS_PER_PAGE = 4;

export default function TaskManager() {
  const dispatch = useAppDispatch();
  const tasks = useAppSelector((state) => state.dashboard.tasks);
  const [searchQuery, setSearchQuery] = useState('');
  const [statusFilter, setStatusFilter] = useState('All');
  const [priorityFilter, setPriorityFilter] = useState('All');
  const [currentPage, setCurrentPage] = useState(1);
  const [isFormOpen, setIsFormOpen] = useState(false);
  const [formMode, setFormMode] = useState<'create' | 'edit'>('create');
  const [editingTaskId, setEditingTaskId] = useState<string | null>(null);
  const [formErrors, setFormErrors] = useState<TaskFormErrors>({});
  const [formStatus, setFormStatus] = useState<{ type: 'idle' | 'success' | 'error'; message: string }>({
    type: 'idle',
    message: '',
  });
  const [isSubmitting, setIsSubmitting] = useState(false);
  const [isDeletingTaskId, setIsDeletingTaskId] = useState<string | null>(null);
  const [listStatus, setListStatus] = useState<{ type: 'idle' | 'success' | 'error'; message: string }>({
    type: 'idle',
    message: '',
  });

  const activeTask = tasks.find((task) => task.id === editingTaskId);

  const filteredTasks = tasks.filter((task) => {
    const normalizedSearchQuery = searchQuery.trim().toLowerCase();
    const matchesSearch =
      normalizedSearchQuery.length === 0 ||
      task.title.toLowerCase().includes(normalizedSearchQuery) ||
      task.description.toLowerCase().includes(normalizedSearchQuery) ||
      task.assignedUser.toLowerCase().includes(normalizedSearchQuery);

    const matchesStatus = statusFilter === 'All' || task.status === statusFilter;
    const matchesPriority = priorityFilter === 'All' || task.priority === priorityFilter;

    return matchesSearch && matchesStatus && matchesPriority;
  });

  const totalPages = Math.max(1, Math.ceil(filteredTasks.length / TASKS_PER_PAGE));
  const startIndex = (currentPage - 1) * TASKS_PER_PAGE;
  const paginatedTasks = filteredTasks.slice(startIndex, startIndex + TASKS_PER_PAGE);

  useEffect(() => {
    setCurrentPage(1);
  }, [searchQuery, priorityFilter, statusFilter]);

  useEffect(() => {
    if (currentPage > totalPages) {
      setCurrentPage(totalPages);
    }
  }, [currentPage, totalPages]);

  function openCreatePanel() {
    setFormMode('create');
    setEditingTaskId(null);
    setIsFormOpen(true);
    setFormErrors({});
    setFormStatus({ type: 'idle', message: '' });
  }

  function openEditPanel(task: Task) {
    setFormMode('edit');
    setEditingTaskId(task.id);
    setIsFormOpen(true);
    setFormErrors({});
    setFormStatus({ type: 'idle', message: '' });
  }

  function closePanel() {
    setIsFormOpen(false);
    setEditingTaskId(null);
    setFormErrors({});
    setFormStatus({ type: 'idle', message: '' });
  }

  async function handleSubmit(values: TaskFormValues) {
    const errors = validateTask(values);
    setFormErrors(errors);
    setFormStatus({ type: 'idle', message: '' });

    if (Object.keys(errors).length > 0) {
      return;
    }

    setIsSubmitting(true);
    try {
      if (formMode === 'edit' && activeTask) {
        await dispatch(updateTask({ taskId: activeTask.id, values })).unwrap();
        setFormStatus({ type: 'success', message: 'Task updated successfully.' });
        setListStatus({ type: 'success', message: 'Task changes are reflected in the task list.' });
      } else {
        await dispatch(createTask(values)).unwrap();
        setFormStatus({ type: 'success', message: 'Task created successfully.' });
        setListStatus({ type: 'success', message: 'New task added to the dashboard.' });
      }

      setTimeout(() => {
        closePanel();
      }, 250);
    } catch (error) {
      const message = error instanceof Error ? error.message : 'Unable to save the task right now.';
      setFormStatus({ type: 'error', message });
    } finally {
      setIsSubmitting(false);
    }
  }

  async function handleDelete(taskId: string) {
    setIsDeletingTaskId(taskId);
    setListStatus({ type: 'idle', message: '' });
    try {
      await dispatch(deleteTask(taskId)).unwrap();
      setListStatus({ type: 'success', message: 'Task deleted successfully.' });

      if (editingTaskId === taskId) {
        closePanel();
      }
    } catch (error) {
      const message = error instanceof Error ? error.message : 'Unable to delete the task right now.';
      setListStatus({ type: 'error', message });
    } finally {
      setIsDeletingTaskId(null);
    }
  }

  return (
    <section className="task-section">
      <div className="task-section__header">
        <div>
          <h2>Task Management</h2>
          <p>View, search, filter, create, update, and delete tasks.</p>
        </div>
      </div>

      <TaskFilters
        searchQuery={searchQuery}
        statusFilter={statusFilter}
        priorityFilter={priorityFilter}
        onCreateTask={openCreatePanel}
        onPriorityChange={setPriorityFilter}
        onSearchChange={setSearchQuery}
        onStatusChange={setStatusFilter}
      />

      <FeedbackMessage message={listStatus.message} status={listStatus.type} />

      {isFormOpen ? (
        <TaskForm
          mode={formMode}
          task={activeTask}
          errors={formErrors}
          isSubmitting={isSubmitting}
          onCancel={closePanel}
          onSubmit={handleSubmit}
          statusMessage={formStatus.message}
          statusType={formStatus.type}
        />
      ) : null}

      <TaskList
        isDeletingTaskId={isDeletingTaskId}
        onDelete={handleDelete}
        onEdit={openEditPanel}
        tasks={paginatedTasks}
      />
      <TaskPagination currentPage={currentPage} onPageChange={setCurrentPage} totalPages={totalPages} />
    </section>
  );
}
