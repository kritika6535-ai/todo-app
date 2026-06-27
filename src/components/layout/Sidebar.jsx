import { useState } from 'react';
import { NavLink, useLocation } from 'react-router-dom';
import { motion, AnimatePresence } from 'framer-motion';
import {
  LuLayoutDashboard,
  LuSquareCheck,
  LuCalendar,
  LuSettings,
  LuArchive,
  LuTrash2,
  LuStar,
  LuChevronLeft,
  LuChevronRight,
  LuFolder,
  LuTag
} from 'react-icons/lu';
import { useTask } from '../../context/TaskContext';
import { cn } from '../../utils/helpers';

const navItems = [
  { path: '/', icon: LuLayoutDashboard, label: 'Dashboard' },
  { path: '/tasks', icon: LuSquareCheck, label: 'All Tasks' },
  { path: '/calendar', icon: LuCalendar, label: 'Calendar' }
];

const quickFilters = [
  { icon: LuStar, label: 'Favorites', filter: 'favorite' },
  { icon: LuArchive, label: 'Archived', filter: 'archived' },
  { icon: LuTrash2, label: 'Trash', filter: 'deleted' }
];

export const Sidebar = ({ isOpen, onClose }) => {
  const { categories, getStats } = useTask();
  const location = useLocation();
  const [collapsed, setCollapsed] = useState(false);
  const stats = getStats();

  const NavItem = ({ item }) => {
    const isActive = location.pathname === item.path;
    return (
      <NavLink
        to={item.path}
        onClick={onClose}
        className={({ isActive }) =>
          cn(
            'flex items-center gap-3 px-3 py-2.5 rounded-xl transition-all duration-200',
            isActive
              ? 'bg-primary-50 dark:bg-primary-900/20 text-primary-600 dark:text-primary-400'
              : 'text-gray-600 dark:text-gray-400 hover:bg-gray-100 dark:hover:bg-gray-800'
          )
        }
      >
        <item.icon className="w-5 h-5 flex-shrink-0" />
        {!collapsed && <span className="font-medium">{item.label}</span>}
      </NavLink>
    );
  };

  const CategoryItem = ({ category }) => {
    const taskCount = categories.filter(c => c.id === category.id).length;
    return (
      <button
        className="flex items-center gap-3 w-full px-3 py-2 rounded-xl text-gray-600 dark:text-gray-400 hover:bg-gray-100 dark:hover:bg-gray-800 transition-all duration-200"
      >
        <div
          className={cn('w-3 h-3 rounded-full flex-shrink-0', category.color)}
        />
        {!collapsed && (
          <>
            <span className="flex-1 text-left text-sm">{category.name}</span>
            <span className="text-xs text-gray-400">{taskCount}</span>
          </>
        )}
      </button>
    );
  };

  const SidebarContent = () => (
    <div className="flex flex-col h-full py-6">
      <div className="px-4 mb-6">
        <div className="flex items-center justify-between">
          {!collapsed && (
            <div className="flex items-center gap-2">
              <div className="w-8 h-8 bg-gradient-to-br from-primary-500 to-accent-500 rounded-lg flex items-center justify-center">
                <span className="text-white font-bold text-sm">T</span>
              </div>
              <span className="font-semibold text-gray-900 dark:text-white">TaskFlow</span>
            </div>
          )}
          <button
            onClick={() => setCollapsed(!collapsed)}
            className="hidden lg:flex items-center justify-center w-8 h-8 rounded-lg hover:bg-gray-100 dark:hover:bg-gray-800 transition-colors"
          >
            {collapsed ? (
              <LuChevronRight className="w-4 h-4 text-gray-500" />
            ) : (
              <LuChevronLeft className="w-4 h-4 text-gray-500" />
            )}
          </button>
        </div>
      </div>

      <nav className="flex-1 px-3 space-y-1">
        <div className="mb-6">
          {!collapsed && (
            <h3 className="px-3 text-xs font-semibold text-gray-400 uppercase tracking-wider mb-2">
              Main
            </h3>
          )}
          {navItems.map(item => (
            <NavItem key={item.path} item={item} />
          ))}
        </div>

        <div className="mb-6">
          {!collapsed && (
            <h3 className="px-3 text-xs font-semibold text-gray-400 uppercase tracking-wider mb-2">
              Quick Access
            </h3>
          )}
          {quickFilters.map(item => (
            <button
              key={item.filter}
              className="flex items-center gap-3 w-full px-3 py-2.5 rounded-xl text-gray-600 dark:text-gray-400 hover:bg-gray-100 dark:hover:bg-gray-800 transition-all duration-200"
            >
              <item.icon className="w-5 h-5 flex-shrink-0" />
              {!collapsed && <span className="font-medium">{item.label}</span>}
            </button>
          ))}
        </div>

        <div>
          {!collapsed && (
            <h3 className="px-3 text-xs font-semibold text-gray-400 uppercase tracking-wider mb-2">
              Categories
            </h3>
          )}
          {categories.slice(0, 7).map(category => (
            <CategoryItem key={category.id} category={category} />
          ))}
        </div>
      </nav>

      <div className="mt-auto px-3">
        <NavLink
          to="/settings"
          className="flex items-center gap-3 px-3 py-2.5 rounded-xl text-gray-600 dark:text-gray-400 hover:bg-gray-100 dark:hover:bg-gray-800 transition-all duration-200"
        >
          <LuSettings className="w-5 h-5 flex-shrink-0" />
          {!collapsed && <span className="font-medium">Settings</span>}
        </NavLink>
      </div>
    </div>
  );

  return (
    <>
      <aside
        className={cn(
          'hidden lg:flex fixed left-0 top-16 bottom-0 flex-col bg-white dark:bg-gray-900 border-r border-gray-200 dark:border-gray-800 transition-all duration-300 z-30',
          collapsed ? 'w-20' : 'w-64'
        )}
      >
        <SidebarContent />
      </aside>

      <AnimatePresence>
        {isOpen && (
          <>
            <motion.div
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              exit={{ opacity: 0 }}
              onClick={onClose}
              className="lg:hidden fixed inset-0 bg-black/50 backdrop-blur-sm z-40"
            />
            <motion.aside
              initial={{ x: '-100%' }}
              animate={{ x: 0 }}
              exit={{ x: '-100%' }}
              transition={{ type: 'spring', damping: 25, stiffness: 300 }}
              className="lg:hidden fixed left-0 top-0 bottom-0 w-72 bg-white dark:bg-gray-900 border-r border-gray-200 dark:border-gray-800 z-50"
            >
              <SidebarContent />
            </motion.aside>
          </>
        )}
      </AnimatePresence>
    </>
  );
};
