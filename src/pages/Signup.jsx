import { useState } from 'react';
import { Link, useNavigate } from 'react-router-dom';
import { motion } from 'framer-motion';
import { LuMail, LuLock, LuUser, LuGithub, LuTwitter } from 'react-icons/lu';
import { FcGoogle } from 'react-icons/fc';
import { Button, Input } from '../components/ui';
import { useAuth } from '../context/AuthContext';
import { toastSuccess, toastError } from '../components/ui/Toast';
import { cn } from '../utils/helpers';

export const Signup = () => {
  const navigate = useNavigate();
  const { login } = useAuth();
  const [name, setName] = useState('');
  const [email, setEmail] = useState('');
  const [password, setPassword] = useState('');
  const [confirmPassword, setConfirmPassword] = useState('');
  const [errors, setErrors] = useState({});
  const [loading, setLoading] = useState(false);
  const [agreed, setAgreed] = useState(false);

  const handleSubmit = async (e) => {
    e.preventDefault();
    const newErrors = {};

    if (!name) newErrors.name = 'Name is required';
    if (!email) newErrors.email = 'Email is required';
    if (!password) newErrors.password = 'Password is required';
    if (password.length < 8) newErrors.password = 'Password must be at least 8 characters';
    if (password !== confirmPassword) newErrors.confirmPassword = 'Passwords do not match';
    if (!agreed) newErrors.agreed = 'You must agree to the terms';

    if (Object.keys(newErrors).length > 0) {
      setErrors(newErrors);
      return;
    }

    setLoading(true);
    setTimeout(() => {
      login({ email, name });
      toastSuccess('Account created successfully!');
      navigate('/');
      setLoading(false);
    }, 1000);
  };

  const handleSocialSignup = (provider) => {
    login({ email: `user@${provider}.com`, name: `${provider} User` });
    toastSuccess(`Signed up with ${provider}`);
    navigate('/');
  };

  return (
    <div className="min-h-screen flex">
      <div className="hidden lg:flex lg:w-1/2 relative overflow-hidden bg-gradient-to-br from-accent-500 via-primary-600 to-primary-700">
        <div className="absolute inset-0">
          <div className="absolute top-1/4 right-0 w-96 h-96 bg-white/10 rounded-full translate-x-1/2" />
          <div className="absolute bottom-0 left-1/4 w-64 h-64 bg-white/10 rounded-full" />
          <div className="absolute top-0 left-1/2 w-48 h-48 bg-white/10 rounded-full -translate-x-1/2 -translate-y-1/2" />
        </div>
        <div className="relative z-10 flex flex-col justify-center items-center p-12 text-white">
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.2 }}
          >
            <h1 className="text-4xl font-bold mb-4">Start Your Journey</h1>
            <p className="text-lg text-primary-100 max-w-md text-center">
              Join thousands of users who have transformed their productivity with TaskFlow Pro.
            </p>
          </motion.div>
        </div>
      </div>

      <div className="flex-1 flex items-center justify-center p-8 bg-gray-50 dark:bg-gray-950">
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          className="w-full max-w-md"
        >
          <div className="text-center mb-8">
            <Link to="/" className="inline-flex items-center gap-2 mb-6">
              <div className="w-10 h-10 bg-gradient-to-br from-primary-500 to-accent-500 rounded-xl flex items-center justify-center">
                <span className="text-white font-bold text-lg">T</span>
              </div>
              <span className="text-xl font-semibold text-gray-900 dark:text-white">TaskFlow</span>
            </Link>
            <h2 className="text-2xl font-bold text-gray-900 dark:text-white">Create an account</h2>
            <p className="text-gray-500 dark:text-gray-400 mt-2">
              Get started with your free account
            </p>
          </div>

          <form onSubmit={handleSubmit} className="space-y-4">
            <Input
              label="Full Name"
              type="text"
              value={name}
              onChange={(e) => setName(e.target.value)}
              placeholder="Enter your name"
              icon={LuUser}
              error={errors.name}
            />

            <Input
              label="Email"
              type="email"
              value={email}
              onChange={(e) => setEmail(e.target.value)}
              placeholder="Enter your email"
              icon={LuMail}
              error={errors.email}
            />

            <Input
              label="Password"
              type="password"
              value={password}
              onChange={(e) => setPassword(e.target.value)}
              placeholder="Create a password"
              icon={LuLock}
              error={errors.password}
            />

            <Input
              label="Confirm Password"
              type="password"
              value={confirmPassword}
              onChange={(e) => setConfirmPassword(e.target.value)}
              placeholder="Confirm your password"
              icon={LuLock}
              error={errors.confirmPassword}
            />

            <label className="flex items-start gap-3 cursor-pointer">
              <input
                type="checkbox"
                checked={agreed}
                onChange={(e) => setAgreed(e.target.checked)}
                className="w-4 h-4 mt-1 rounded border-gray-300"
              />
              <span className="text-sm text-gray-600 dark:text-gray-400">
                I agree to the{' '}
                <a href="#" className="text-primary-500 hover:text-primary-600">
                  Terms of Service
                </a>{' '}
                and{' '}
                <a href="#" className="text-primary-500 hover:text-primary-600">
                  Privacy Policy
                </a>
              </span>
            </label>
            {errors.agreed && <p className="text-error-500 text-sm">{errors.agreed}</p>}

            <Button type="submit" className="w-full" loading={loading}>
              Create Account
            </Button>
          </form>

          <div className="my-6 flex items-center">
            <div className="flex-1 border-t border-gray-200 dark:border-gray-700" />
            <span className="px-4 text-sm text-gray-500">or sign up with</span>
            <div className="flex-1 border-t border-gray-200 dark:border-gray-700" />
          </div>

          <div className="grid grid-cols-3 gap-3">
            <Button
              variant="secondary"
              onClick={() => handleSocialSignup('google')}
              className="w-full"
            >
              <FcGoogle className="w-5 h-5" />
            </Button>
            <Button
              variant="secondary"
              onClick={() => handleSocialSignup('github')}
              className="w-full"
            >
              <LuGithub className="w-5 h-5" />
            </Button>
            <Button
              variant="secondary"
              onClick={() => handleSocialSignup('twitter')}
              className="w-full"
            >
              <LuTwitter className="w-5 h-5" />
            </Button>
          </div>

          <p className="text-center text-sm text-gray-500 dark:text-gray-400 mt-6">
            Already have an account?{' '}
            <Link to="/login" className="text-primary-500 hover:text-primary-600 font-medium">
              Sign in
            </Link>
          </p>
        </motion.div>
      </div>
    </div>
  );
};
