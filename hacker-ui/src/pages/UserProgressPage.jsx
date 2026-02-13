import React from 'react';
import LevelProgress from './LevelProgress';
import Achievements from './Achievements';
import RecentUnlocks from './RecentUnlocks';

const UserProgressPage = () => {
  return (
    <div className="p-4 md:p-6 lg:p-8">
      <header className="mb-6">
        <h1 className="text-3xl md:text-4xl font-bold text-green-400">Your Progress</h1>
        <p className="text-gray-400">Keep up the momentum, agent.</p>
      </header>

      <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
        <div className="lg:col-span-2 space-y-6">
          <Achievements />
        </div>
        <div className="space-y-6">
          <LevelProgress />
          <RecentUnlocks />
        </div>
      </div>
    </div>
  );
};

export default UserProgressPage;
