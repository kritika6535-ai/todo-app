import { useState, useMemo } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import {
  format,
  startOfMonth,
  endOfMonth,
  startOfWeek,
  endOfWeek,
  addDays,
  addMonths,
  addWeeks,
  subWeeks,
  addHours,
  isSameMonth,
  isSameDay,
  isToday,
  parseISO
} from 'date-fns';
import { LuChevronLeft, LuChevronRight, LuCalendar, LuClock, LuPlus } from 'react-icons/lu';
import { Card, Badge, Button } from '../ui';
import { TaskCard } from '../tasks/TaskCard';
import { useTask } from '../../context/TaskContext';
import { cn } from '../../utils/helpers';

const CalendarView = () => {
  const { tasks, deleteTask, duplicateTask, archiveTask, toggleComplete, toggleFavorite } = useTask();
  const [currentDate, setCurrentDate] = useState(new Date());
  const [selectedDate, setSelectedDate] = useState(new Date());
  const [view, setView] = useState('month');

  const getDaysInMonth = useMemo(() => {
    const monthStart = startOfMonth(currentDate);
    const monthEnd = endOfMonth(monthStart);
    const startDate = startOfWeek(monthStart, { weekStartsOn: 0 });
    const endDate = endOfWeek(monthEnd, { weekStartsOn: 0 });

    const days = [];
    let day = startDate;
    while (day <= endDate) {
      days.push(day);
      day = addDays(day, 1);
    }
    return days;
  }, [currentDate]);

  const getWeekDays = useMemo(() => {
    const start = startOfWeek(currentDate, { weekStartsOn: 0 });
    return Array.from({ length: 7 }, (_, i) => addDays(start, i));
  }, [currentDate]);

  const getTasksForDay = (date) => {
    return tasks.filter(task => {
      if (!task.dueDate) return false;
      const taskDate = parseISO(task.dueDate);
      return isSameDay(taskDate, date);
    });
  };

  const selectedDateTasks = getTasksForDay(selectedDate);

  const hours = Array.from({ length: 24 }, (_, i) => i);

  const handlePrev = () => {
    if (view === 'month') {
      setCurrentDate(prev => addMonths(prev, -1));
    } else {
      setCurrentDate(prev => subWeeks(prev, 1));
    }
  };

  const handleNext = () => {
    if (view === 'month') {
      setCurrentDate(prev => addMonths(prev, 1));
    } else {
      setCurrentDate(prev => addWeeks(prev, 1));
    }
  };

  const MonthView = () => (
    <div className="grid grid-cols-7 gap-1">
      {['Sun', 'Mon', 'Tue', 'Wed', 'Thu', 'Fri', 'Sat'].map(day => (
        <div
          key={day}
          className="text-center text-xs font-medium text-gray-500 dark:text-gray-400 py-2"
        >
          {day}
        </div>
      ))}
      {getDaysInMonth.map((day, idx) => {
        const dayTasks = getTasksForDay(day);
        const isCurrentMonth = isSameMonth(day, currentDate);
        const isSelected = isSameDay(day, selectedDate);
        const isTodayDate = isToday(day);

        return (
          <button
            key={idx}
            onClick={() => setSelectedDate(day)}
            className={cn(
              'aspect-square p-1 rounded-xl flex flex-col items-center justify-start transition-all duration-200 relative group',
              !isCurrentMonth && 'opacity-30',
              isSelected
                ? 'bg-primary-100 dark:bg-primary-900/30'
                : 'hover:bg-gray-100 dark:hover:bg-gray-800',
              isTodayDate && !isSelected && 'ring-2 ring-primary-500'
            )}
          >
            <span
              className={cn(
                'text-sm font-medium',
                isSelected
                  ? 'text-primary-600 dark:text-primary-400'
                  : 'text-gray-900 dark:text-white'
              )}
            >
              {format(day, 'd')}
            </span>
            {dayTasks.length > 0 && (
              <div className="absolute bottom-1 left-1/2 -translate-x-1/2 flex gap-0.5">
                {dayTasks.slice(0, 3).map((_, i) => (
                  <div
                    key={i}
                    className={cn(
                      'w-1.5 h-1.5 rounded-full',
                      isSelected ? 'bg-primary-400' : 'bg-gray-400'
                    )}
                  />
                ))}
              </div>
            )}
          </button>
        );
      })}
    </div>
  );

  const WeekView = () => (
    <div className="space-y-1">
      <div className="grid grid-cols-8 gap-1">
        <div className="text-center text-xs font-medium text-gray-500 dark:text-gray-400 py-2">
          Time
        </div>
        {getWeekDays.map((day, idx) => (
          <div
            key={idx}
            className={cn(
              'text-center text-xs font-medium py-2',
              isToday(day) ? 'text-primary-500' : 'text-gray-500 dark:text-gray-400'
            )}
          >
            <div>{format(day, 'EEE')}</div>
            <div className={cn('text-lg font-bold', isToday(day) && 'text-primary-600')}>
              {format(day, 'd')}
            </div>
          </div>
        ))}
      </div>

      <div className="h-96 overflow-y-auto">
        {hours.slice(6, 22).map(hour => (
          <div key={hour} className="grid grid-cols-8 gap-1 border-b border-gray-100 dark:border-gray-800">
            <div className="text-xs text-gray-400 py-4 text-right pr-2">
              {format(new Date().setHours(hour, 0), 'h:mm a')}
            </div>
            {getWeekDays.map((day, idx) => {
              const dayTasks = getTasksForDay(day).filter(task => {
                if (!task.dueTime) return false;
                const taskHour = parseInt(task.dueTime.split(':')[0]);
                return taskHour === hour;
              });

              return (
                <div
                  key={idx}
                  onClick={() => setSelectedDate(day)}
                  className={cn(
                    'min-h-[60px] border-r border-gray-100 dark:border-gray-800 p-1 cursor-pointer hover:bg-gray-50 dark:hover:bg-gray-800',
                    isSameDay(day, selectedDate) && 'bg-primary-50/50 dark:bg-primary-900/10'
                  )}
                >
                  {dayTasks.map(task => (
                    <div
                      key={task.id}
                      className="text-xs p-1 rounded bg-primary-100 dark:bg-primary-900/30 text-primary-700 dark:text-primary-300 truncate mb-1"
                    >
                      {task.title}
                    </div>
                  ))}
                </div>
              );
            })}
          </div>
        ))}
      </div>
    </div>
  );

  return (
    <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
      <div className="lg:col-span-2">
        <Card className="p-4">
          <div className="flex items-center justify-between mb-4">
            <div className="flex items-center gap-2">
              <Button variant="ghost" size="sm" onClick={handlePrev}>
                <LuChevronLeft className="w-4 h-4" />
              </Button>
              <h2 className="text-lg font-semibold text-gray-900 dark:text-white">
                {view === 'month'
                  ? format(currentDate, 'MMMM yyyy')
                  : `Week of ${format(startOfWeek(currentDate), 'MMM d, yyyy')}`}
              </h2>
              <Button variant="ghost" size="sm" onClick={handleNext}>
                <LuChevronRight className="w-4 h-4" />
              </Button>
            </div>
            <div className="flex items-center bg-gray-100 dark:bg-gray-800 rounded-xl p-1">
              <button
                onClick={() => setView('month')}
                className={cn(
                  'px-3 py-1.5 text-sm font-medium rounded-lg transition-all',
                  view === 'month'
                    ? 'bg-white dark:bg-gray-700 shadow-sm'
                    : 'text-gray-500 hover:text-gray-700'
                )}
              >
                Month
              </button>
              <button
                onClick={() => setView('week')}
                className={cn(
                  'px-3 py-1.5 text-sm font-medium rounded-lg transition-all',
                  view === 'week'
                    ? 'bg-white dark:bg-gray-700 shadow-sm'
                    : 'text-gray-500 hover:text-gray-700'
                )}
              >
                Week
              </button>
            </div>
          </div>

          {view === 'month' ? <MonthView /> : <WeekView />}
        </Card>
      </div>

      <div>
        <Card className="p-4">
          <div className="flex items-center justify-between mb-4">
            <h3 className="font-semibold text-gray-900 dark:text-white">
              {format(selectedDate, 'MMMM d, yyyy')}
            </h3>
            <Badge variant={selectedDateTasks.length > 0 ? 'primary' : 'default'}>
              {selectedDateTasks.length} tasks
            </Badge>
          </div>

          <div className="space-y-2 max-h-96 overflow-y-auto">
            <AnimatePresence>
              {selectedDateTasks.length === 0 ? (
                <div className="text-center py-8 text-gray-500 dark:text-gray-400">
                  <LuCalendar className="w-12 h-12 mx-auto mb-2 opacity-50" />
                  <p>No tasks for this day</p>
                </div>
              ) : (
                selectedDateTasks.map(task => (
                  <TaskCard
                    key={task.id}
                    task={task}
                    view="list"
                    onDelete={deleteTask}
                    onDuplicate={duplicateTask}
                    onToggleComplete={toggleComplete}
                    onToggleFavorite={toggleFavorite}
                  />
                ))
              )}
            </AnimatePresence>
          </div>
        </Card>
      </div>
    </div>
  );
};

export default CalendarView;
