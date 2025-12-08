import React from 'react';
import DailyTasks from './dashboard/DailyTasks';
import HabitTracker from './dashboard/HabitTracker';
import PomodoroTimer from './dashboard/PomodoroTimer';
import QuickActions from './dashboard/QuickActions';

const HomePage = () => {
  return (
    <div className="p-4 md:p-6 lg:p-8">
      <header className="mb-6">
        <h1 className="text-3xl md:text-4xl font-bold text-green-400">Dashboard</h1>
        <p className="text-gray-400">Welcome back, Agent 7.</p>
      </header>

      <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
        <div className="lg:col-span-2 space-y-6">
          <DailyTasks />
          <HabitTracker />
        </div>
        <div className="space-y-6">
          <PomodoroTimer />
          <QuickActions />
        </div>
      </div>
    </div>
  );
};

export default HomePage;
