import React from 'react';
import { FiPlus, FiMoreVertical } from 'react-icons/fi';

const TimerTaskList = () => {
  const tasks = [
    { task: 'Design the new API schema', completed: false },
    { task: 'Refactor the authentication module', completed: false },
    { task: 'Write unit tests for the user service', completed: false },
  ];

  return (
    <div className="bg-gray-900 p-4 rounded-lg border border-gray-700 mt-8 w-full max-w-md">
      <div className="flex justify-between items-center mb-4">
        <h2 className="text-lg font-bold text-green-400">Task List</h2>
        <button className="text-green-400 hover:text-white">
          <FiPlus size={20} />
        </button>
      </div>
      <div>
        {tasks.map((item, index) => (
          <div key={index} className="flex items-center justify-between bg-gray-800 p-3 rounded-lg mb-2">
            <span>{item.task}</span>
            <button className="text-gray-400 hover:text-white">
              <FiMoreVertical size={20} />
            </button>
          </div>
        ))}
      </div>
    </div>
  );
};

export default TimerTaskList;
