"use client";

import { TaskForm, TaskList, UserMenu } from "../components";

// component
export function TaskManager() {
  // return
  return (
    <div className="flex min-h-screen w-full flex-col items-center gap-8 bg-zinc-50 py-16 px-4 dark:bg-black">
      <div className="w-full max-w-2xl">
        <div className="mb-8 flex items-center justify-between">
          <h1 className="text-3xl font-semibold tracking-tight text-zinc-900 dark:text-zinc-100">
            Task Manager
          </h1>
          <UserMenu />
        </div>
        <TaskForm />
      </div>
      <div className="w-full max-w-2xl">
        <TaskList />
      </div>
    </div>
  );
}
