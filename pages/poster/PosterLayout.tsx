import React from 'react';
import { Outlet, Link, useLocation } from 'react-router-dom';
import { useAuth } from '../../contexts/AuthContext';
import { LayoutDashboard, PlusCircle, LogOut } from 'lucide-react';

const PosterLayout: React.FC = () => {
  const { user, logout } = useAuth();
  const location = useLocation();

  const navItems = [
    { path: '/poster', label: 'Dashboard', icon: LayoutDashboard },
    { path: '/poster/post-task', label: 'Post Task', icon: PlusCircle },
  ];

  return (
    <div className="min-h-screen bg-cream-50 dark:bg-[#0a0a0a] text-black dark:text-white flex">
      <aside className="w-64 border-r border-gray-200 dark:border-gray-800 p-6 flex flex-col">
        <Link to="/" className="flex items-center space-x-2 mb-10">
          <div className="w-10 h-10 bg-black dark:bg-white flex items-center justify-center rounded-lg">
            <span className="text-white dark:text-black font-bold text-xl">RR</span>
          </div>
          <span className="text-xl font-black tracking-tighter">RESE RESE</span>
        </Link>

        <nav className="space-y-2">
          {navItems.map((item) => {
            const Icon = item.icon;
            const isActive =
              item.path === '/poster'
                ? location.pathname === '/poster'
                : location.pathname.startsWith(item.path);

            return (
              <Link
                key={item.path}
                to={item.path}
                className={`flex items-center space-x-3 px-4 py-3 rounded-xl font-medium transition-colors ${
                  isActive
                    ? 'bg-black dark:bg-white text-white dark:text-black'
                    : 'text-gray-600 dark:text-gray-400 hover:bg-gray-100 dark:hover:bg-gray-800'
                }`}
              >
                <Icon className="w-5 h-5" />
                <span>{item.label}</span>
              </Link>
            );
          })}
        </nav>

        <div className="mt-auto pt-6 border-t border-gray-200 dark:border-gray-800">
          <p className="text-sm text-gray-500 dark:text-gray-400 truncate px-4 mb-2">
            {user?.email}
          </p>
          <button
            onClick={logout}
            className="flex items-center space-x-3 px-4 py-3 w-full rounded-xl text-gray-600 dark:text-gray-400 hover:bg-gray-100 dark:hover:bg-gray-800 hover:text-black dark:hover:text-white transition-colors"
          >
            <LogOut className="w-5 h-5" />
            <span>Sign out</span>
          </button>
        </div>
      </aside>

      <main className="flex-1 p-8 overflow-auto">
        <Outlet />
      </main>
    </div>
  );
};

export default PosterLayout;
