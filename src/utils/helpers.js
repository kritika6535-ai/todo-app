import { format, parseISO, isToday, isTomorrow, isPast, isFuture, differenceInDays, differenceInHours, differenceInMinutes } from 'date-fns';

export const getRelativeTime = (date) => {
  if (!date) return '';
  const parsedDate = typeof date === 'string' ? parseISO(date) : date;
  const now = new Date();
  const diffMinutes = differenceInMinutes(now, parsedDate);
  const diffHours = differenceInHours(now, parsedDate);
  const diffDays = differenceInDays(now, parsedDate);

  if (diffMinutes < 1) return 'Just now';
  if (diffMinutes < 60) return `${diffMinutes}m ago`;
  if (diffHours < 24) return `${diffHours}h ago`;
  if (diffDays < 7) return `${diffDays}d ago`;
  return format(parsedDate, 'MMM d');
};

export const getDueDateLabel = (date) => {
  if (!date) return null;
  const parsedDate = typeof date === 'string' ? parseISO(date) : date;
  if (isToday(parsedDate)) return 'Today';
  if (isTomorrow(parsedDate)) return 'Tomorrow';
  if (isPast(parsedDate)) return `Overdue (${format(parsedDate, 'MMM d')})`;
  return format(parsedDate, 'MMM d, yyyy');
};

export const cn = (...classes) => {
  return classes.filter(Boolean).join(' ');
};

export const debounce = (func, wait) => {
  let timeout;
  return function executedFunction(...args) {
    const later = () => {
      clearTimeout(timeout);
      func(...args);
    };
    clearTimeout(timeout);
    timeout = setTimeout(later, wait);
  };
};

export const throttle = (func, limit) => {
  let inThrottle;
  return function executedFunction(...args) {
    if (!inThrottle) {
      func(...args);
      inThrottle = true;
      setTimeout(() => (inThrottle = false), limit);
    }
  };
};

export const groupBy = (array, key) => {
  return array.reduce((result, item) => {
    const groupKey = item[key];
    if (!result[groupKey]) {
      result[groupKey] = [];
    }
    result[groupKey].push(item);
    return result;
  }, {});
};

export const sortBy = (array, key, order = 'asc') => {
  return [...array].sort((a, b) => {
    let aVal = a[key];
    let bVal = b[key];

    if (key === 'priority') {
      const priorityOrder = { urgent: 4, high: 3, medium: 2, low: 1 };
      aVal = priorityOrder[aVal] || 0;
      bVal = priorityOrder[bVal] || 0;
    }

    if (key === 'dueDate') {
      aVal = aVal ? new Date(aVal).getTime() : Infinity;
      bVal = bVal ? new Date(bVal).getTime() : Infinity;
    }

    if (typeof aVal === 'string') {
      aVal = aVal.toLowerCase();
      bVal = bVal.toLowerCase();
    }

    if (order === 'asc') {
      return aVal > bVal ? 1 : aVal < bVal ? -1 : 0;
    }
    return aVal < bVal ? 1 : aVal > bVal ? -1 : 0;
  });
};

export const filterTasks = (tasks, filters) => {
  return tasks.filter(task => {
    if (filters.search) {
      const searchLower = filters.search.toLowerCase();
      const matchesTitle = task.title.toLowerCase().includes(searchLower);
      const matchesDesc = task.description?.toLowerCase().includes(searchLower);
      if (!matchesTitle && !matchesDesc) return false;
    }

    if (filters.category && filters.category !== 'all') {
      if (task.category !== filters.category) return false;
    }

    if (filters.priority && filters.priority !== 'all') {
      if (task.priority !== filters.priority) return false;
    }

    if (filters.status && filters.status !== 'all') {
      if (task.status !== filters.status) return false;
    }

    if (filters.favorite) {
      if (!task.favorite) return false;
    }

    if (filters.dueDate) {
      const taskDate = task.dueDate ? new Date(task.dueDate) : null;
      const today = new Date();
      today.setHours(0, 0, 0, 0);

      switch (filters.dueDate) {
        case 'today':
          if (!taskDate || !isToday(taskDate)) return false;
          break;
        case 'tomorrow':
          if (!taskDate || !isTomorrow(taskDate)) return false;
          break;
        case 'week':
          const weekLater = new Date(today);
          weekLater.setDate(weekLater.getDate() + 7);
          if (!taskDate || taskDate < today || taskDate > weekLater) return false;
          break;
        case 'overdue':
          if (!taskDate || !isPast(taskDate) || task.status === 'completed') return false;
          break;
        case 'none':
          if (taskDate) return false;
          break;
      }
    }

    return true;
  });
};

export const downloadJSON = (data, filename) => {
  const json = JSON.stringify(data, null, 2);
  const blob = new Blob([json], { type: 'application/json' });
  const url = URL.createObjectURL(blob);
  const link = document.createElement('a');
  link.href = url;
  link.download = `${filename}.json`;
  document.body.appendChild(link);
  link.click();
  document.body.removeChild(link);
  URL.revokeObjectURL(url);
};

export const getWeekDates = (date) => {
  const start = new Date(date);
  start.setDate(start.getDate() - start.getDay());
  const dates = [];
  for (let i = 0; i < 7; i++) {
    const d = new Date(start);
    d.setDate(start.getDate() + i);
    dates.push(d);
  }
  return dates;
};

export const getMonthlyData = (tasks) => {
  const months = [];
  const now = new Date();
  for (let i = 5; i >= 0; i--) {
    const date = new Date(now.getFullYear(), now.getMonth() - i, 1);
    const monthStr = format(date, 'MMM yyyy');
    const completed = tasks.filter(t => {
      if (t.status !== 'completed') return false;
      const taskDate = t.updatedAt ? new Date(t.updatedAt) : null;
      return taskDate && format(taskDate, 'MMM yyyy') === monthStr;
    }).length;
    months.push({ name: format(date, 'MMM'), completed, total: tasks.length });
  }
  return months;
};

export const getWeeklyData = (tasks) => {
  const days = ['Sun', 'Mon', 'Tue', 'Wed', 'Thu', 'Fri', 'Sat'];
  return days.map(day => ({
    name: day,
    completed: Math.floor(Math.random() * 10) + 1,
    total: Math.floor(Math.random() * 15) + 5
  }));
};
