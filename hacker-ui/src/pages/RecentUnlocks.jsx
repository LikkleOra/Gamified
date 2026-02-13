import React from 'react';

const RecentUnlocks = () => {
  const unlocks = [
    { title: 'Task Master', date: 'Yesterday' },
    { title: 'Code Streak: 7 Days', date: '3 days ago' },
    { title: 'Night Owl', date: 'Last week' },
  ];

  return (
    <div className="bg-gray-900 p-4 rounded-lg border border-gray-700 mt-6">
      <h2 className="text-xl font-bold text-green-400 mb-4">Recent Unlocks</h2>
      <div>
        {unlocks.map((unlock, index) => (
          <div key={index} className="flex items-center justify-between bg-gray-800 p-3 rounded-lg mb-2">
            <span className="font-semibold text-gray-300">{unlock.title}</span>
            <span className="text-xs text-gray-500">{unlock.date}</span>
          </div>
        ))}
      </div>
    </div>
  );
};

export default RecentUnlocks;
