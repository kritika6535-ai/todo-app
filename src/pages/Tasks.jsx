import { useState } from 'react';
import { motion } from 'framer-motion';
import { TaskList } from '../components/tasks/TaskList';
import { TaskModal } from '../components/tasks/TaskModal';
import { Button } from '../components/ui';
import { useTask } from '../context/TaskContext';
import { toastSuccess } from '../components/ui/Toast';
import { LuPlus, LuDownload, LuUpload, LuTrash2 } from 'react-icons/lu';

export const Tasks = () => {
  const { addTask, updateTask, exportTasks, importTasks, clearCompleted } = useTask();
  const [taskModalOpen, setTaskModalOpen] = useState(false);
  const [editingTask, setEditingTask] = useState(null);

  const handleCreateTask = (taskData) => {
    addTask(taskData);
    toastSuccess('Task created successfully');
    setTaskModalOpen(false);
  };

  const handleEditTask = (task) => {
    setEditingTask(task);
    setTaskModalOpen(true);
  };

  const handleUpdateTask = (taskData) => {
    updateTask(editingTask.id, taskData);
    toastSuccess('Task updated successfully');
    setTaskModalOpen(false);
    setEditingTask(null);
  };

  const handleExport = () => {
    const data = exportTasks();
    const json = JSON.stringify(data, null, 2);
    const blob = new Blob([json], { type: 'application/json' });
    const url = URL.createObjectURL(blob);
    const link = document.createElement('a');
    link.href = url;
    link.download = `taskflow-export-${new Date().toISOString().split('T')[0]}.json`;
    document.body.appendChild(link);
    link.click();
    document.body.removeChild(link);
    URL.revokeObjectURL(url);
    toastSuccess('Tasks exported successfully');
  };

  const handleImport = () => {
    const input = document.createElement('input');
    input.type = 'file';
    input.accept = '.json';
    input.onchange = async (e) => {
      const file = e.target.files[0];
      if (file) {
        try {
          const text = await file.text();
          const data = JSON.parse(text);
          importTasks(data);
          toastSuccess('Tasks imported successfully');
        } catch (error) {
          console.error('Import error:', error);
        }
      }
    };
    input.click();
  };

  const handleClearCompleted = () => {
    if (confirm('Are you sure you want to delete all completed tasks?')) {
      clearCompleted();
      toastSuccess('Completed tasks cleared');
    }
  };

  return (
    <motion.div
      initial={{ opacity: 0 }}
      animate={{ opacity: 1 }}
      className="space-y-6 pb-8"
    >
      <div className="flex flex-col sm:flex-row items-start sm:items-center justify-between gap-4">
        <div>
          <h1 className="text-2xl font-bold text-gray-900 dark:text-white">Tasks</h1>
          <p className="text-gray-500 dark:text-gray-400 mt-1">
            Manage and organize your tasks
          </p>
        </div>

        <div className="flex items-center gap-2 flex-wrap">
          <Button variant="secondary" icon={LuDownload} onClick={handleExport}>
            Export
          </Button>
          <Button variant="secondary" icon={LuUpload} onClick={handleImport}>
            Import
          </Button>
          <Button variant="ghost" icon={LuTrash2} onClick={handleClearCompleted}>
            Clear Completed
          </Button>
          <Button icon={LuPlus} onClick={() => {
            setEditingTask(null);
            setTaskModalOpen(true);
          }}>
            Add Task
          </Button>
        </div>
      </div>

      <TaskList onEditTask={handleEditTask} />

      <TaskModal
        isOpen={taskModalOpen}
        onClose={() => {
          setTaskModalOpen(false);
          setEditingTask(null);
        }}
        onSubmit={editingTask ? handleUpdateTask : handleCreateTask}
        task={editingTask}
        mode={editingTask ? 'edit' : 'create'}
      />
    </motion.div>
  );
};
