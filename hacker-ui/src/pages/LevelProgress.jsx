import React from 'react';

const LevelProgress = () => {
  const level = 7;
  const xp = 1250;
  const xpForNextLevel = 2000;
  const progress = (xp / xpForNextLevel) * 100;

  return (
    <div className="bg-gray-900 p-4 rounded-lg border border-gray-700 text-center">
      <h2 className="text-xl font-bold text-green-400">Level {level}</h2>
      <p className="text-gray-400 mb-4">{xp} / {xpForNextLevel} XP</p>
      <div className="w-full bg-gray-700 rounded-full h-4">
        <div className="bg-green-400 h-4 rounded-full" style={{ width: `${progress}%` }}></div>
      </div>
    </div>
  );
};

export default LevelProgress;
