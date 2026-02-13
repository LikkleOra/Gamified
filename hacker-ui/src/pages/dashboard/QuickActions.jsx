import React from 'react';
import { FiPlus, FiBarChart2, FiUsers, FiSettings } from 'react-icons/fi';
import { Link } from 'react-router-dom';

const QuickActions = () => {
  const actions = [
    { to: '/tasks/new', icon: <FiPlus />, label: 'New Task' },
    { to: '/progress', icon: <FiBarChart2 />, label: 'Analytics' },
    { to: '/clan', icon: <FiUsers />, label: 'Clan' },
    { to: '/settings', icon: <FiSettings />, label: 'Settings' },
  ];

  return (
    <div className="bg-gray-900 p-4 rounded-lg border border-gray-700 mt-4">
      <h2 className="text-lg font-bold text-green-400 mb-4">Quick Actions</h2>
      <div className="grid grid-cols-2 sm:grid-cols-4 gap-4">
        {actions.map((action) => (
          <Link
            key={action.label}
            to={action.to}
            className="flex flex-col items-center justify-center bg-gray-800 p-4 rounded-lg hover:bg-gray-700 transition-colors"
          >
            <div className="text-green-400 mb-2">{React.cloneElement(action.icon, { size: 28 })}</div>
            <span className="text-sm text-gray-300">{action.label}</span>
          </Link>
        ))}
      </div>
    </div>
  );
};

export default QuickActions;
