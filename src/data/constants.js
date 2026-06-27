import { format, addDays, startOfWeek, endOfWeek, startOfMonth, endOfMonth, eachDayOfInterval, isSameDay, isToday, parseISO, isValid } from 'date-fns';

export const PRIORITY_LEVELS = {
  LOW: 'low',
  MEDIUM: 'medium',
  HIGH: 'high',
  URGENT: 'urgent'
};

export const PRIORITY_CONFIG = {
  [PRIORITY_LEVELS.LOW]: {
    label: 'Low',
    color: 'bg-success-100 dark:bg-success-900/30 text-success-700 dark:text-success-400',
    borderColor: 'border-success-300 dark:border-success-700',
    dotColor: 'bg-success-500',
    gradient: 'from-success-500 to-success-600'
  },
  [PRIORITY_LEVELS.MEDIUM]: {
    label: 'Medium',
    color: 'bg-primary-100 dark:bg-primary-900/30 text-primary-700 dark:text-primary-400',
    borderColor: 'border-primary-300 dark:border-primary-700',
    dotColor: 'bg-primary-500',
    gradient: 'from-primary-500 to-primary-600'
  },
  [PRIORITY_LEVELS.HIGH]: {
    label: 'High',
    color: 'bg-warning-100 dark:bg-warning-900/30 text-warning-700 dark:text-warning-400',
    borderColor: 'border-warning-300 dark:border-warning-700',
    dotColor: 'bg-warning-500',
    gradient: 'from-warning-500 to-warning-600'
  },
  [PRIORITY_LEVELS.URGENT]: {
    label: 'Urgent',
    color: 'bg-error-100 dark:bg-error-900/30 text-error-700 dark:text-error-400',
    borderColor: 'border-error-300 dark:border-error-700',
    dotColor: 'bg-error-500',
    gradient: 'from-error-500 to-error-600'
  }
};

export const TASK_STATUS = {
  PENDING: 'pending',
  IN_PROGRESS: 'in_progress',
  COMPLETED: 'completed',
  ARCHIVED: 'archived'
};

export const STATUS_CONFIG = {
  [TASK_STATUS.PENDING]: {
    label: 'Pending',
    color: 'bg-gray-100 dark:bg-gray-700 text-gray-700 dark:text-gray-300',
    icon: 'LuClock'
  },
  [TASK_STATUS.IN_PROGRESS]: {
    label: 'In Progress',
    color: 'bg-primary-100 dark:bg-primary-900/30 text-primary-700 dark:text-primary-400',
    icon: 'LuLoader'
  },
  [TASK_STATUS.COMPLETED]: {
    label: 'Completed',
    color: 'bg-success-100 dark:bg-success-900/30 text-success-700 dark:text-success-400',
    icon: 'LuSquareCheck'
  },
  [TASK_STATUS.ARCHIVED]: {
    label: 'Archived',
    color: 'bg-gray-100 dark:bg-gray-800 text-gray-500 dark:text-gray-400',
    icon: 'LuArchive'
  }
};

export const DEFAULT_CATEGORIES = [
  { id: 'personal', name: 'Personal', icon: 'LuUser', color: 'bg-blue-500' },
  { id: 'work', name: 'Work', icon: 'LuBriefcase', color: 'bg-orange-500' },
  { id: 'study', name: 'Study', icon: 'LuBookOpen', color: 'bg-green-500' },
  { id: 'health', name: 'Health', icon: 'LuHeart', color: 'bg-red-500' },
  { id: 'shopping', name: 'Shopping', icon: 'LuShoppingCart', color: 'bg-yellow-500' },
  { id: 'finance', name: 'Finance', icon: 'LuDollarSign', color: 'bg-emerald-500' },
  { id: 'others', name: 'Others', icon: 'LuHash', color: 'bg-gray-500' }
];

export const VIEW_TYPES = {
  LIST: 'list',
  GRID: 'grid',
  KANBAN: 'kanban'
};

export const SORT_OPTIONS = [
  { id: 'newest', label: 'Newest First', value: 'createdAt', order: 'desc' },
  { id: 'oldest', label: 'Oldest First', value: 'createdAt', order: 'asc' },
  { id: 'alphabetical', label: 'A-Z', value: 'title', order: 'asc' },
  { id: 'alphabetical-desc', label: 'Z-A', value: 'title', order: 'desc' },
  { id: 'priority', label: 'Priority', value: 'priority', order: 'desc' },
  { id: 'due-date', label: 'Due Date', value: 'dueDate', order: 'asc' },
  { id: 'due-date-desc', label: 'Due Date (Desc)', value: 'dueDate', order: 'desc' }
];

export const ACCENT_COLORS = [
  { id: 'blue', name: 'Ocean Blue', color: '#0ea5e9', gradient: 'from-blue-500 to-blue-600' },
  { id: 'green', name: 'Emerald', color: '#10b981', gradient: 'from-emerald-500 to-emerald-600' },
  { id: 'purple', name: 'Violet', color: '#8b5cf6', gradient: 'from-violet-500 to-violet-600' },
  { id: 'pink', name: 'Rose', color: '#f43f5e', gradient: 'from-rose-500 to-rose-600' },
  { id: 'orange', name: 'Amber', color: '#f59e0b', gradient: 'from-amber-500 to-amber-600' },
  { id: 'cyan', name: 'Cyan', color: '#06b6d4', gradient: 'from-cyan-500 to-cyan-600' }
];

export const generateId = () => {
  return `${Date.now()}-${Math.random().toString(36).substr(2, 9)}`;
};

export const formatDate = (date, formatStr = 'MMM d, yyyy') => {
  if (!date) return '';
  const parsedDate = typeof date === 'string' ? parseISO(date) : date;
  if (!isValid(parsedDate)) return '';
  return format(parsedDate, formatStr);
};

export const formatTime = (time) => {
  if (!time) return '';
  return time;
};

export const isOverdue = (task) => {
  if (!task.dueDate || task.status === TASK_STATUS.COMPLETED) return false;
  const dueDate = typeof task.dueDate === 'string' ? parseISO(task.dueDate) : task.dueDate;
  const now = new Date();
  if (task.dueTime) {
    const [hours, minutes] = task.dueTime.split(':');
    dueDate.setHours(parseInt(hours), parseInt(minutes), 0, 0);
  }
  return dueDate < now;
};

export const getTasksByDate = (tasks, date) => {
  return tasks.filter(task => {
    if (!task.dueDate) return false;
    const taskDate = typeof task.dueDate === 'string' ? parseISO(task.dueDate) : task.dueDate;
    return isSameDay(taskDate, date);
  });
};

export const getCalendarDays = (currentDate) => {
  const start = startOfWeek(startOfMonth(currentDate), { weekStartsOn: 0 });
  const end = endOfWeek(endOfMonth(currentDate), { weekStartsOn: 0 });
  return eachDayOfInterval({ start, end });
};

export const getWeekDays = (currentDate) => {
  const start = startOfWeek(currentDate, { weekStartsOn: 0 });
  const end = endOfWeek(currentDate, { weekStartsOn: 0 });
  return eachDayOfInterval({ start, end });
};

export const calculateProductivityScore = (tasks) => {
  if (tasks.length === 0) return 0;
  const completed = tasks.filter(t => t.status === TASK_STATUS.COMPLETED).length;
  const total = tasks.length;
  return Math.round((completed / total) * 100);
};

export const getCompletionRate = (tasks) => {
  if (tasks.length === 0) return 0;
  const completed = tasks.filter(t => t.status === TASK_STATUS.COMPLETED).length;
  return Math.round((completed / tasks.length) * 100);
};

export const TASK_TEMPLATE = {
  title: '',
  description: '',
  category: 'personal',
  priority: PRIORITY_LEVELS.MEDIUM,
  dueDate: null,
  dueTime: '',
  tags: [],
  status: TASK_STATUS.PENDING,
  notes: '',
  attachments: [],
  reminder: null,
  favorite: false,
  estimatedTime: '',
  actualTime: '',
  createdAt: new Date().toISOString(),
  updatedAt: new Date().toISOString()
};

export const createTask = (data) => ({
  ...TASK_TEMPLATE,
  ...data,
  id: generateId(),
  createdAt: new Date().toISOString(),
  updatedAt: new Date().toISOString()
});
