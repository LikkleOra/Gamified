import React from 'react';
import HabitGrid from './HabitGrid';
import HabitKey from './HabitKey';

const TasksPage = () => {
  return (
    <div className="p-4">
      <header className="mb-6">
        <h1 className="text-3xl font-bold text-green-400">Habit Tracker</h1>
        <p className="text-gray-400">"We are what we repeatedly do. Excellence, then, is not an act, but a habit."</p>
      </header>

      <div className="space-y-6">
        <HabitGrid />
        <HabitKey />
      </div>
    </div>
  );
};

export default TasksPage;
