import React from 'react';
import Timer from './Timer';
import TimerTaskList from './TimerTaskList';

const PomodoroPage = () => {
  return (
    <div className="p-4 flex flex-col items-center">
      <header className="mb-8 text-center">
        <h1 className="text-3xl font-bold text-green-400">Pomodoro Timer</h1>
        <p className="text-gray-400">Stay focused and crush your tasks.</p>
      </header>

      <div className="flex flex-col lg:flex-row items-start lg:space-x-8 w-full justify-center">
        <Timer />
        <TimerTaskList />
      </div>
    </div>
  );
};

export default PomodoroPage;
