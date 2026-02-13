import React from 'react';

const HabitGrid = () => {
  const habits = [
    { name: 'Code', history: Array.from({ length: 31 }, () => Math.floor(Math.random() * 3)) },
    { name: 'Read', history: Array.from({ length: 31 }, () => Math.floor(Math.random() * 3)) },
    { name: 'Exercise', history: Array.from({ length: 31 }, () => Math.floor(Math.random() * 3)) },
    { name: 'Meditate', history: Array.from({ length: 31 }, () => Math.floor(Math.random() * 3)) },
  ];

  const getStatusColor = (status) => {
    switch (status) {
      case 2: return 'bg-green-500';
      case 1: return 'bg-yellow-500';
      default: return 'bg-gray-700';
    }
  };

  return (
    <div className="bg-gray-900 p-4 rounded-lg border border-gray-700 overflow-x-auto">
      <div className="inline-grid grid-cols-32 gap-1 text-center text-xs" style={{ gridTemplateColumns: 'repeat(32, minmax(0, 1fr))' }}>
        {/* Header */}
        <div className="col-span-2"></div>
        {Array.from({ length: 31 }, (_, i) => i + 1).map(day => (
          <div key={day} className="font-bold text-gray-400 w-6">{day}</div>
        ))}

        {/* Rows */}
        {habits.map(habit => (
          <React.Fragment key={habit.name}>
            <div className="col-span-2 text-left text-sm text-gray-300 py-2 sticky left-0 bg-gray-900">{habit.name}</div>
            {habit.history.map((status, i) => (
              <div key={i} className={`w-6 h-6 rounded ${getStatusColor(status)}`} />
            ))}
          </React.Fragment>
        ))}
      </div>
    </div>
  );
};

export default HabitGrid;
