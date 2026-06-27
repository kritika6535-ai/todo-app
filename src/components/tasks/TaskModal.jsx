import { useState, useEffect } from 'react';
import { motion } from 'framer-motion';
import {
  LuX,
  LuCalendar,
  LuClock,
  LuTag,
  LuFolder,
  LuFlag,
  LuFileText,
  LuPaperclip,
  LuBell,
  LuStar,
  LuTimer,
  LuSave
} from 'react-icons/lu';
import { Modal } from '../ui/Modal';
import { Button } from '../ui/Button';
import { Input, Textarea, Select } from '../ui/Input';
import { Badge } from '../ui/Badge';
import { useTask } from '../../context/TaskContext';
import { PRIORITY_LEVELS, PRIORITY_CONFIG, TASK_STATUS, STATUS_CONFIG } from '../../data/constants';
import { cn } from '../../utils/helpers';

export const TaskModal = ({
  isOpen,
  onClose,
  onSubmit,
  task = null,
  mode = 'create'
}) => {
  const { categories } = useTask();
  const [formData, setFormData] = useState({
    title: '',
    description: '',
    category: 'personal',
    priority: PRIORITY_LEVELS.MEDIUM,
    dueDate: '',
    dueTime: '',
    tags: [],
    status: TASK_STATUS.PENDING,
    notes: '',
    reminder: '',
    favorite: false,
    estimatedTime: '',
    actualTime: ''
  });
  const [errors, setErrors] = useState({});
  const [tagInput, setTagInput] = useState('');

  useEffect(() => {
    if (task && mode === 'edit') {
      setFormData({
        ...task,
        tags: task.tags || []
      });
    } else {
      setFormData({
        title: '',
        description: '',
        category: 'personal',
        priority: PRIORITY_LEVELS.MEDIUM,
        dueDate: '',
        dueTime: '',
        tags: [],
        status: TASK_STATUS.PENDING,
        notes: '',
        reminder: '',
        favorite: false,
        estimatedTime: '',
        actualTime: ''
      });
    }
    setErrors({});
  }, [task, mode, isOpen]);

  const handleChange = (field, value) => {
    setFormData(prev => ({ ...prev, [field]: value }));
    if (errors[field]) {
      setErrors(prev => ({ ...prev, [field]: null }));
    }
  };

  const handleAddTag = () => {
    if (tagInput.trim() && !formData.tags.includes(tagInput.trim())) {
      setFormData(prev => ({
        ...prev,
        tags: [...prev.tags, tagInput.trim()]
      }));
      setTagInput('');
    }
  };

  const handleRemoveTag = (tagToRemove) => {
    setFormData(prev => ({
      ...prev,
      tags: prev.tags.filter(tag => tag !== tagToRemove)
    }));
  };

  const validate = () => {
    const newErrors = {};
    if (!formData.title.trim()) {
      newErrors.title = 'Title is required';
    }
    setErrors(newErrors);
    return Object.keys(newErrors).length === 0;
  };

  const handleSubmit = (e) => {
    e.preventDefault();
    if (validate()) {
      onSubmit?.(formData);
    }
  };

  const priorityOptions = Object.entries(PRIORITY_CONFIG).map(([value, config]) => ({
    value,
    label: config.label
  }));

  const statusOptions = Object.entries(STATUS_CONFIG).map(([value, config]) => ({
    value,
    label: config.label
  }));

  const categoryOptions = categories.map(cat => ({
    value: cat.id,
    label: cat.name
  }));

  return (
    <Modal
      isOpen={isOpen}
      onClose={onClose}
      title={mode === 'edit' ? 'Edit Task' : 'Create New Task'}
      size="lg"
    >
      <form onSubmit={handleSubmit} className="p-6">
        <div className="space-y-5">
          <Input
            label="Title"
            placeholder="Enter task title..."
            value={formData.title}
            onChange={(e) => handleChange('title', e.target.value)}
            error={errors.title}
            required
          />

          <Textarea
            label="Description"
            placeholder="Add a description..."
            value={formData.description}
            onChange={(e) => handleChange('description', e.target.value)}
            rows={3}
          />

          <div className="grid grid-cols-2 gap-4">
            <Select
              label="Category"
              value={formData.category}
              onChange={(e) => handleChange('category', e.target.value)}
              options={categoryOptions}
            />
            <Select
              label="Priority"
              value={formData.priority}
              onChange={(e) => handleChange('priority', e.target.value)}
              options={priorityOptions}
            />
          </div>

          <div className="grid grid-cols-2 gap-4">
            <Input
              type="date"
              label="Due Date"
              icon={LuCalendar}
              value={formData.dueDate}
              onChange={(e) => handleChange('dueDate', e.target.value)}
            />
            <Input
              type="time"
              label="Due Time"
              icon={LuClock}
              value={formData.dueTime}
              onChange={(e) => handleChange('dueTime', e.target.value)}
            />
          </div>

          <div>
            <label className="block text-sm font-medium text-gray-700 dark:text-gray-300 mb-1.5">
              Tags
            </label>
            <div className="flex items-center gap-2 mb-2 flex-wrap">
              {formData.tags.map((tag, index) => (
                <Badge key={index} variant="primary" className="gap-1">
                  {tag}
                  <button
                    type="button"
                    onClick={() => handleRemoveTag(tag)}
                    className=" hover:text-primary-200"
                  >
                    <LuX className="w-3 h-3" />
                  </button>
                </Badge>
              ))}
            </div>
            <div className="flex gap-2">
              <Input
                placeholder="Add a tag..."
                value={tagInput}
                onChange={(e) => setTagInput(e.target.value)}
                onKeyDown={(e) => {
                  if (e.key === 'Enter') {
                    e.preventDefault();
                    handleAddTag();
                  }
                }}
              />
              <Button type="button" variant="secondary" onClick={handleAddTag}>
                Add
              </Button>
            </div>
          </div>

          {mode === 'edit' && (
            <Select
              label="Status"
              value={formData.status}
              onChange={(e) => handleChange('status', e.target.value)}
              options={statusOptions}
            />
          )}

          <div className="grid grid-cols-2 gap-4">
            <Input
              label="Estimated Time"
              placeholder="e.g., 2 hours"
              icon={LuTimer}
              value={formData.estimatedTime}
              onChange={(e) => handleChange('estimatedTime', e.target.value)}
            />
            <Input
              label="Actual Time"
              placeholder="e.g., 1.5 hours"
              icon={LuTimer}
              value={formData.actualTime}
              onChange={(e) => handleChange('actualTime', e.target.value)}
            />
          </div>

          <Textarea
            label="Notes"
            placeholder="Additional notes..."
            value={formData.notes}
            onChange={(e) => handleChange('notes', e.target.value)}
            rows={2}
          />

          <div className="flex items-center gap-4 pt-2">
            <label className="flex items-center gap-2 cursor-pointer">
              <input
                type="checkbox"
                checked={formData.favorite}
                onChange={(e) => handleChange('favorite', e.target.checked)}
                className="sr-only"
              />
              <div
                className={cn(
                  'p-2 rounded-xl transition-colors',
                  formData.favorite
                    ? 'bg-warning-100 dark:bg-warning-900/30 text-warning-500'
                    : 'bg-gray-100 dark:bg-gray-800 text-gray-400 hover:text-warning-500'
                )}
              >
                <LuStar className="w-5 h-5" />
              </div>
              <span className="text-sm text-gray-600 dark:text-gray-400">Favorite</span>
            </label>
          </div>
        </div>

        <div className="flex items-center justify-end gap-3 mt-6 pt-6 border-t border-gray-200 dark:border-gray-700">
          <Button type="button" variant="ghost" onClick={onClose}>
            Cancel
          </Button>
          <Button type="submit" icon={LuSave}>
            {mode === 'edit' ? 'Save Changes' : 'Create Task'}
          </Button>
        </div>
      </form>
    </Modal>
  );
};
