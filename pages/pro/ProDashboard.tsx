import React from 'react';
import { Link } from 'react-router-dom';
import { Briefcase } from 'lucide-react';

const ProDashboard: React.FC = () => {
  return (
    <div>
      <h1 className="text-4xl font-black uppercase tracking-tighter mb-2">
        Pro Dashboard
      </h1>
      <p className="text-gray-500 dark:text-gray-400 mb-10">
        Your jobs, earnings, and reputation.
      </p>

      <div className="border-2 border-dashed border-gray-200 dark:border-gray-800 rounded-3xl p-16 text-center">
        <p className="text-gray-500 dark:text-gray-400 mb-6">
          No active jobs. Browse available tasks.
        </p>
        <Link
          to="/pro/find-work"
          className="inline-flex items-center space-x-2 px-8 py-4 bg-black dark:bg-white text-white dark:text-black font-bold rounded-full hover:opacity-90 transition-opacity"
        >
          <Briefcase className="w-5 h-5" />
          <span>Find Work</span>
        </Link>
      </div>
    </div>
  );
};

export default ProDashboard;
