import { motion } from 'framer-motion';
import { useState } from 'react';
import CalendarView from '../components/calendar/Calendar';

export const Calendar = () => {
  return (
    <motion.div
      initial={{ opacity: 0 }}
      animate={{ opacity: 1 }}
      className="space-y-6 pb-8"
    >
      <div>
        <h1 className="text-2xl font-bold text-gray-900 dark:text-white">Calendar</h1>
        <p className="text-gray-500 dark:text-gray-400 mt-1">
          View and manage your tasks by date
        </p>
      </div>

      <CalendarView />
    </motion.div>
  );
};
