import React from 'react';

const HabitKey = () => {
  const keyItems = [
    { label: 'Done', color: 'bg-green-500' },
    { label: 'Partially Done', color: 'bg-yellow-500' },
    { label: 'Missed', color: 'bg-gray-700' },
  ];

  return (
    <div className="bg-gray-900 p-4 rounded-lg border border-gray-700 mt-4">
      <h2 className="text-lg font-bold text-green-400 mb-4">Key</h2>
      <div className="flex flex-col sm:flex-row gap-4">
        {keyItems.map((item) => (
          <div key={item.label} className="flex items-center">
            <div className={`w-5 h-5 rounded ${item.color}`} />
            <span className="ml-2 text-gray-300">{item.label}</span>
          </div>
        ))}
      </div>
    </div>
  );
};

export default HabitKey;
