import { useState } from 'react';
import { Link, useNavigate } from 'react-router-dom';
import { motion } from 'framer-motion';
import { LuMail, LuArrowLeft, LuSquareCheck } from 'react-icons/lu';
import { Button, Input } from '../components/ui';
import { toastSuccess } from '../components/ui/Toast';

export const ForgotPassword = () => {
  const navigate = useNavigate();
  const [email, setEmail] = useState('');
  const [errors, setErrors] = useState({});
  const [loading, setLoading] = useState(false);
  const [submitted, setSubmitted] = useState(false);

  const handleSubmit = async (e) => {
    e.preventDefault();

    if (!email) {
      setErrors({ email: 'Email is required' });
      return;
    }

    setLoading(true);
    setTimeout(() => {
      setSubmitted(true);
      toastSuccess('Password reset email sent!');
      setLoading(false);
    }, 1500);
  };

  return (
    <div className="min-h-screen flex items-center justify-center p-8 bg-gray-50 dark:bg-gray-950">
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

          {!submitted ? (
            <>
              <h2 className="text-2xl font-bold text-gray-900 dark:text-white">Forgot password?</h2>
              <p className="text-gray-500 dark:text-gray-400 mt-2">
                No worries, we'll send you reset instructions.
              </p>
            </>
          ) : (
            <>
              <div className="w-16 h-16 bg-success-100 dark:bg-success-900/30 rounded-full flex items-center justify-center mx-auto mb-4">
                <LuSquareCheck className="w-8 h-8 text-success-500" />
              </div>
              <h2 className="text-2xl font-bold text-gray-900 dark:text-white">Check your email</h2>
              <p className="text-gray-500 dark:text-gray-400 mt-2">
                We sent a password reset link to <br />
                <span className="font-medium text-gray-900 dark:text-white">{email}</span>
              </p>
            </>
          )}
        </div>

        {!submitted ? (
          <form onSubmit={handleSubmit} className="space-y-4">
            <Input
              label="Email"
              type="email"
              value={email}
              onChange={(e) => setEmail(e.target.value)}
              placeholder="Enter your email"
              icon={LuMail}
              error={errors.email}
            />

            <Button type="submit" className="w-full" loading={loading}>
              Reset Password
            </Button>
          </form>
        ) : (
          <div className="space-y-4">
            <p className="text-sm text-gray-500 dark:text-gray-400 text-center">
              Didn't receive the email? Check your spam folder, or try another email address.
            </p>
            <Button
              variant="secondary"
              className="w-full"
              onClick={() => setSubmitted(false)}
            >
              Try another email
            </Button>
          </div>
        )}

        <div className="mt-6 text-center">
          <Link
            to="/login"
            className="inline-flex items-center gap-2 text-sm text-gray-600 dark:text-gray-400 hover:text-gray-900 dark:hover:text-white"
          >
            <LuArrowLeft className="w-4 h-4" />
            Back to login
          </Link>
        </div>
      </motion.div>
    </div>
  );
};
