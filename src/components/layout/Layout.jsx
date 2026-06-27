import { useState } from 'react';
import { Outlet, useLocation } from 'react-router-dom';
import { motion } from 'framer-motion';
import { Navbar } from './Navbar';
import { Sidebar } from './Sidebar';
import { useTask } from '../../context/TaskContext';
import { TaskModal } from '../tasks/TaskModal';
import { ToastContainer, toastSuccess } from '../ui/Toast';

export const Layout = () => {
  const [sidebarOpen, setSidebarOpen] = useState(false);
  const [taskModalOpen, setTaskModalOpen] = useState(false);
  const location = useLocation();
  const { addTask } = useTask();

  const handleAddTask = () => {
    setTaskModalOpen(true);
  };

  const handleTaskSubmit = (taskData) => {
    addTask(taskData);
    toastSuccess('Task created successfully');
    setTaskModalOpen(false);
  };

  const pageVariants = {
    initial: { opacity: 0, y: 20 },
    animate: { opacity: 1, y: 0 },
    exit: { opacity: 0, y: -20 }
  };

  const getMainClass = () => {
    const path = location.pathname;
    if (path === '/login' || path === '/signup' || path === '/forgot-password') {
      return 'min-h-screen bg-gray-50 dark:bg-gray-950';
    }
    return 'min-h-screen bg-gray-50 dark:bg-gray-950 pt-16 lg:pl-64';
  };

  return (
    <div className={getMainClass()}>
      {location.pathname !== '/login' && location.pathname !== '/signup' && location.pathname !== '/forgot-password' && (
        <>
          <Navbar onMenuToggle={() => setSidebarOpen(!sidebarOpen)} onAddTask={handleAddTask} />
          <Sidebar isOpen={sidebarOpen} onClose={() => setSidebarOpen(false)} />
        </>
      )}
      <motion.main
        key={location.pathname}
        initial="initial"
        animate="animate"
        exit="exit"
        variants={pageVariants}
        transition={{ duration: 0.3 }}
        className="p-4 lg:p-6"
      >
        <Outlet />
      </motion.main>
      <TaskModal
        isOpen={taskModalOpen}
        onClose={() => setTaskModalOpen(false)}
        onSubmit={handleTaskSubmit}
      />
      <ToastContainer />
    </div>
  );
};
