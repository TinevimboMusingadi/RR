import React from 'react';
import { Link } from 'react-router-dom';
import { PlusCircle } from 'lucide-react';

const PosterDashboard: React.FC = () => {
  return (
    <div>
      <h1 className="text-4xl font-black uppercase tracking-tighter mb-2">
        My Dashboard
      </h1>
      <p className="text-gray-500 dark:text-gray-400 mb-10">
        Manage your posted tasks and track progress.
      </p>

      <div className="border-2 border-dashed border-gray-200 dark:border-gray-800 rounded-3xl p-16 text-center">
        <p className="text-gray-500 dark:text-gray-400 mb-6">
          No tasks yet. Post your first task to get started.
        </p>
        <Link
          to="/poster/post-task"
          className="inline-flex items-center space-x-2 px-8 py-4 bg-black dark:bg-white text-white dark:text-black font-bold rounded-full hover:opacity-90 transition-opacity"
        >
          <PlusCircle className="w-5 h-5" />
          <span>Post a Task</span>
        </Link>
      </div>
    </div>
  );
};

export default PosterDashboard;
