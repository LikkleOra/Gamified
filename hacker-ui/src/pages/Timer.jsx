import React, { useState, useEffect } from 'react';
import { FiPlay, FiPause, FiRefreshCw } from 'react-icons/fi';

const Timer = () => {
  const modes = {
    'FOCUS': 25,
    'SHORT BREAK': 5,
    'LONG BREAK': 15,
  };

  const [mode, setMode] = useState('FOCUS');
  const [time, setTime] = useState(modes[mode] * 60);
  const [isActive, setIsActive] = useState(false);

  useEffect(() => {
    setTime(modes[mode] * 60);
    setIsActive(false);
  }, [mode]);

  useEffect(() => {
    let interval = null;
    if (isActive && time > 0) {
      interval = setInterval(() => {
        setTime(time => time - 1);
      }, 1000);
    } else if (time === 0) {
      setIsActive(false);
    }
    return () => clearInterval(interval);
  }, [isActive, time]);

  const formatTime = (seconds) => {
    const mins = Math.floor(seconds / 60);
    const secs = seconds % 60;
    return `${mins.toString().padStart(2, '0')}:${secs.toString().padStart(2, '0')}`;
  };

  return (
    <div className="flex flex-col items-center">
      <div className="flex space-x-2 mb-8">
        {Object.keys(modes).map(m => (
          <button
            key={m}
            onClick={() => setMode(m)}
            className={`px-4 py-2 rounded-lg text-sm font-semibold transition ${
              mode === m ? 'bg-green-500 text-gray-900' : 'bg-gray-800 text-gray-300'
            }`}
          >
            {m}
          </button>
        ))}
      </div>

      <div className="relative w-52 h-52 md:w-64 md:h-64 flex items-center justify-center">
        <div className="absolute w-full h-full border-8 border-green-400 rounded-full" />
        <div
          className="absolute w-full h-full rounded-full border-8 border-gray-700"
          style={{ clipPath: `inset(0% 0% ${100 - (time / (modes[mode] * 60)) * 100}% 0%)` }}
        />
        <span className="text-4xl md:text-5xl font-mono font-bold text-green-400 z-10">{formatTime(time)}</span>
      </div>

      <div className="flex space-x-6 mt-8">
        <button onClick={() => setTime(modes[mode] * 60)} className="text-gray-400 hover:text-white">
          <FiRefreshCw size={28} md:size={32} />
        </button>
        <button
          onClick={() => setIsActive(!isActive)}
          className="bg-green-500 text-gray-900 p-4 md:p-5 rounded-full"
        >
          {isActive ? <FiPause size={28} md:size={32} /> : <FiPlay size={28} md:size={32} />}
        </button>
        <button disabled className="text-gray-600">
          <FiRefreshCw size={28} md:size={32} />
        </button>
      </div>
    </div>
  );
};

export default Timer;
