'use client';

import { useState } from 'react';
import { FcGoogle } from 'react-icons/fc';
import { FiLock } from 'react-icons/fi';
import { AiOutlineMail } from 'react-icons/ai';
import { useRouter } from 'next/navigation';

export default function Login() {
  const [email, setEmail] = useState('');
  const [password, setPassword] = useState('');
  const [isSubmitting, setIsSubmitting] = useState(false);
  const [error, setError] = useState('');
  const router = useRouter();

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setIsSubmitting(true);
    setError('');

    try {
      const response = await fetch('http://localhost:8000/api/v1/users/login', {
        method: 'POST',
        headers: {
          'Content-Type': 'application/json',
        },
        body: JSON.stringify({
          email,
          password // Send plain password, backend will handle bcrypt comparison
        }),
      });

      const data = await response.json();

      if (!response.ok) {
        throw new Error(data.message || 'Invalid credentials');
      }

      // Store auth data
      if (data.token) {
        localStorage.setItem('auth_token', data.token);
        localStorage.setItem('user', JSON.stringify(data.user));
        router.push('/client/dashboard');
      }
      
    } catch (err) {
      console.error('Login error:', err);
      setError(err instanceof Error ? err.message : 'Invalid email or password');
    } finally {
      setIsSubmitting(false);
    }
  };

  const handleGoogleLogin = () => {
    console.log('Google login clicked');
    // Implement Google login logic here
  };

  return (
    <div className='max-w-[1200px] mx-auto sm:px-4 '>
      <div className="flex flex-col min-h-[90vh] justify-between items-center text-left mt-10">
        <div className="bg-white shadow-md rounded-lg p-8 md:p-8 w-full max-w-md sm:max-w-lg lg:max-w-[1200px]">
          <h2 className="text-[#004D49] text-[32px] dmSerif  md:text-[32px] font-normal leading-[130%] mb-2">
            Seamless Access to Your Coaching Journey <span className="wave"></span>
          </h2>
          <p className="text-[#58545E] text-base inter md:text-lg font-normal leading-[180%] w-full sm:w-[60%] mb-6 md:mb-10">
            Log in to explore expert coaches, book sessions, and take the first step toward achieving your personal goals.
          </p>
          
          {error && (
            <div className="bg-red-100 border border-red-400 text-red-700 px-4 py-3 rounded mb-4">
              {error}
            </div>
          )}

          <form className="w-full" onSubmit={handleSubmit}>
            <div className="mb-4 md:mb-6 text-left">
              <label className="block text-gray-600 inter mb-1">Email</label>
              <div className="flex items-center border border-gray-300 rounded-lg px-3 py-2 bg-[rgba(230,237,237,0.5)]">
                <AiOutlineMail className="text-gray-500" />
                <input
                  type="email"
                  placeholder="Example@email.com"
                  className="ml-2 flex-1 bg-transparent outline-none"
                  value={email}
                  onChange={(e) => setEmail(e.target.value)}
                  required
                />
              </div>
            </div>
            <div className="mb-4 md:mb-6 text-left">
              <label className="block text-gray-600 inter mb-1">Password</label>
              <div className="flex items-center border border-gray-300 rounded-lg px-3 py-2 bg-[rgba(230,237,237,0.5)]">
                <FiLock className="text-gray-500" />
                <input
                  // type="password"
                  placeholder="At least 8 characters"
                  className="ml-2 flex-1 bg-transparent outline-none"
                  value={password}
                  onChange={(e) => setPassword(e.target.value)}
                  required
                />
              </div>
            </div>
            <button
              type="submit"
              disabled={isSubmitting}
              className="w-full bg-[#FFF] inter rounded-lg border border-[#004D49] hover:text-white py-2 hover:bg-[#004D49] transition disabled:opacity-50 disabled:cursor-not-allowed"
            >
              {isSubmitting ? 'Logging in...' : 'Log in'}
            </button>
            <div className="my-4 md:my-6 flex items-center justify-center">
              <span className="border-t border-[#CFDFE2] w-full"></span>
              <span className="mx-2 text-gray-500">Or</span>
              <span className="border-t border-[#CFDFE2] w-full"></span>
            </div>
            <button 
              type="button"
              className="w-full flex items-center justify-center inter border border-gray-300 py-2 rounded-lg hover:bg-gray-200 transition"
              onClick={handleGoogleLogin}
            >
              <FcGoogle className="mr-2" /> Sign in with Google
            </button>
          </form>
          <p className="text-center mt-4 text-gray-600">
            Don't have an account? <a href="/client/auth/sign-up" className="text-teal-600 hover:underline inter">Sign up</a>
          </p>
        </div>
        <div className="mt-6 md:mt-10 mb-10">
          <p className="text-[#58545E] text-center text-sm md:text-base inter">© 2025 ALL RIGHTS RESERVED</p>
        </div>
      </div>
    </div>
  );
}