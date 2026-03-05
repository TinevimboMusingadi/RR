import React from 'react';

const PostTask: React.FC = () => {
  return (
    <div>
      <h1 className="text-4xl font-black uppercase tracking-tighter mb-2">
        Post a Task
      </h1>
      <p className="text-gray-500 dark:text-gray-400 mb-10">
        Describe what you need done. We&apos;ll match you with local pros.
      </p>

      <div className="border-2 border-gray-200 dark:border-gray-800 rounded-3xl p-12 max-w-2xl">
        <p className="text-gray-500 dark:text-gray-400">
          Task creation form coming soon.
        </p>
      </div>
    </div>
  );
};

export default PostTask;
