import { useState, useEffect } from 'react';
import { Link, useLocation } from 'react-router-dom';
import { motion, AnimatePresence } from 'framer-motion';
import {
  LuSun,
  LuMoon,
  LuSearch,
  LuBell,
  LuMenu,
  LuX,
  LuUser,
  LuSettings,
  LuLogOut,
  LuPlus
} from 'react-icons/lu';
import { useTheme } from '../../context/ThemeContext';
import { useAuth } from '../../context/AuthContext';
import { cn } from '../../utils/helpers';
import { Avatar, Dropdown } from '../ui';
import { IconButton } from '../ui/Button';

export const Navbar = ({ onMenuToggle, onAddTask }) => {
  const { theme, toggleTheme } = useTheme();
  const { user, logout } = useAuth();
  const location = useLocation();
  const [searchOpen, setSearchOpen] = useState(false);
  const [searchQuery, setSearchQuery] = useState('');
  const [scrolled, setScrolled] = useState(false);

  useEffect(() => {
    const handleScroll = () => {
      setScrolled(window.scrollY > 10);
    };
    window.addEventListener('scroll', handleScroll);
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  const getPageTitle = () => {
    const path = location.pathname;
    const titles = {
      '/': 'Dashboard',
      '/tasks': 'Tasks',
      '/calendar': 'Calendar',
      '/settings': 'Settings'
    };
    return titles[path] || 'TaskFlow Pro';
  };

  const userMenuItems = [
    { label: 'Profile', icon: LuUser, onClick: () => {} },
    { label: 'Settings', icon: LuSettings, onClick: () => {} },
    { divider: true },
    { label: 'Logout', icon: LuLogOut, onClick: logout, danger: true }
  ];

  return (
    <header
      className={cn(
        'fixed top-0 left-0 right-0 h-16 z-40 transition-all duration-300',
        scrolled
          ? 'bg-white/80 dark:bg-gray-900/80 backdrop-blur-xl border-b border-gray-200/50 dark:border-gray-800/50'
          : 'bg-transparent'
      )}
    >
      <div className="flex items-center justify-between h-full px-4 lg:px-6">
        <div className="flex items-center gap-4">
          <button
            onClick={onMenuToggle}
            className="lg:hidden p-2 rounded-xl hover:bg-gray-100 dark:hover:bg-gray-800 transition-colors"
          >
            <LuMenu className="w-5 h-5 text-gray-600 dark:text-gray-400" />
          </button>
          <Link to="/" className="hidden md:flex items-center gap-2">
            <div className="w-8 h-8 bg-gradient-to-br from-primary-500 to-accent-500 rounded-lg flex items-center justify-center">
              <span className="text-white font-bold text-sm">T</span>
            </div>
            <span className="font-semibold text-gray-900 dark:text-white">TaskFlow</span>
          </Link>
          <div className="hidden lg:block">
            <h1 className="text-lg font-semibold text-gray-900 dark:text-white">{getPageTitle()}</h1>
          </div>
        </div>

        <div className="flex items-center gap-3">
          <AnimatePresence>
            {searchOpen && (
              <motion.div
                initial={{ width: 0, opacity: 0 }}
                animate={{ width: 'auto', opacity: 1 }}
                exit={{ width: 0, opacity: 0 }}
                className="relative"
              >
                <input
                  type="text"
                  value={searchQuery}
                  onChange={(e) => setSearchQuery(e.target.value)}
                  placeholder="Search tasks..."
                  className="w-64 pl-10 pr-4 py-2 bg-gray-100 dark:bg-gray-800 border-0 rounded-xl text-gray-900 dark:text-gray-100 placeholder-gray-500 focus:outline-none focus:ring-2 focus:ring-primary-500/20"
                  autoFocus
                />
                <LuSearch className="absolute left-3 top-1/2 -translate-y-1/2 w-4 h-4 text-gray-400" />
                <button
                  onClick={() => {
                    setSearchOpen(false);
                    setSearchQuery('');
                  }}
                  className="absolute right-2 top-1/2 -translate-y-1/2 p-1 rounded-lg hover:bg-gray-200 dark:hover:bg-gray-700"
                >
                  <LuX className="w-3 h-3 text-gray-400" />
                </button>
              </motion.div>
            )}
          </AnimatePresence>

          {!searchOpen && (
            <IconButton onClick={() => setSearchOpen(true)} variant="ghost">
              <LuSearch className="w-5 h-5" />
            </IconButton>
          )}

          <IconButton onClick={toggleTheme} variant="ghost">
            {theme === 'dark' ? (
              <LuSun className="w-5 h-5 text-gray-400" />
            ) : (
              <LuMoon className="w-5 h-5 text-gray-400" />
            )}
          </IconButton>

          <IconButton variant="ghost" className="relative">
            <LuBell className="w-5 h-5 text-gray-400" />
            <span className="absolute top-1 right-1 w-2 h-2 bg-error-500 rounded-full" />
          </IconButton>

          <button
            onClick={onAddTask}
            className="flex items-center gap-2 px-3 py-2 bg-primary-500 hover:bg-primary-600 text-white rounded-xl transition-all duration-200 shadow-sm hover:shadow-md"
          >
            <LuPlus className="w-4 h-4" />
            <span className="hidden sm:inline text-sm font-medium">Add Task</span>
          </button>

          <Dropdown
            trigger={
              <button className="flex items-center gap-2 p-1.5 rounded-xl hover:bg-gray-100 dark:hover:bg-gray-800 transition-colors">
                <Avatar name={user?.name || 'User'} size="sm" />
              </button>
            }
            items={userMenuItems}
            align="right"
          />
        </div>
      </div>
    </header>
  );
};
