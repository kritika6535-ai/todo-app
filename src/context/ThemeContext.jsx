import { createContext, useContext, useEffect, useState } from 'react';
import { getTheme, setTheme as saveTheme, getSettings, setSettings } from '../services/storage';

const ThemeContext = createContext(null);

export const ThemeProvider = ({ children }) => {
  const [theme, setThemeState] = useState(() => getTheme());
  const [settings, setSettingsState] = useState(() => getSettings());

  useEffect(() => {
    const root = window.document.documentElement;
    root.classList.remove('light', 'dark');
    root.classList.add(theme);
    saveTheme(theme);
  }, [theme]);

  const setTheme = (newTheme) => {
    setThemeState(newTheme);
    setSettingsState(prev => ({ ...prev, theme: newTheme }));
    setSettings({ ...settings, theme: newTheme });
  };

  const toggleTheme = () => {
    setTheme(theme === 'dark' ? 'light' : 'dark');
  };

  const updateSettings = (newSettings) => {
    setSettingsState(prev => ({ ...prev, ...newSettings }));
    setSettings({ ...settings, ...newSettings });
    if (newSettings.theme) {
      setThemeState(newSettings.theme);
    }
  };

  return (
    <ThemeContext.Provider value={{
      theme,
      setTheme,
      toggleTheme,
      settings,
      updateSettings,
      isDark: theme === 'dark'
    }}>
      {children}
    </ThemeContext.Provider>
  );
};

export const useTheme = () => {
  const context = useContext(ThemeContext);
  if (!context) {
    throw new Error('useTheme must be used within a ThemeProvider');
  }
  return context;
};
