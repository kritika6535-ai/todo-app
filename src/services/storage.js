const STORAGE_KEYS = {
  TASKS: 'taskflow_tasks',
  THEME: 'taskflow_theme',
  USER: 'taskflow_user',
  SETTINGS: 'taskflow_settings',
  CATEGORIES: 'taskflow_categories',
  DELETED_TASKS: 'taskflow_deleted',
  ARCHIVED_TASKS: 'taskflow_archived'
};

export const storage = {
  get: (key, defaultValue = null) => {
    try {
      const item = localStorage.getItem(key);
      return item ? JSON.parse(item) : defaultValue;
    } catch {
      return defaultValue;
    }
  },

  set: (key, value) => {
    try {
      localStorage.setItem(key, JSON.stringify(value));
      return true;
    } catch {
      return false;
    }
  },

  remove: (key) => {
    try {
      localStorage.removeItem(key);
      return true;
    } catch {
      return false;
    }
  },

  clear: () => {
    try {
      localStorage.clear();
      return true;
    } catch {
      return false;
    }
  }
};

export const getTasks = () => storage.get(STORAGE_KEYS.TASKS, []);
export const setTasks = (tasks) => storage.set(STORAGE_KEYS.TASKS, tasks);
export const getTheme = () => storage.get(STORAGE_KEYS.THEME, 'dark');
export const setTheme = (theme) => storage.set(STORAGE_KEYS.THEME, theme);
export const getUser = () => storage.get(STORAGE_KEYS.USER, null);
export const setUser = (user) => storage.set(STORAGE_KEYS.USER, user);
export const removeUser = () => storage.remove(STORAGE_KEYS.USER);
export const getSettings = () => storage.get(STORAGE_KEYS.SETTINGS, {
  theme: 'dark',
  accentColor: 'blue',
  defaultView: 'list',
  notifications: true
});
export const setSettings = (settings) => storage.set(STORAGE_KEYS.SETTINGS, settings);
export const getCategories = () => storage.get(STORAGE_KEYS.CATEGORIES, []);
export const setCategories = (categories) => storage.set(STORAGE_KEYS.CATEGORIES, categories);
export const getDeletedTasks = () => storage.get(STORAGE_KEYS.DELETED_TASKS, []);
export const setDeletedTasks = (tasks) => storage.set(STORAGE_KEYS.DELETED_TASKS, tasks);
export const getArchivedTasks = () => storage.get(STORAGE_KEYS.ARCHIVED_TASKS, []);
export const setArchivedTasks = (tasks) => storage.set(STORAGE_KEYS.ARCHIVED_TASKS, tasks);

export default STORAGE_KEYS;
