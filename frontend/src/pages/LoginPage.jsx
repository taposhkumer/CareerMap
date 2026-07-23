import React, { useContext, useState } from 'react';
import { assets } from '../assets/assets';
import { useNavigate } from 'react-router-dom';
import { AppContent } from '../context/AppContext';
import axios from 'axios';
import { toast } from 'react-toastify';

const Login = () => {
  const navigate = useNavigate();
  const { backendurl, setIsLoggedin, getUserData } = useContext(AppContent);

  const [state, setState] = useState('Sign Up'); // 'Sign Up' or 'Login'
  const [name, setName] = useState('');
  const [email, setEmail] = useState('');
  const [password, setPassword] = useState('');
  const [loading, setLoading] = useState(false); // prevent multiple submissions

  const resetFields = () => {
    setName('');
    setEmail('');
    setPassword('');
  };

  const onSubmitHandler = async (e) => {
    e.preventDefault();
    setLoading(true);

    try {
      axios.defaults.withCredentials = true;

      if (state === 'Sign Up') {
        const { data } = await axios.post(`${backendurl}/api/auth/register`, {
          name,
          email,
          password,
        });

        if (data.success) {
          setIsLoggedin(true);
          toast.success('Account created successfully!'); // show toast first

          try {
            await getUserData(); // fetch user info
          } catch (err) {
            console.error(err);
          }

          resetFields();
          navigate('/');
        } else {
          toast.error(data.message);
        }
      } else {
        const { data } = await axios.post(`${backendurl}/api/auth/login`, {
          email,
          password,
        });

        if (data.success) {
          setIsLoggedin(true);
          toast.success('Login successful!');

          try {
            await getUserData();
          } catch (err) {
            console.error(err);
          }

          resetFields();
          navigate('/');
        } else {
          toast.error(error.message);
        }
      }
    } catch (error) {
      toast.error(error.response?.data?.message || 'Something went wrong!');
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="flex items-center justify-center min-h-screen px-6 sm:px-0 bg-gradient-to-br from-blue-200 to-purple-400">
      {/* Logo */}
      <img
        onClick={() => navigate('/')}
        src={assets.logo}
        alt="logo"
        className="absolute left-5 sm:left-20 top-10 sm:w-32 cursor-pointer"
      />

      {/* Form Box */}
      <div className="bg-slate-900 p-10 rounded-lg shadow-lg w-full sm:w-96 text-white">
        <h2 className="text-3xl font-semibold text-center mb-3">
          {state === 'Sign Up' ? 'Create Account' : 'Login'}
        </h2>
        <p className="text-center text-sm mb-6 text-gray-300">
          {state === 'Sign Up' ? 'Create your account' : 'Login to your account!'}
        </p>

        {/* Form */}
        <form onSubmit={onSubmitHandler} className="space-y-4">
          {/* Full Name (only in Sign Up) */}
          {state === 'Sign Up' && (
            <div className="flex items-center gap-3 w-full px-4 py-2.5 rounded-full bg-gray-800">
              <img src={assets.person_icon} alt="person" className="w-5 h-5" />
              <input
                type="text"
                value={name}
                onChange={(e) => setName(e.target.value)}
                placeholder="Full Name"
                className="bg-transparent outline-none w-full text-white placeholder-gray-400"
                required
              />
            </div>
          )}

          {/* Email */}
          <div className="flex items-center gap-3 w-full px-4 py-2.5 rounded-full bg-gray-800">
            <img src={assets.mail_icon} alt="email" className="w-5 h-5" />
            <input
              type="email"
              value={email}
              onChange={(e) => setEmail(e.target.value)}
              placeholder="Email id"
              className="bg-transparent outline-none w-full text-white placeholder-gray-400"
              required
            />
          </div>

          {/* Password */}
          <div className="flex items-center gap-3 w-full px-4 py-2.5 rounded-full bg-gray-800">
            <img src={assets.lock_icon} alt="lock" className="w-5 h-5" />
            <input
              type="password"
              value={password}
              onChange={(e) => setPassword(e.target.value)}
              placeholder="Password"
              className="bg-transparent outline-none w-full text-white placeholder-gray-400"
              required
            />
          </div>

          {/* Forgot password */}
          <p
            onClick={() => navigate('/reset-password')}
            className="text-indigo-400 cursor-pointer text-sm text-right"
          >
            Forgot password?
          </p>

          {/* Submit Button */}
          <button
            type="submit"
            disabled={loading}
            className={`w-full py-2.5 rounded-full bg-gradient-to-r from-indigo-500 to-indigo-900 text-white font-medium transition ${
              loading ? 'opacity-50 cursor-not-allowed' : 'hover:from-indigo-600 hover:to-indigo-800'
            }`}
          >
            {loading ? 'Processing...' : state}
          </button>
        </form>

        {/* Switch Login/SignUp */}
        <p className="text-gray-400 text-center text-xs mt-4">
          {state === 'Sign Up' ? "Already have an account? " : "Don't have an account? "}
          <span
            onClick={() => setState(state === 'Sign Up' ? 'Login' : 'Sign Up')}
            className="text-blue-400 cursor-pointer underline ml-1"
          >
            {state === 'Sign Up' ? 'Login here' : 'Sign Up here'}
          </span>
        </p>
      </div>
    </div>
  );
};

export default Login;
