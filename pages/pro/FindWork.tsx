import React from 'react';

const FindWork: React.FC = () => {
  return (
    <div>
      <h1 className="text-4xl font-black uppercase tracking-tighter mb-2">
        Find Work
      </h1>
      <p className="text-gray-500 dark:text-gray-400 mb-10">
        Browse tasks in your suburb. Get matched and get paid.
      </p>

      <div className="border-2 border-gray-200 dark:border-gray-800 rounded-3xl p-12 max-w-2xl">
        <p className="text-gray-500 dark:text-gray-400">
          Task listings coming soon.
        </p>
      </div>
    </div>
  );
};

export default FindWork;
