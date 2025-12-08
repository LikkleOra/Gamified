import React from 'react';
import { FiCheckSquare, FiSquare } from 'react-icons/fi';

const TaskItem = ({ task, completed, onToggle }) => (
  <div className="flex items-center justify-between bg-gray-800 p-3 rounded-lg mb-2">
    <span className={completed ? 'line-through text-gray-500' : ''}>{task}</span>
    <button onClick={onToggle} className="text-green-400">
      {completed ? <FiCheckSquare size={20} /> : <FiSquare size={20} />}
    </button>
  </div>
);

const DailyTasks = () => {
  const [tasks, setTasks] = React.useState([
    { task: 'Complete 3 coding challenges', completed: true },
    { task: 'Read 2 articles on new tech', completed: false },
    { task: 'Meditate for 10 minutes', completed: true },
  ]);

  const toggleTask = (index) => {
    const newTasks = [...tasks];
    newTasks[index].completed = !newTasks[index].completed;
    setTasks(newTasks);
  };

  const completedTasks = tasks.filter(t => t.completed).length;
  const progress = (completedTasks / tasks.length) * 100;

  return (
    <div className="bg-gray-900 p-4 rounded-lg border border-gray-700">
      <h2 className="text-lg font-bold text-green-400 mb-4">Daily Tasks</h2>
      <div className="w-full bg-gray-700 rounded-full h-2.5 mb-4">
        <div className="bg-green-400 h-2.5 rounded-full" style={{ width: `${progress}%` }}></div>
      </div>
      <div>
        {tasks.map((task, index) => (
          <TaskItem key={index} {...task} onToggle={() => toggleTask(index)} />
        ))}
      </div>
    </div>
  );
};

export default DailyTasks;
