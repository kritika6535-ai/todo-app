import { createContext, useContext, useState, useEffect, useCallback } from 'react';
import { getTasks, setTasks, getDeletedTasks, setDeletedTasks, getArchivedTasks, setArchivedTasks, getCategories, setCategories } from '../services/storage';
import { DEFAULT_CATEGORIES, TASK_STATUS, createTask, generateId } from '../data/constants';

const TaskContext = createContext(null);

export const TaskProvider = ({ children }) => {
  const [tasks, setTasksState] = useState(() => getTasks());
  const [deletedTasks, setDeletedTasksState] = useState(() => getDeletedTasks());
  const [archivedTasks, setArchivedTasksState] = useState(() => getArchivedTasks());
  const [categories, setCategoriesState] = useState(() => {
    const customCategories = getCategories();
    return [...DEFAULT_CATEGORIES, ...customCategories];
  });
  const [selectedTasks, setSelectedTasks] = useState([]);
  const [filters, setFilters] = useState({
    search: '',
    category: 'all',
    priority: 'all',
    status: 'all',
    dueDate: '',
    favorite: false
  });
  const [sort, setSort] = useState({ value: 'createdAt', order: 'desc' });

  useEffect(() => {
    setTasks(tasks);
  }, [tasks]);

  useEffect(() => {
    setDeletedTasks(deletedTasks);
  }, [deletedTasks]);

  useEffect(() => {
    setArchivedTasks(archivedTasks);
  }, [archivedTasks]);

  const addTask = useCallback((taskData) => {
    const newTask = createTask(taskData);
    setTasksState(prev => [newTask, ...prev]);
    return newTask;
  }, []);

  const updateTask = useCallback((taskId, updates) => {
    setTasksState(prev => prev.map(task =>
      task.id === taskId
        ? { ...task, ...updates, updatedAt: new Date().toISOString() }
        : task
    ));
  }, []);

  const deleteTask = useCallback((taskId) => {
    setTasksState(prev => {
      const task = prev.find(t => t.id === taskId);
      if (task) {
        setDeletedTasksState(deleted => [...deleted, { ...task, deletedAt: new Date().toISOString() }]);
      }
      return prev.filter(t => t.id !== taskId);
    });
  }, []);

  const restoreTask = useCallback((taskId) => {
    setDeletedTasksState(prev => {
      const task = prev.find(t => t.id === taskId);
      if (task) {
        const { deletedAt, ...restoredTask } = task;
        setTasksState(tasks => [restoredTask, ...tasks]);
      }
      return prev.filter(t => t.id !== taskId);
    });
  }, []);

  const permanentDelete = useCallback((taskId) => {
    setDeletedTasksState(prev => prev.filter(t => t.id !== taskId));
  }, []);

  const archiveTask = useCallback((taskId) => {
    setTasksState(prev => {
      const task = prev.find(t => t.id === taskId);
      if (task) {
        setArchivedTasksState(archived => [...archived, { ...task, archivedAt: new Date().toISOString() }]);
      }
      return prev.filter(t => t.id !== taskId);
    });
  }, []);

  const restoreFromArchive = useCallback((taskId) => {
    setArchivedTasksState(prev => {
      const task = prev.find(t => t.id === taskId);
      if (task) {
        const { archivedAt, ...restoredTask } = task;
        setTasksState(tasks => [restoredTask, ...tasks]);
      }
      return prev.filter(t => t.id !== taskId);
    });
  }, []);

  const duplicateTask = useCallback((taskId) => {
    const task = tasks.find(t => t.id === taskId);
    if (task) {
      const newTask = createTask({
        ...task,
        title: `${task.title} (Copy)`,
        status: TASK_STATUS.PENDING
      });
      setTasksState(prev => [newTask, ...prev]);
      return newTask;
    }
    return null;
  }, [tasks]);

  const toggleComplete = useCallback((taskId) => {
    setTasksState(prev => prev.map(task =>
      task.id === taskId
        ? {
            ...task,
            status: task.status === TASK_STATUS.COMPLETED ? TASK_STATUS.PENDING : TASK_STATUS.COMPLETED,
            updatedAt: new Date().toISOString()
          }
        : task
    ));
  }, []);

  const toggleFavorite = useCallback((taskId) => {
    setTasksState(prev => prev.map(task =>
      task.id === taskId
        ? { ...task, favorite: !task.favorite, updatedAt: new Date().toISOString() }
        : task
    ));
  }, []);

  const bulkDelete = useCallback((taskIds) => {
    setTasksState(prev => {
      const toDelete = prev.filter(t => taskIds.includes(t.id));
      setDeletedTasksState(deleted => [
        ...deleted,
        ...toDelete.map(t => ({ ...t, deletedAt: new Date().toISOString() }))
      ]);
      return prev.filter(t => !taskIds.includes(t.id));
    });
    setSelectedTasks([]);
  }, []);

  const bulkComplete = useCallback((taskIds) => {
    setTasksState(prev => prev.map(task =>
      taskIds.includes(task.id)
        ? { ...task, status: TASK_STATUS.COMPLETED, updatedAt: new Date().toISOString() }
        : task
    ));
    setSelectedTasks([]);
  }, []);

  const clearCompleted = useCallback(() => {
    setTasksState(prev => {
      const completed = prev.filter(t => t.status === TASK_STATUS.COMPLETED);
      setDeletedTasksState(deleted => [
        ...deleted,
        ...completed.map(t => ({ ...t, deletedAt: new Date().toISOString() }))
      ]);
      return prev.filter(t => t.status !== TASK_STATUS.COMPLETED);
    });
  }, []);

  const addCategory = useCallback((category) => {
    const newCategory = { ...category, id: generateId(), isCustom: true };
    setCategoriesState(prev => [...prev, newCategory]);
    setCategories([...getCategories(), newCategory]);
    return newCategory;
  }, []);

  const updateCategory = useCallback((categoryId, updates) => {
    setCategoriesState(prev => prev.map(cat =>
      cat.id === categoryId ? { ...cat, ...updates } : cat
    ));
  }, []);

  const deleteCategory = useCallback((categoryId) => {
    setCategoriesState(prev => prev.filter(c => c.id !== categoryId));
    setCategoriesState(prev => {
      const customOnly = prev.filter(c => c.isCustom);
      setCategories(customOnly);
      const customCategories = getCategories();
      setCategories([...customCategories.filter(c => c.id !== categoryId)]);
      return prev;
    });
  }, []);

  const selectTask = useCallback((taskId) => {
    setSelectedTasks(prev =>
      prev.includes(taskId) ? prev.filter(id => id !== taskId) : [...prev, taskId]
    );
  }, []);

  const selectAllTasks = useCallback((taskIds) => {
    setSelectedTasks(taskIds);
  }, []);

  const clearSelection = useCallback(() => {
    setSelectedTasks([]);
  }, []);

  const reorderTasks = useCallback((newOrder) => {
    setTasksState(newOrder);
  }, []);

  const moveTaskStatus = useCallback((taskId, newStatus) => {
    setTasksState(prev => prev.map(task =>
      task.id === taskId
        ? { ...task, status: newStatus, updatedAt: new Date().toISOString() }
        : task
    ));
  }, []);

  const exportTasks = useCallback(() => {
    const data = {
      tasks,
      categories: categories.filter(c => c.isCustom),
      exportedAt: new Date().toISOString()
    };
    return data;
  }, [tasks, categories]);

  const importTasks = useCallback((data) => {
    if (data.tasks && Array.isArray(data.tasks)) {
      setTasksState(prev => [...data.tasks, ...prev]);
    }
    if (data.categories && Array.isArray(data.categories)) {
      setCategoriesState(prev => {
        const merged = [...prev];
        data.categories.forEach(cat => {
          if (!prev.find(p => p.id === cat.id)) {
            merged.push(cat);
          }
        });
        const customCats = merged.filter(c => c.isCustom);
        setCategories(customCats);
        return merged;
      });
    }
  }, []);

  const getStats = useCallback(() => {
    const total = tasks.length;
    const completed = tasks.filter(t => t.status === TASK_STATUS.COMPLETED).length;
    const pending = tasks.filter(t => t.status === TASK_STATUS.PENDING).length;
    const inProgress = tasks.filter(t => t.status === TASK_STATUS.IN_PROGRESS).length;
    const overdue = tasks.filter(t => {
      if (!t.dueDate || t.status === TASK_STATUS.COMPLETED) return false;
      return new Date(t.dueDate) < new Date();
    }).length;
    const today = tasks.filter(t => {
      if (!t.dueDate) return false;
      const taskDate = new Date(t.dueDate);
      const now = new Date();
      return taskDate.toDateString() === now.toDateString();
    }).length;
    const productivity = total > 0 ? Math.round((completed / total) * 100) : 0;

    return { total, completed, pending, inProgress, overdue, today, productivity };
  }, [tasks]);

  return (
    <TaskContext.Provider value={{
      tasks,
      deletedTasks,
      archivedTasks,
      categories,
      selectedTasks,
      filters,
      sort,
      addTask,
      updateTask,
      deleteTask,
      restoreTask,
      permanentDelete,
      archiveTask,
      restoreFromArchive,
      duplicateTask,
      toggleComplete,
      toggleFavorite,
      bulkDelete,
      bulkComplete,
      clearCompleted,
      addCategory,
      updateCategory,
      deleteCategory,
      selectTask,
      selectAllTasks,
      clearSelection,
      reorderTasks,
      moveTaskStatus,
      setFilters,
      setSort,
      exportTasks,
      importTasks,
      getStats
    }}>
      {children}
    </TaskContext.Provider>
  );
};

export const useTask = () => {
  const context = useContext(TaskContext);
  if (!context) {
    throw new Error('useTask must be used within a TaskProvider');
  }
  return context;
};
