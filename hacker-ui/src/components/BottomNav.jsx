import React from 'react';
import { NavLink } from 'react-router-dom';
import { FiHome, FiCheckSquare, FiClock, FiTrendingUp, FiUser } from 'react-icons/fi';

const BottomNav = () => {
  const navItems = [
    { to: '/', icon: <FiHome size={24} />, label: 'Home' },
    { to: '/tasks', icon: <FiCheckSquare size={24} />, label: 'Tasks' },
    { to: '/pomodoro', icon: <FiClock size={24} />, label: 'Timer' },
    { to: '/progress', icon: <FiTrendingUp size={24} />, label: 'Progress' },
    { to: '/profile', icon: <FiUser size={24} />, label: 'Profile' },
  ];

  return (
    <nav className="fixed bottom-0 left-0 right-0 bg-gray-900 text-gray-300 border-t border-gray-700">
      <div className="flex justify-around max-w-screen-md mx-auto">
        {navItems.map((item) => (
          <NavLink
            key={item.to}
            to={item.to}
            className={({ isActive }) =>
              `flex flex-col items-center justify-center w-full pt-2 pb-1 text-xs transition-colors duration-200 ${
                isActive ? 'text-green-400' : 'hover:text-green-400'
              }`
            }
          >
            {item.icon}
            <span className="mt-1">{item.label}</span>
          </NavLink>
        ))}
      </div>
    </nav>
  );
};

export default BottomNav;
