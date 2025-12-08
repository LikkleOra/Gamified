import React from 'react';
import { FiPlay } from 'react-icons/fi';

const PomodoroTimer = () => {
  return (
    <div className="bg-gray-900 p-4 rounded-lg border border-gray-700 mt-4">
      <h2 className="text-lg font-bold text-green-400 mb-4">Pomodoro Timer</h2>
      <div className="flex items-center justify-between">
        <div>
          <p className="text-gray-400">Current Session: Focus</p>
          <p className="text-3xl font-bold text-green-400">25:00</p>
        </div>
        <button className="bg-green-500 text-gray-900 p-4 rounded-full hover:bg-green-600 transition-colors">
          <FiPlay size={24} />
        </button>
      </div>
    </div>
  );
};

export default PomodoroTimer;
