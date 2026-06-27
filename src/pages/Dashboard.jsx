import { useState, useEffect } from 'react';
import { motion } from 'framer-motion';
import { format } from 'date-fns';
import { LuArrowRight, LuCalendar, LuSquareCheck, LuClock, LuTriangleAlert } from 'react-icons/lu';
import { WelcomeBanner, DashboardCards } from '../components/dashboard/DashboardCards';
import { DashboardCharts } from '../components/dashboard/DashboardCharts';
import { TaskCard } from '../components/tasks/TaskCard';
import { Card, Button, Badge } from '../components/ui';
import { useTask } from '../context/TaskContext';
import { useAuth } from '../context/AuthContext';
import { TASK_STATUS, PRIORITY_CONFIG } from '../data/constants';
import { getDueDateLabel, cn } from '../utils/helpers';

export const Dashboard = () => {
  const { tasks, getStats, deleteTask, duplicateTask, archiveTask, toggleComplete, toggleFavorite } = useTask();
  const { user } = useAuth();
  const stats = getStats();

  const recentTasks = tasks
    .sort((a, b) => new Date(b.createdAt) - new Date(a.createdAt))
    .slice(0, 5);

  const todayTasks = tasks.filter(task => {
    if (!task.dueDate) return false;
    const taskDate = new Date(task.dueDate);
    const today = new Date();
    return taskDate.toDateString() === today.toDateString();
  }).slice(0, 5);

  const overdueTasks = tasks.filter(task => {
    if (!task.dueDate || task.status === TASK_STATUS.COMPLETED) return false;
    const taskDate = new Date(task.dueDate);
    const today = new Date();
    today.setHours(0, 0, 0, 0);
    return taskDate < today;
  }).slice(0, 5);

  return (
    <div className="space-y-6 pb-8">
      <WelcomeBanner user={user} />

      <DashboardCards stats={stats} />

      <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.2 }}
          className="lg:col-span-2"
        >
          <Card className="p-6">
            <div className="flex items-center justify-between mb-4">
              <h3 className="text-lg font-semibold text-gray-900 dark:text-white flex items-center gap-2">
                <LuCalendar className="w-5 h-5 text-primary-500" />
                Due Today
              </h3>
              <Button variant="ghost" size="sm">
                View All
                <LuArrowRight className="w-4 h-4 ml-1" />
              </Button>
            </div>
            <div className="space-y-3">
              {todayTasks.length === 0 ? (
                <div className="text-center py-8 text-gray-500 dark:text-gray-400">
                  No tasks due today
                </div>
              ) : (
                todayTasks.map(task => (
                  <TaskCard
                    key={task.id}
                    task={task}
                    view="list"
                    onToggleComplete={toggleComplete}
                    onToggleFavorite={toggleFavorite}
                    onDelete={deleteTask}
                    onDuplicate={duplicateTask}
                    onArchive={archiveTask}
                  />
                ))
              )}
            </div>
          </Card>
        </motion.div>

        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.25 }}
        >
          <Card className="p-6">
            <div className="flex items-center justify-between mb-4">
              <h3 className="text-lg font-semibold text-gray-900 dark:text-white flex items-center gap-2">
                <LuTriangleAlert className="w-5 h-5 text-error-500" />
                Overdue
              </h3>
              <Badge variant="error">{overdueTasks.length}</Badge>
            </div>
            <div className="space-y-3">
              {overdueTasks.length === 0 ? (
                <div className="text-center py-8 text-gray-500 dark:text-gray-400">
                  No overdue tasks
                </div>
              ) : (
                overdueTasks.map(task => (
                  <div
                    key={task.id}
                    className="flex items-center gap-3 p-3 bg-error-50 dark:bg-error-900/20 rounded-xl"
                  >
                    <div
                      className={cn('w-2 h-2 rounded-full', PRIORITY_CONFIG[task.priority]?.dotColor)}
                    />
                    <div className="flex-1 min-w-0">
                      <p className="text-sm font-medium text-gray-900 dark:text-white truncate">
                        {task.title}
                      </p>
                      <p className="text-xs text-error-500">
                        {getDueDateLabel(task.dueDate)}
                      </p>
                    </div>
                  </div>
                ))
              )}
            </div>
          </Card>
        </motion.div>
      </div>

      <motion.div
        initial={{ opacity: 0, y: 20 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ delay: 0.3 }}
      >
        <Card className="p-6">
          <div className="flex items-center justify-between mb-4">
            <h3 className="text-lg font-semibold text-gray-900 dark:text-white flex items-center gap-2">
              <LuClock className="w-5 h-5 text-primary-500" />
              Recent Tasks
            </h3>
            <Button variant="ghost" size="sm" to="/tasks">
              View All
              <LuArrowRight className="w-4 h-4 ml-1" />
            </Button>
          </div>
          <div className="space-y-2">
            {recentTasks.length === 0 ? (
              <div className="text-center py-8 text-gray-500 dark:text-gray-400">
                No tasks yet. Create your first task!
              </div>
            ) : (
              recentTasks.map(task => (
                <TaskCard
                  key={task.id}
                  task={task}
                  view="list"
                  onToggleComplete={toggleComplete}
                  onToggleFavorite={toggleFavorite}
                  onDelete={deleteTask}
                  onDuplicate={duplicateTask}
                  onArchive={archiveTask}
                />
              ))
            )}
          </div>
        </Card>
      </motion.div>

      {tasks.length > 0 && (
        <DashboardCharts />
      )}
    </div>
  );
};
