import { useState, useEffect } from 'react';
import { motion } from 'framer-motion';
import {
  LuSquareCheck,
  LuClock,
  LuTriangleAlert,
  LuTrendingUp,
  LuCalendar,
  LuStar
} from 'react-icons/lu';
import { Card, Progress } from '../ui';
import { cn } from '../../utils/helpers';

const StatCard = ({ icon: Icon, label, value, change, color, progress }) => {
  return (
    <Card hoverable className="p-5">
      <div className="flex items-start justify-between">
        <div>
          <p className="text-sm font-medium text-gray-500 dark:text-gray-400">{label}</p>
          <p className="text-2xl font-bold text-gray-900 dark:text-white mt-1">{value}</p>
          {change !== undefined && (
            <p className={cn(
              'text-xs font-medium mt-1',
              change >= 0 ? 'text-success-500' : 'text-error-500'
            )}>
              {change >= 0 ? '+' : ''}{change}% from last week
            </p>
          )}
        </div>
        <div className={cn(
          'p-3 rounded-xl',
          color
        )}>
          <Icon className="w-6 h-6 text-white" />
        </div>
      </div>
      {progress && (
        <Progress value={progress} className="mt-4" />
      )}
    </Card>
  );
};

export const DashboardCards = ({ stats }) => {
  const cards = [
    {
      icon: LuSquareCheck,
      label: 'Total Tasks',
      value: stats.total,
      color: 'bg-primary-500'
    },
    {
      icon: LuClock,
      label: 'Pending',
      value: stats.pending,
      color: 'bg-warning-500'
    },
    {
      icon: LuSquareCheck,
      label: 'Completed',
      value: stats.completed,
      color: 'bg-success-500',
      progress: stats.productivity
    },
    {
      icon: LuTriangleAlert,
      label: 'Overdue',
      value: stats.overdue,
      color: 'bg-error-500'
    },
    {
      icon: LuCalendar,
      label: 'Due Today',
      value: stats.today,
      color: 'bg-accent-500'
    },
    {
      icon: LuTrendingUp,
      label: 'Productivity',
      value: `${stats.productivity}%`,
      color: 'bg-gradient-to-br from-primary-500 to-accent-500'
    }
  ];

  return (
    <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-6 gap-4">
      {cards.map((card, index) => (
        <motion.div
          key={card.label}
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: index * 0.05 }}
        >
          <StatCard {...card} />
        </motion.div>
      ))}
    </div>
  );
};

export const WelcomeBanner = ({ user }) => {
  const [time, setTime] = useState(new Date());

  useEffect(() => {
    const timer = setInterval(() => setTime(new Date()), 1000);
    return () => clearInterval(timer);
  }, []);

  const getGreeting = () => {
    const hour = time.getHours();
    if (hour < 12) return 'Good morning';
    if (hour < 18) return 'Good afternoon';
    return 'Good evening';
  };

  return (
    <Card className="p-6 bg-gradient-to-br from-primary-500 to-primary-700 dark:from-primary-600 dark:to-primary-800 border-0 text-white">
      <div className="flex items-center justify-between">
        <div>
          <h2 className="text-2xl font-bold">
            {getGreeting()}, {user?.name || 'User'}!
          </h2>
          <p className="text-primary-100 mt-1">
            Here's what's happening with your tasks today.
          </p>
        </div>
        <div className="text-right">
          <div className="text-3xl font-bold">
            {time.toLocaleTimeString([], { hour: '2-digit', minute: '2-digit' })}
          </div>
          <div className="text-primary-200">
            {time.toLocaleDateString(undefined, { weekday: 'long', month: 'long', day: 'numeric' })}
          </div>
        </div>
      </div>
    </Card>
  );
};
