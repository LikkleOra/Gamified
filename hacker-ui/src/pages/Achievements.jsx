import React from 'react';
import { FiCode, FiZap, FiAward, FiCoffee, FiMoon } from 'react-icons/fi';

const AchievementCard = ({ icon, title, description, unlocked }) => (
  <div className={`flex-shrink-0 w-40 bg-gray-800 p-4 rounded-lg border border-gray-700 text-center ${unlocked ? '' : 'opacity-50'}`}>
    <div className={`inline-block p-3 rounded-full ${unlocked ? 'bg-green-500 text-gray-900' : 'bg-gray-700 text-gray-500'}`}>
      {icon}
    </div>
    <h3 className="mt-2 font-bold text-sm text-gray-200">{title}</h3>
    <p className="mt-1 text-xs text-gray-400">{description}</p>
  </div>
);

const Achievements = () => {
  const achievements = [
    { icon: <FiCode size={24} />, title: 'Code Streak: 7 Days', description: 'Commit code every day for a week.', unlocked: true },
    { icon: <FiZap size={24} />, title: 'Task Master', description: 'Complete 100 tasks.', unlocked: true },
    { icon: <FiAward size={24} />, title: 'Perfect Pomodoro', description: 'Complete 10 focus sessions in a day.', unlocked: true },
    { icon: <FiCoffee size={24} />, title: 'Early Bird', description: 'Complete a task before 8 AM.', unlocked: false },
    { icon: <FiMoon size={24} />, title: 'Night Owl', description: 'Commit code after midnight.', unlocked: true },
  ];

  return (
    <div className="bg-gray-900 p-4 rounded-lg border border-gray-700 mt-6">
      <h2 className="text-xl font-bold text-green-400 mb-4">Achievements</h2>
      <div className="flex space-x-4 overflow-x-auto pb-4">
        {achievements.map((ach, index) => (
          <AchievementCard key={index} {...ach} />
        ))}
      </div>
    </div>
  );
};

export default Achievements;
