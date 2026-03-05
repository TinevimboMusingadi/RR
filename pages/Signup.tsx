import React, { useState } from 'react';
import { Link, useNavigate } from 'react-router-dom';
import { useAuth } from '../contexts/AuthContext';
import type { UserRole } from '../contexts/AuthContext';

const Signup: React.FC = () => {
  const [email, setEmail] = useState('');
  const [password, setPassword] = useState('');
  const [name, setName] = useState('');
  const [role, setRole] = useState<UserRole>('poster');
  const [error, setError] = useState('');
  const { signup, loading } = useAuth();
  const navigate = useNavigate();

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setError('');

    if (!email.trim() || !password) {
      setError('Please enter email and password.');
      return;
    }

    if (password.length < 6) {
      setError('Password must be at least 6 characters.');
      return;
    }

    try {
      await signup(email, password, role, name.trim() || undefined);
      const redirectPath = role === 'poster' ? '/poster' : '/pro';
      navigate(redirectPath, { replace: true });
    } catch (err) {
      setError('Signup failed. Please try again.');
    }
  };

  return (
    <div className="min-h-screen flex items-center justify-center bg-cream-50 dark:bg-[#0a0a0a] text-black dark:text-white px-4 py-12">
      <div className="w-full max-w-md">
        <Link
          to="/"
          className="inline-flex items-center space-x-2 mb-12 text-gray-600 dark:text-gray-400 hover:text-black dark:hover:text-white transition-colors"
        >
          <div className="w-8 h-8 bg-black dark:bg-white flex items-center justify-center rounded">
            <span className="text-white dark:text-black font-bold text-sm">RR</span>
          </div>
          <span className="font-bold tracking-tight">Rese Rese</span>
        </Link>

        <h1 className="text-4xl font-black uppercase tracking-tighter mb-2">
          Create account
        </h1>
        <p className="text-gray-500 dark:text-gray-400 mb-10">
          Join Harare&apos;s premier gig network.
        </p>

        <form onSubmit={handleSubmit} className="space-y-6">
          {error && (
            <div className="p-4 bg-red-50 dark:bg-red-900/20 text-red-600 dark:text-red-400 rounded-xl text-sm">
              {error}
            </div>
          )}

          <div>
            <label
              htmlFor="name"
              className="block text-sm font-bold uppercase tracking-wider text-gray-600 dark:text-gray-400 mb-2"
            >
              Name (optional)
            </label>
            <input
              id="name"
              type="text"
              value={name}
              onChange={(e) => setName(e.target.value)}
              placeholder="Your name"
              className="w-full px-6 py-4 bg-white dark:bg-gray-900 border-2 border-gray-200 dark:border-gray-800 rounded-xl focus:outline-none focus:border-black dark:focus:border-white transition-colors"
            />
          </div>

          <div>
            <label
              htmlFor="email"
              className="block text-sm font-bold uppercase tracking-wider text-gray-600 dark:text-gray-400 mb-2"
            >
              Email
            </label>
            <input
              id="email"
              type="email"
              value={email}
              onChange={(e) => setEmail(e.target.value)}
              placeholder="you@example.com"
              className="w-full px-6 py-4 bg-white dark:bg-gray-900 border-2 border-gray-200 dark:border-gray-800 rounded-xl focus:outline-none focus:border-black dark:focus:border-white transition-colors"
              autoComplete="email"
              required
            />
          </div>

          <div>
            <label
              htmlFor="password"
              className="block text-sm font-bold uppercase tracking-wider text-gray-600 dark:text-gray-400 mb-2"
            >
              Password
            </label>
            <input
              id="password"
              type="password"
              value={password}
              onChange={(e) => setPassword(e.target.value)}
              placeholder="At least 6 characters"
              className="w-full px-6 py-4 bg-white dark:bg-gray-900 border-2 border-gray-200 dark:border-gray-800 rounded-xl focus:outline-none focus:border-black dark:focus:border-white transition-colors"
              autoComplete="new-password"
              required
            />
          </div>

          <div>
            <label className="block text-sm font-bold uppercase tracking-wider text-gray-600 dark:text-gray-400 mb-3">
              I am a
            </label>
            <div className="flex gap-4">
              <button
                type="button"
                onClick={() => setRole('poster')}
                className={`flex-1 p-4 border-2 rounded-xl text-center font-bold transition-all ${
                  role === 'poster'
                    ? 'border-black dark:border-white bg-black dark:bg-white text-white dark:text-black'
                    : 'border-gray-200 dark:border-gray-800 hover:border-gray-300 dark:hover:border-gray-700'
                }`}
              >
                Task Poster
              </button>
              <button
                type="button"
                onClick={() => setRole('pro')}
                className={`flex-1 p-4 border-2 rounded-xl text-center font-bold transition-all ${
                  role === 'pro'
                    ? 'border-black dark:border-white bg-black dark:bg-white text-white dark:text-black'
                    : 'border-gray-200 dark:border-gray-800 hover:border-gray-300 dark:hover:border-gray-700'
                }`}
              >
                Pro / Worker
              </button>
            </div>
          </div>

          <button
            type="submit"
            disabled={loading}
            className="w-full py-5 bg-black dark:bg-white text-white dark:text-black font-black rounded-xl hover:opacity-90 transition-opacity disabled:opacity-50 uppercase tracking-widest"
          >
            {loading ? 'Creating account...' : 'Sign up'}
          </button>
        </form>

        <p className="mt-8 text-center text-gray-500 dark:text-gray-400 text-sm">
          Already have an account?{' '}
          <Link to="/login" className="font-bold text-black dark:text-white hover:underline">
            Sign in
          </Link>
        </p>
      </div>
    </div>
  );
};

export default Signup;
