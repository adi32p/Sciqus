import React from 'react';
import { HiMenu } from 'react-icons/hi';

interface HeaderProps {
  onToggleSidebar: () => void;
}

const Header: React.FC<HeaderProps> = ({ onToggleSidebar }) => {
  return (
    <header className="bg-white shadow-sm border-b border-gray-200 h-16 fixed top-0 left-0 right-0 z-50">
      <div className="flex items-center justify-between h-full px-4 lg:px-6">
        {/* Mobile hamburger menu */}
        <button
          onClick={onToggleSidebar}
          className="lg:hidden p-2 text-gray-600 hover:text-gray-900 hover:bg-gray-100 rounded-lg transition-colors"
          aria-label="Toggle sidebar"
        >
          <HiMenu className="h-6 w-6" />
        </button>

        {/* Logo/Title */}
        <div className="flex items-center lg:ml-0">
          <h1 className="text-xl font-bold text-gray-900">Modern Dashboard</h1>
        </div>

        {/* Header actions */}
        <div className="flex items-center gap-4">
          <button className="px-4 py-2 bg-blue-600 text-white rounded-lg hover:bg-blue-700 transition-colors">
            Action
          </button>
        </div>
      </div>
    </header>
  );
};

export default Header;