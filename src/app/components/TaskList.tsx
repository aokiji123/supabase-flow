"use client";

import { useState } from "react";
import { useForm } from "react-hook-form";
import { zodResolver } from "@hookform/resolvers/zod";
import { z } from "zod";
import { useTasks, useUpdateTask, useDeleteTask } from "../hooks";
import { ITask } from "../interfaces";

// schema
const taskSchema = z.object({
  title: z.string().min(1, "Title is required"),
  description: z.string(),
});

// type
type TaskFormData = z.infer<typeof taskSchema>;

// component
function TaskItem({ task }: { task: Readonly<ITask> }) {
  const [isEditing, setIsEditing] = useState(false);
  const updateTask = useUpdateTask();
  const deleteTask = useDeleteTask();

  const {
    register,
    handleSubmit,
    formState: { errors },
    reset,
  } = useForm<TaskFormData>({
    resolver: zodResolver(taskSchema),
    defaultValues: {
      title: task.title,
      description: task.description,
    },
  });

  function onSubmit(data: TaskFormData) {
    updateTask.mutate(
      {
        id: task.id,
        title: data.title,
        description: data.description,
      },
      {
        onSuccess: () => {
          setIsEditing(false);
          reset(data);
        },
      }
    );
  }

  function handleDelete() {
    if (confirm("Are you sure you want to delete this task?")) {
      deleteTask.mutate(task.id);
    }
  }

  function handleCancel() {
    setIsEditing(false);
    reset({
      title: task.title,
      description: task.description,
    });
  }

  if (isEditing) {
    // return editing form
    return (
      <form
        onSubmit={handleSubmit(onSubmit)}
        className="rounded-lg border border-zinc-200 bg-white p-4 shadow-sm dark:border-zinc-800 dark:bg-zinc-950"
      >
        <div className="space-y-4">
          <div>
            <label
              htmlFor={`edit-name-${task.id}`}
              className="block text-sm font-medium text-zinc-900 dark:text-zinc-100"
            >
              Task Name
            </label>
            <input
              id={`edit-name-${task.id}`}
              type="text"
              {...register("title")}
              className="mt-1 block w-full rounded-md border border-zinc-300 px-3 py-2 text-sm text-zinc-900 placeholder-zinc-400 shadow-sm focus:border-zinc-500 focus:outline-none focus:ring-1 focus:ring-zinc-500 dark:border-zinc-700 dark:bg-zinc-900 dark:text-zinc-100 dark:placeholder-zinc-500 dark:focus:border-zinc-600 dark:focus:ring-zinc-600"
            />
            {errors.title && (
              <p className="mt-1 text-sm text-red-600 dark:text-red-400">
                {errors.title.message}
              </p>
            )}
          </div>

          <div>
            <label
              htmlFor={`edit-description-${task.id}`}
              className="block text-sm font-medium text-zinc-900 dark:text-zinc-100"
            >
              Description
            </label>
            <textarea
              id={`edit-description-${task.id}`}
              {...register("description")}
              rows={3}
              className="mt-1 block w-full rounded-md border border-zinc-300 px-3 py-2 text-sm text-zinc-900 placeholder-zinc-400 shadow-sm focus:border-zinc-500 focus:outline-none focus:ring-1 focus:ring-zinc-500 dark:border-zinc-700 dark:bg-zinc-900 dark:text-zinc-100 dark:placeholder-zinc-500 dark:focus:border-zinc-600 dark:focus:ring-zinc-600"
            />
            {errors.description && (
              <p className="mt-1 text-sm text-red-600 dark:text-red-400">
                {errors.description.message}
              </p>
            )}
          </div>

          <div className="flex gap-2">
            <button
              type="submit"
              disabled={updateTask.isPending}
              className="rounded-md bg-zinc-900 px-4 py-2 text-sm font-medium text-white transition-colors hover:bg-zinc-800 focus:outline-none focus:ring-2 focus:ring-zinc-500 focus:ring-offset-2 disabled:cursor-not-allowed disabled:opacity-50 dark:bg-zinc-100 dark:text-zinc-900 dark:hover:bg-zinc-200 dark:focus:ring-zinc-400"
            >
              {updateTask.isPending ? "Saving..." : "Save"}
            </button>
            <button
              type="button"
              onClick={handleCancel}
              className="rounded-md border border-zinc-300 px-4 py-2 text-sm font-medium text-zinc-700 transition-colors hover:bg-zinc-50 focus:outline-none focus:ring-2 focus:ring-zinc-500 focus:ring-offset-2 dark:border-zinc-700 dark:text-zinc-300 dark:hover:bg-zinc-900 dark:focus:ring-zinc-400"
            >
              Cancel
            </button>
          </div>
        </div>
      </form>
    );
  }

  // return task item
  return (
    <div className="rounded-lg border border-zinc-200 bg-white p-4 shadow-sm dark:border-zinc-800 dark:bg-zinc-950">
      <div className="flex items-start justify-between">
        <div className="flex-1">
          <h3 className="text-lg font-semibold text-zinc-900 dark:text-zinc-100">
            {task.title}
          </h3>
          {task.description && (
            <p className="mt-2 text-sm text-zinc-600 dark:text-zinc-400">
              {task.description}
            </p>
          )}
          <p className="mt-2 text-xs text-zinc-500 dark:text-zinc-500">
            Created: {task.createdAt.toLocaleString()}
          </p>
        </div>
        <div className="ml-4 flex gap-2">
          <button
            onClick={() => setIsEditing(true)}
            className="rounded-md border border-zinc-300 px-3 py-1.5 text-sm font-medium text-zinc-700 transition-colors hover:bg-zinc-50 focus:outline-none focus:ring-2 focus:ring-zinc-500 focus:ring-offset-2 dark:border-zinc-700 dark:text-zinc-300 dark:hover:bg-zinc-900 dark:focus:ring-zinc-400"
          >
            Edit
          </button>
          <button
            onClick={handleDelete}
            disabled={deleteTask.isPending}
            className="rounded-md border border-red-300 px-3 py-1.5 text-sm font-medium text-red-700 transition-colors hover:bg-red-50 focus:outline-none focus:ring-2 focus:ring-red-500 focus:ring-offset-2 disabled:cursor-not-allowed disabled:opacity-50 dark:border-red-800 dark:text-red-400 dark:hover:bg-red-900/20 dark:focus:ring-red-400"
          >
            {deleteTask.isPending ? "Deleting..." : "Delete"}
          </button>
        </div>
      </div>
    </div>
  );
}

// component
export function TaskList() {
  const { data: tasks, isLoading, error } = useTasks();

  if (isLoading) {
    // return loading
    return (
      <div className="w-full max-w-2xl rounded-lg border border-zinc-200 bg-white p-8 text-center shadow-sm dark:border-zinc-800 dark:bg-zinc-950">
        <p className="text-zinc-600 dark:text-zinc-400">Loading tasks...</p>
      </div>
    );
  }

  if (error) {
    // return error
    return (
      <div className="w-full max-w-2xl rounded-lg border border-red-300 bg-red-50 p-8 text-center shadow-sm dark:border-red-800 dark:bg-red-900/20">
        <p className="text-red-800 dark:text-red-400">
          Failed to load tasks. Please try again.
        </p>
      </div>
    );
  }

  if (!tasks || tasks.length === 0) {
    // return no tasks
    return (
      <div className="w-full max-w-2xl rounded-lg border border-zinc-200 bg-white p-8 text-center shadow-sm dark:border-zinc-800 dark:bg-zinc-950">
        <p className="text-zinc-600 dark:text-zinc-400">
          No tasks yet. Add your first task above!
        </p>
      </div>
    );
  }

  // return task list
  return (
    <div className="w-full max-w-2xl space-y-4">
      <h2 className="text-xl font-semibold text-zinc-900 dark:text-zinc-100">
        Tasks ({tasks.length})
      </h2>
      {tasks.map((task) => (
        <TaskItem key={task.id} task={task} />
      ))}
    </div>
  );
}
