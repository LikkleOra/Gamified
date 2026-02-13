import React from 'react';

const HabitTracker = () => {
  const habits = [
    { name: 'Code', history: [2, 2, 1, 2, 0, 2, 1] }, // 2: done, 1: partial, 0: missed
    { name: 'Read', history: [2, 1, 2, 2, 2, 0, 2] },
    { name: 'Exercise', history: [1, 2, 1, 0, 2, 2, 2] },
  ];

  const days = ['M', 'T', 'W', 'T', 'F', 'S', 'S'];

  const getStatusColor = (status) => {
    switch (status) {
      case 2: return 'bg-green-500';
      case 1: return 'bg-yellow-500';
      default: return 'bg-gray-700';
    }
  };

  return (
    <div className="bg-gray-900 p-4 rounded-lg border border-gray-700 mt-4">
      <h2 className="text-lg font-bold text-green-400 mb-4">Habit Tracker</h2>
      <div className="grid grid-cols-8 gap-2 text-center">
        <div />
        {days.map((day, i) => (
          <div key={i} className="text-xs font-bold text-gray-400">{day}</div>
        ))}
        {habits.map((habit) => (
          <React.Fragment key={habit.name}>
            <div className="text-sm text-left text-gray-300">{habit.name}</div>
            {habit.history.map((status, i) => (
              <div key={i} className={`w-6 h-6 rounded ${getStatusColor(status)} mx-auto`} />
            ))}
          </React.Fragment>
        ))}
      </div>
    </div>
  );
};

export default HabitTracker;
